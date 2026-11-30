const { describe, it, before, after } = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
require("dotenv").config({ path: path.resolve(__dirname, "../.env") });

const mongoose = require("mongoose");
const app = require("../app");
const User = require("../models/user");
const authenticate = require("../authenticate");
const {
  buildCompactSummaryData,
  draftAppointmentInquiry,
} = require("../services/geminiService");

let server;
let baseUrl;

before(async () => {
  await new Promise((resolve) => {
    server = app.server.listen(0, "127.0.0.1", () => {
      const addr = server.address();
      baseUrl = `http://127.0.0.1:${addr.port}`;
      resolve();
    });
  });
});

after(async () => {
  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
});

describe("Gemini Service (Token Efficiency & Fallback)", () => {
  it("strips metadata and skipped answers to minimize prompt tokens", () => {
    const compact = buildCompactSummaryData({
      serviceId: "67dc6614088fcc1c60f0da2d",
      serviceName: "Paint Repair",
      submittedAt: "2026-12-01T00:00:00Z",
      responses: [
        {
          questionId: "surface-area",
          question: "Which surfaces need paint repair?",
          selectedOption: "Baseboards, window trim, doors",
          status: "answered",
        },
        {
          questionId: "paint-supply",
          question: "Do you have paint?",
          selectedOption: null,
          status: "skipped",
        },
      ],
      location: { method: "manual", address: "Scarborough, ON", coordinates: null },
    });

    assert.equal(compact.service, "Paint Repair");
    assert.equal(compact.answered.length, 1);
    assert.equal(compact.locationText, "Scarborough, ON");
  });

  it("calls Gemini client with minimal output token cap and zero thinking budget", async () => {
    let capturedArgs = null;
    const mockClient = {
      models: {
        generateContent: async (args) => {
          capturedArgs = args;
          return {
            text: "Hello Galaxy Home Solutions team, I would like to book an appointment for Paint Repair on my baseboards and doors in Scarborough, ON. Please share your availability.",
          };
        },
      },
    };

    const result = await draftAppointmentInquiry(
      {
        serviceName: "Paint Repair",
        responses: [
          {
            question: "Which surfaces?",
            selectedOption: "Baseboards and doors",
            status: "answered",
          },
        ],
        location: { method: "manual", address: "Scarborough, ON" },
      },
      { clientOverride: mockClient, modelOverride: "gemini-2.5-flash" }
    );

    assert.equal(result.source, "gemini");
    assert.equal(capturedArgs.model, "gemini-2.5-flash");
    assert.equal(capturedArgs.config.maxOutputTokens, 180);
    assert.equal(capturedArgs.config.thinkingConfig.thinkingBudget, 0);
    assert.ok(result.draftText.includes("Paint Repair"));
  });

  it("returns clean deterministic fallback when GEMINI_API_KEY is empty", async () => {
    const result = await draftAppointmentInquiry(
      {
        serviceName: "Deck Restoration",
        responses: [
          {
            question: "Deck size?",
            selectedOption: "Medium (200 - 400 sq. ft.)",
            status: "answered",
          },
        ],
        location: { method: "manual", address: "Toronto, ON" },
      },
      { clientOverride: null }
    );

    assert.equal(result.source, "fallback");
    assert.ok(result.draftText.includes("Deck Restoration"));
    assert.ok(result.draftText.includes("Toronto, ON"));
  });
});

describe("REST API Endpoints (AI Draft, Catalog & Tool Tracking)", () => {
  it("POST /ai/draft-appointment validates input and returns a formal draft", async () => {
    const badRes = await fetch(`${baseUrl}/ai/draft-appointment`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ responses: [] }),
    });
    assert.equal(badRes.status, 400);

    const okRes = await fetch(`${baseUrl}/ai/draft-appointment`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        serviceName: "Smart Locks",
        responses: [
          {
            question: "Lock setup?",
            selectedOption: "Standard single-cylinder deadbolt replacement",
            status: "answered",
          },
        ],
        location: { method: "manual", address: "North York, ON" },
      }),
    });
    assert.equal(okRes.status, 200);
    const data = await okRes.json();
    assert.equal(data.success, true);
    assert.ok(typeof data.draftText === "string" && data.draftText.length > 20);
  });

  it("GET /services and GET /tools serve the refreshed catalog", async () => {
    const [svcRes, toolRes] = await Promise.all([
      fetch(`${baseUrl}/services`),
      fetch(`${baseUrl}/tools`),
    ]);
    assert.equal(svcRes.status, 200);
    assert.equal(toolRes.status, 200);
    const services = await svcRes.json();
    const tools = await toolRes.json();
    assert.ok(services.length >= 14);
    assert.ok(tools.length >= 7);
  });

  it("persists and protects tool tracking status and live GPS coordinates", async () => {
    // 1. Create a temporary rental
    const createRes = await fetch(`${baseUrl}/rents`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Automated Test Client",
        email: "test-tracking@example.com",
        phone: "4165550199",
        toolId: "test-tool-id",
        duration: "1 Day",
        pickupMethod: "Home Delivery",
        price: 34,
        charge: 15,
        location: "Toronto",
      }),
    });
    assert.equal(createRes.status, 201);
    const createdRent = await createRes.json();
    const rentId = createdRent._id;

    try {
      // 2. Unauthenticated location push must be rejected (401)
      const unauthRes = await fetch(`${baseUrl}/rents/${rentId}/location`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ latitude: 43.7731, longitude: -79.2578 }),
      });
      assert.equal(unauthRes.status, 401);

      // 3. Mint an admin JWT for an existing admin user in DB
      const adminUser = await User.findOne({ admin: true });
      if (adminUser) {
        const token = authenticate.getToken({ _id: adminUser._id });

        // Push coordinates via REST
        const locRes = await fetch(`${baseUrl}/rents/${rentId}/location`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ latitude: 43.7731, longitude: -79.2578 }),
        });
        assert.equal(locRes.status, 200);

        // Client polls GET /rents/:id/trackstat and immediately gets persisted coordinates
        const statRes = await fetch(`${baseUrl}/rents/${rentId}/trackstat`);
        assert.equal(statRes.status, 200);
        const statData = await statRes.json();
        assert.equal(statData.trackingStatus, "in_progress");
        assert.equal(statData.tracking.currentLocation.latitude, 43.7731);
        assert.equal(statData.tracking.currentLocation.longitude, -79.2578);

        // Mark completed
        const doneRes = await fetch(`${baseUrl}/rents/${rentId}/trackstat`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ trackingStatus: "completed" }),
        });
        assert.equal(doneRes.status, 200);
        const doneData = await doneRes.json();
        assert.equal(doneData.trackingStatus, "completed");
        assert.equal(doneData.tracking.isTracking, false);
      }
    } finally {
      // Clean up temporary test rental directly via Mongoose
      const Rents = require("../models/rent");
      await Rents.findByIdAndDelete(rentId);
    }
  });
});
