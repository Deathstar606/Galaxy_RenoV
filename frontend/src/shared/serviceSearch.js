import { getServiceQuestionConfig } from "./serviceQuestions";

/**
 * Compiled regex intent patterns so vague homeowner descriptions
 * (e.g. "hole in drywall", "no hot water", "hang my 65 inch screen", "keypad front lock")
 * match the right Galaxy Home Solutions service instantaneously on the frontend (< 1ms).
 */
const INTENT_PATTERNS = [
  {
    key: "paint repair",
    pattern:
      /\b(paint\w*|repaint\w*|drywall|spackl\w*|patch\w*|peel\w*|chip\w*|scuff\w*|crack\w*\s+wall|wall\s+(hole|repair|crack|touch)|baseboard|trim\s+paint|ceiling\s+stain|primer|touch[\s-]?up)\b/i,
  },
  {
    key: "exhaust fan installation",
    pattern:
      /\b(exhaust|bath(room)?\s*fan|vent(ilation|ing)?|duct\w*|foggy\s+mirror|steam|humid\w*|noisy\s+fan|ceiling\s+fan|airflow|mold\s+vent)\b/i,
  },
  {
    key: "hardwood flooring installation",
    pattern:
      /\b(hardwood|hardware\s+floor|floor(ing|s)?|oak|plank\w*|wood\s+floor|subfloor|laminate|engineered\s+wood|shoe\s+molding|squeak\w*\s+floor)\b/i,
  },
  {
    key: "water heater installation",
    pattern:
      /\b(water\s*heater|hot\s*water|tankless|boiler|cold\s+shower|leak\w*\s+tank|water\s+tank|plumb\w*\s+heater|gas\s+heater)\b/i,
  },
  {
    key: "kitchen cabinet installation",
    pattern:
      /\b(cabinet\w*|cupboard\w*|kitchen\s*(remodel|reno\w*|reface|drawer|pantry)|refac\w*|vanit\w*|ikea\s+kitchen|soft[\s-]?close|drawer\s+box|pantry\s+unit)\b/i,
  },
  {
    key: "garage door installation",
    pattern:
      /\b(garage(\s+door)?|overhead\s+door|opener|torsion\s+spring|car\s+door\s+opener|garage\s+track|garage\s+sensor|sectional\s+door)\b/i,
  },
  {
    key: "deck restoration",
    pattern:
      /\b(deck\w*|porch|patio\s+wood|cedar|stain\w*|seal\w*\s+wood|splinter\w*|rott\w*\s+board|railing\w*|power\s*wash\w*\s+deck|sand\w*\s+deck|backyard\s+wood)\b/i,
  },
  {
    key: "backyard storage shed building",
    pattern:
      /\b(shed\w*|backyard\s+storage|garden\s+storage|storage\s+house|tool\s+shed|outbuilding|shed\s+kit|gravel\s+pad|yard\s+shed)\b/i,
  },
  {
    key: "smart locks",
    pattern:
      /\b(smart\s*lock\w*|keyless|keypad|deadbolt|fingerprint\s+lock|electronic\s+lock|wifi\s+lock|door\s+lock|schlage|yale|august|lock\s+install|rekey|lost\s+key)\b/i,
  },
  {
    key: "shelf mounting",
    pattern:
      /\b(shel(f|ves|ving)|floating\s+shel|book\s*shel|wall\s+bracket|hang\w*\s+shel|closet\s+shel|garage\s+rack|pantry\s+shel|ledge\w*)\b/i,
  },
  {
    key: "industrial sign installation",
    pattern:
      /\b(sign\w*|storefront|commercial\s+sign|industrial\s+sign|business\s+logo|lobby\s+sign|channel\s+letter|lightbox|facade\s+sign|mount\w*\s+sign|warehouse\s+sign)\b/i,
  },
  {
    key: "tv wall mounting",
    pattern:
      /\b(tv|television|oled|flat\s*screen|hang\w*\s+(a\s+|my\s+)?tv|mount\w*\s+(a\s+|my\s+)?tv|wall\s*mount|soundbar|hide\s*(tv\s*)?(wire|cord|cable)\w*|fireplace\s+tv|swivel\s+mount|\b(43|50|55|65|70|75|85)\s*(inch|"|in)\b)\b/i,
  },
  {
    key: "barbeque grill deep cleaning",
    pattern:
      /\b(bbq|barbeque|barbecue|grill\w*|grate\w*|burner\w*|grease|degreas\w*|igniter|propane\s+grill|weber|outdoor\s+grill|clean\w*\s+(my\s+)?(bbq|grill))\b/i,
  },
  {
    key: "door installation",
    pattern:
      /\b(door\w*|front\s+entry|interior\s+door|exterior\s+door|barn\s+door|french\s+door|pocket\s+door|hinge\w*|pre[\s-]?hung|door\s+frame|jamb|weatherstrip\w*|squeak\w*\s+door|replace\s+door)\b/i,
  },
];

const STOP_WORDS = new Set([
  "a", "an", "the", "i", "my", "me", "we", "our", "need", "want", "looking",
  "for", "to", "in", "on", "at", "of", "and", "or", "is", "are", "with",
  "help", "fix", "install", "installation", "service", "services", "some",
  "someone", "can", "you", "please", "home", "house",
]);

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Performs fast in-memory regex search over the loaded service catalog.
 * Returns matched services sorted by descending relevance score.
 */
export function searchServicesByRegex(query, services = []) {
  const raw = String(query || "").trim();
  if (!raw || !Array.isArray(services) || services.length === 0) {
    return [];
  }

  const normalizedQuery = raw.toLowerCase();
  const fullPhraseRegex = new RegExp(escapeRegex(raw), "i");
  const tokens = normalizedQuery
    .split(/[\s,./-]+/)
    .map((t) => t.trim())
    .filter((t) => t.length >= 2 && !STOP_WORDS.has(t));

  const fallbackTokens =
    tokens.length > 0
      ? tokens
      : normalizedQuery
          .split(/\s+/)
          .map((t) => t.trim())
          .filter((t) => t.length >= 2);

  const tokenRegexes = fallbackTokens.map((t) => new RegExp(escapeRegex(t), "i"));

  const scored = services
    .map((service) => {
      const name = String(service?.name || "");
      const description = String(service?.description || "");
      const config = getServiceQuestionConfig(name);
      const tagline = String(config?.tagline || "");
      const normalizedName = name.toLowerCase();

      let score = 0;

      // 1. Direct full-phrase regex match on service name
      if (fullPhraseRegex.test(name)) {
        score += 100;
      }

      // 2. Compiled intent/synonym regex match for vague queries
      const intentEntry = INTENT_PATTERNS.find(
        (entry) =>
          normalizedName === entry.key ||
          normalizedName.includes(entry.key) ||
          entry.key.includes(normalizedName)
      );
      if (intentEntry && intentEntry.pattern.test(raw)) {
        score += 75;
      }

      // 3. Direct phrase match on tagline or description
      if (fullPhraseRegex.test(tagline)) {
        score += 45;
      } else if (fullPhraseRegex.test(description)) {
        score += 35;
      }

      // 4. Individual meaningful token regex matches
      let tokenHits = 0;
      for (const rx of tokenRegexes) {
        if (rx.test(name)) {
          score += 28;
          tokenHits++;
        } else if (rx.test(tagline)) {
          score += 14;
          tokenHits++;
        } else if (rx.test(description)) {
          score += 10;
          tokenHits++;
        }
      }

      // Bonus when all meaningful tokens match
      if (tokenRegexes.length > 1 && tokenHits === tokenRegexes.length) {
        score += 20;
      }

      return { service, tagline, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  return scored.map((item) => ({
    ...item.service,
    _tagline: item.tagline,
  }));
}
