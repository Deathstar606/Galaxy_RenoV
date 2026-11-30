const { getGeminiClient, getGeminiModel } = require("../config/gemini");

/**
 * Strips unnecessary metadata (IDs, timestamps, skipped empty answers)
 * to keep Gemini input token count minimal and latency fast.
 */
function buildCompactSummaryData(payload = {}) {
  const service = String(payload.serviceName || "").trim();
  const answered = Array.isArray(payload.responses)
    ? payload.responses
        .filter((r) => r && r.selectedOption && r.status !== "skipped")
        .map((r) => ({
          q: String(r.question || "").trim(),
          a: String(r.selectedOption).trim(),
        }))
    : [];

  let locationText = "";
  if (payload.location && payload.location.method !== "skipped") {
    const addr = String(payload.location.address || "").trim();
    const coords = payload.location.coordinates;
    if (addr && addr !== "Current GPS Location") {
      locationText = addr;
    } else if (coords && typeof coords.latitude === "number" && typeof coords.longitude === "number") {
      locationText = `GPS (${coords.latitude.toFixed(4)}, ${coords.longitude.toFixed(4)})`;
    }
  }

  return { service, answered, locationText };
}

/**
 * Deterministic formal fallback used when GEMINI_API_KEY is not yet configured
 * or if the upstream API encounters an error.
 */
function buildFallbackDraft(payload = {}) {
  const { service, answered, locationText } = buildCompactSummaryData(payload);
  const serviceLabel = service || "home improvement";

  const detailClauses = answered.map((item) => item.a);
  let draft = `Hello Galaxy Home Solutions team, I would like to schedule an appointment for ${serviceLabel}.`;

  if (detailClauses.length > 0) {
    draft += ` Specifically, my project involves: ${detailClauses.join("; ")}.`;
  }

  if (locationText) {
    draft += ` The project is located at ${locationText}.`;
  }

  draft += " Please let me know your earliest availability and an estimated quote.";
  return draft;
}

/**
 * Generates a concise, polite, ready-to-submit first-person appointment message.
 * Accepts optional clientOverride for deterministic unit testing.
 */
async function draftAppointmentInquiry(payload = {}, options = {}) {
  const { service, answered, locationText } = buildCompactSummaryData(payload);
  if (!service) {
    const err = new Error("serviceName is required to draft an appointment inquiry.");
    err.status = 400;
    throw err;
  }

  const client = options.clientOverride !== undefined ? options.clientOverride : getGeminiClient();
  const model = options.modelOverride || getGeminiModel();

  if (!client) {
    return {
      draftText: buildFallbackDraft(payload),
      source: "fallback",
      model: null,
      reason: "GEMINI_API_KEY is not configured in backend/.env",
    };
  }

  const lines = [`Service: ${service}`];
  answered.forEach((item) => {
    lines.push(`- ${item.q} => ${item.a}`);
  });
  if (locationText) {
    lines.push(`Location: ${locationText}`);
  }

  const prompt = [
    "Rewrite the following homeowner selections into a polite, clear, formal 2-4 sentence first-person appointment request to Galaxy Home Solutions.",
    "Rules: plain text only (no markdown, no bullet lists, no subject line, no placeholders like [Name]). Include all provided details accurately.",
    lines.join("\n"),
  ].join("\n");

  try {
    const response = await client.models.generateContent({
      model,
      contents: prompt,
      config: {
        temperature: 0.3,
        maxOutputTokens: 180,
        thinkingConfig: { thinkingBudget: 0 },
      },
    });

    const text = (response && response.text ? response.text : "").trim();
    if (!text) {
      return {
        draftText: buildFallbackDraft(payload),
        source: "fallback",
        model,
        reason: "Empty Gemini response",
      };
    }

    return {
      draftText: text,
      source: "gemini",
      model,
    };
  } catch (error) {
    console.error("Gemini draftAppointmentInquiry error:", error.message);
    return {
      draftText: buildFallbackDraft(payload),
      source: "fallback",
      model,
      reason: "Gemini request failed; used fallback draft",
    };
  }
}

module.exports = {
  buildCompactSummaryData,
  buildFallbackDraft,
  draftAppointmentInquiry,
};
