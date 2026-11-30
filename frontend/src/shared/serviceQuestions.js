export const serviceQuestionBank = {
  "paint repair": {
    tagline: "Seamless drywall patching, color matching & crisp interior/exterior finishes",
    highlights: ["Color-matched primer & paint", "Dust-controlled sanding", "Clean drop-cloth protection"],
    steps: [
      {
        id: "surface-area",
        question: "Which surfaces need paint repair or touch-ups?",
        suggestion:
          "Pro Tip: Even for small patches, feather-blending across the full wall plane prevents visible sheen differences under natural daylight.",
        options: [
          "Interior drywall holes, nail pops, or scuff repair",
          "Peeling or cracked ceiling / bathroom moisture repair",
          "Baseboards, window trim, doors, or exterior touch-ups",
        ],
      },
      {
        id: "paint-supply",
        question: "Do you already have the matching paint on hand?",
        suggestion:
          "Pro Tip: If you don't have leftover paint, we can take a small paint chip for spectrophotometer color & sheen matching.",
        options: [
          "Yes, I have the exact leftover paint",
          "No — I need professional color matching & paint supply",
          "I'd like to refresh the entire room in a new color",
        ],
      },
    ],
  },

  "exhaust fan installation": {
    tagline: "Quiet, moisture-clearing ventilation with proper exterior ducting",
    highlights: ["Low-sone ultra-quiet units", "Insulated exterior venting", "CSA-compliant wiring"],
    steps: [
      {
        id: "fan-scope",
        question: "Is this a replacement or a brand-new exhaust fan installation?",
        suggestion:
          "Pro Tip: For humid bathrooms (50–100 sq. ft.), choose an 80–110 CFM fan rated under 1.0 sone to eliminate mirror fog without noisy humming.",
        options: [
          "Replacing an existing noisy or broken bathroom fan",
          "Brand-new installation (needs ceiling cutout & new ducting)",
          "Upgrading to a humidity-sensing or LED combo exhaust fan",
        ],
      },
      {
        id: "duct-access",
        question: "Where is the room located for duct routing?",
        suggestion:
          "Pro Tip: Always vent exhaust ducts outdoors through a roof or exterior wall cap — never into an attic, which causes winter condensation and mold.",
        options: [
          "Top floor with open attic access above",
          "Main/lower floor routing to an exterior side wall",
          "Not sure — need technician inspection on site",
        ],
      },
    ],
  },

  "hardwood flooring installation": {
    tagline: "Precision subfloor prep, plank layout & seamless trim finishing",
    highlights: ["Moisture & subfloor leveling", "Solid or engineered hardwood", "Matching transitions & shoe molding"],
    steps: [
      {
        id: "floor-type",
        question: "What type of wood flooring are you planning to install?",
        suggestion:
          "Pro Tip: Acclimate hardwood planks inside your home for 48–72 hours before installation so Ontario seasonal humidity doesn't cause gapping.",
        options: [
          "Solid hardwood (nail-down over wood subfloor)",
          "Engineered hardwood (glue-down, nail-down, or floating)",
          "Not sure yet — I'd like recommendations for my space",
        ],
      },
      {
        id: "area-prep",
        question: "Roughly how much area is being covered, and is old flooring still down?",
        suggestion:
          "Pro Tip: Removing old carpet/tile and checking subfloor squeaks beforehand ensures a rock-solid, silent finish.",
        options: [
          "Single room (under 250 sq. ft.) — ready subfloor",
          "Multiple rooms or main floor (250 – 700 sq. ft.)",
          "Large renovation (700+ sq. ft.) including old floor removal",
        ],
      },
    ],
  },

  "water heater installation": {
    tagline: "Code-compliant tank & tankless installations with old unit removal",
    highlights: ["Gas or electric systems", "Expansion tank & relief valve check", "Old tank haul-away"],
    steps: [
      {
        id: "heater-type",
        question: "Which type of water heater system do you need installed?",
        suggestion:
          "Pro Tip: Tankless units free up utility room space and deliver endless hot water, while high-efficiency tanks offer the fastest drop-in replacement.",
        options: [
          "Standard tank replacement (40–60 gallon)",
          "Upgrade to high-efficiency tankless water heater",
          "Not sure — need sizing advice for our household",
        ],
      },
      {
        id: "fuel-urgency",
        question: "What is your fuel source and timeline?",
        suggestion:
          "Pro Tip: Shut off the cold-water inlet valve immediately if your current tank is actively pooling water at the base.",
        options: [
          "Natural gas — urgent / current unit leaking or no hot water",
          "Electric — planned upgrade within 1–2 weeks",
          "Natural gas — planned replacement (not urgent)",
        ],
      },
    ],
  },

  "kitchen cabinet installation": {
    tagline: "Laser-leveled cabinetry, soft-close hardware & bespoke refacing",
    highlights: ["Laser-leveled wall anchoring", "Soft-close hinges & slides", "Crown molding & filler scribing"],
    steps: [
      {
        id: "cabinet-scope",
        question: "What type of cabinetry work do you need?",
        suggestion:
          "Pro Tip: Scribing filler strips and laser-leveling to the room's highest floor point prevents uneven countertop gaps and crooked doors.",
        options: [
          "Full kitchen base & upper cabinet installation",
          "Cabinet refacing (new doors, drawer fronts & hardware)",
          "Kitchen island, pantry, or laundry room cabinet install",
        ],
      },
      {
        id: "cabinet-readiness",
        question: "Are the cabinets already purchased or assembled?",
        suggestion:
          "Pro Tip: If ordering flat-pack cabinets (like IKEA), we handle both precision box assembly and structural wall rail mounting.",
        options: [
          "Yes — flat-pack / RTA boxes ready for assembly & install",
          "Yes — pre-assembled cabinets ready to hang & level",
          "Still planning layout — need measurement & advice",
        ],
      },
    ],
  },

  "garage door installation": {
    tagline: "Insulated overhead doors, balanced springs & smart Wi-Fi openers",
    highlights: ["R-12 to R-16 insulated panels", "Safety photo-eye calibration", "Quiet belt-drive smart openers"],
    steps: [
      {
        id: "garage-door-size",
        question: "What size and configuration is your garage opening?",
        suggestion:
          "Pro Tip: For attached GTA garages, R-12+ polyurethane-insulated doors noticeably reduce winter heat loss into rooms above the garage.",
        options: [
          "Single-car garage door (8' or 9' wide)",
          "Double-car garage door (16' wide)",
          "Two single doors or custom carriage-style opening",
        ],
      },
      {
        id: "opener-option",
        question: "Do you also need a motorized smart opener installed?",
        suggestion:
          "Pro Tip: Belt-drive Wi-Fi openers with battery backup stay whisper-quiet and still open during neighborhood power outages.",
        options: [
          "Yes — install new door + quiet Wi-Fi smart opener",
          "Door installation only (reuse my existing opener)",
          "Opener & weather-stripping upgrade on existing door",
        ],
      },
    ],
  },

  "deck restoration": {
    tagline: "Deep cleaning, structural board repair, sanding & weatherproof sealing",
    highlights: ["Freeze-thaw durable sealants", "Rotted board & railing repair", "Brightening & stain restoration"],
    steps: [
      {
        id: "deck-condition",
        question: "What is the current condition and material of your deck?",
        suggestion:
          "Pro Tip: For Ontario freeze-thaw cycles, penetrating oil-based semi-transparent stains resist peeling far longer than thick solid film paints.",
        options: [
          "Weathered pressure-treated wood needing wash & fresh stain",
          "Cedar or hardwood needing sanding & wood brightening",
          "Peeling paint or loose/rotted boards needing repair first",
        ],
      },
      {
        id: "deck-size",
        question: "Roughly how large is the deck area?",
        suggestion:
          "Pro Tip: Restoring steps, fascia boards, and railings together ensures uniform color aging across the entire deck.",
        options: [
          "Small patio deck (under 200 sq. ft.)",
          "Medium backyard deck (200 – 400 sq. ft. with stairs/railings)",
          "Large or multi-tier deck (400+ sq. ft.)",
        ],
      },
    ],
  },

  "backyard storage shed building": {
    tagline: "Solid-foundation custom timber & kit sheds built for Canadian winters",
    highlights: ["Level gravel or paver pad", "Snow-load roof framing", "Weatherproof shingles & trim"],
    steps: [
      {
        id: "shed-type",
        question: "Are you building a custom timber shed or assembling a shed kit?",
        suggestion:
          "Pro Tip: In Toronto/GTA, detached sheds under 108 sq. ft. (10 m²) generally don't require a building permit while still holding mowers, bikes, and snowblowers.",
        options: [
          "Custom wood-framed shed built from scratch",
          "Pre-purchased resin, metal, or wood kit assembly",
          "Need help choosing the best size & layout for my yard",
        ],
      },
      {
        id: "shed-base",
        question: "Is there an existing level foundation or base prepared?",
        suggestion:
          "Pro Tip: A compacted crushed-gravel pad or leveled concrete deck blocks prevent frost heave and keep doors from sticking after winter.",
        options: [
          "No — please build a leveled gravel pad or timber base",
          "Yes — existing concrete patio or level paver pad ready",
          "Sloped yard — needs site leveling assessment",
        ],
      },
    ],
  },

  "smart locks": {
    tagline: "Keyless Wi-Fi, keypad & fingerprint deadbolts aligned to perfection",
    highlights: ["Zero-jam strike alignment", "App & PIN code setup", "Cold-weather battery tips"],
    steps: [
      {
        id: "lock-setup",
        question: "What kind of door and lock setup do you currently have?",
        suggestion:
          "Pro Tip: Aligning the strike plate so the deadbolt throws without rubbing doubles battery life and prevents motorized jams in winter.",
        options: [
          "Standard single-cylinder deadbolt replacement",
          "Front door needing fresh bore hole or strike mortising",
          "Multiple entry doors (front + side / garage entry)",
        ],
      },
      {
        id: "smart-ecosystem",
        question: "Which access method or smart home platform do you prefer?",
        suggestion:
          "Pro Tip: Choose a smart lock with a physical backup keyway and lithium AA batteries for reliable sub-zero Canadian performance.",
        options: [
          "Keypad PIN + Smartphone App (Apple Home / Google / Alexa)",
          "Fingerprint + Keypad standalone (no hub needed)",
          "I haven't bought the lock yet — recommend a reliable model",
        ],
      },
    ],
  },

  "shelf mounting": {
    tagline: "Laser-leveled floating shelves, heavy-duty brackets & custom storage",
    highlights: ["Stud & heavy-toggle anchoring", "Laser-aligned spacing", "Zero wall mess"],
    steps: [
      {
        id: "shelf-type",
        question: "What style of shelves are we mounting?",
        suggestion:
          "Pro Tip: Heavy floating shelves holding books or kitchenware should anchor directly into at least two wall studs or rated snap-toggle bolts.",
        options: [
          "Floating wood shelves (living room, kitchen, or bathroom)",
          "Heavy-duty garage, pantry, or closet shelving systems",
          "Decorative gallery ledges or corner shelving set",
        ],
      },
      {
        id: "wall-surface",
        question: "What type of wall surface are they going on?",
        suggestion:
          "Pro Tip: Knowing whether your condo has steel studs or concrete behind drywall lets us bring the exact heavy-load anchors on the first visit.",
        options: [
          "Standard drywall (wood studs)",
          "Condo metal studs or plaster walls",
          "Brick, concrete, or tile backsplash wall",
        ],
      },
    ],
  },

  "industrial sign installation": {
    tagline: "Precision-mounted storefront, illuminated & commercial interior signage",
    highlights: ["Masonry & steel anchoring", "Laser-leveled alignment", "Clean sealed penetrations"],
    steps: [
      {
        id: "sign-type",
        question: "What type of commercial or industrial signage is being installed?",
        suggestion:
          "Pro Tip: Exterior masonry and EIFS mounts require silicone-sealed standoff sleeves and stainless hardware to prevent rust streaks down your facade.",
        options: [
          "Dimensional brushed-metal / acrylic storefront letters",
          "Illuminated LED channel sign or lightbox cabinet",
          "Interior lobby logo, safety, or warehouse directional signage",
        ],
      },
      {
        id: "sign-mount-height",
        question: "What is the mounting surface and approximate installation height?",
        suggestion:
          "Pro Tip: Sharing facade photos and rough height upfront ensures we arrive with the right scaffolding, extension ladders, and masonry anchors.",
        options: [
          "Ground-level exterior brick/concrete (under 12 ft.)",
          "Elevated storefront fascia (12 – 20 ft.)",
          "Interior drywall, glass, or steel beam mounting",
        ],
      },
    ],
  },

  "tv wall mounting": {
    tagline: "Flush, tilt & full-motion TV installs with clean concealed cabling",
    highlights: ["4× weight-rated anchoring", "In-wall cable concealment", "Soundbar alignment"],
    steps: [
      {
        id: "tv-size-wall",
        question: "What is your TV size and wall material?",
        suggestion:
          "Pro Tip: Ideal eye-level mounting places the center of the screen roughly 42 inches from the floor — or use a downward tilt mount above fireplaces.",
        options: [
          '43" – 65" TV on standard drywall (wood studs)',
          '70" – 85"+ large TV or condo metal-stud wall',
          "Mounting above a brick, stone, or tile fireplace",
        ],
      },
      {
        id: "mount-cables",
        question: "Which mount style and cable setup would you like?",
        suggestion:
          "Pro Tip: Full-motion arms make plugging in HDMI cables effortless and let you angle the screen toward open-concept kitchens.",
        options: [
          "Flush fixed or tilt mount + clean in-wall cable concealment",
          "Full-motion articulating swivel arm + soundbar mounting",
          "Standard mount only (I already have the bracket)",
        ],
      },
    ],
  },

  "barbeque grill deep cleaning": {
    tagline: "Food-safe degreasing, grate restoration & burner performance tuning",
    highlights: ["Non-toxic food-safe degreasers", "Burner & igniter port clearing", "Exterior stainless polish"],
    steps: [
      {
        id: "grill-type",
        question: "What type and size of barbecue grill needs deep cleaning?",
        suggestion:
          "Pro Tip: Clearing carbon buildup from burner ports and flavorizer bars eliminates uneven hot spots and dangerous grease flare-ups.",
        options: [
          "Freestanding 3–5 burner propane or natural gas grill",
          "Built-in outdoor kitchen stainless steel BBQ island",
          "Charcoal / smoker or oversized 6+ burner commercial grill",
        ],
      },
      {
        id: "grill-condition",
        question: "How long has it been since its last thorough deep clean?",
        suggestion:
          "Pro Tip: Scheduling a spring deep clean before peak grilling season extends stainless-steel grate and burner lifespan by years.",
        options: [
          "Routine seasonal refresh (light grease & soot)",
          "Heavy carbon buildup — hasn't been deep cleaned in 1+ year",
          "Needs deep clean plus igniter / burner flame check",
        ],
      },
    ],
  },

  "door installation": {
    tagline: "Plumb, draft-free interior & exterior doors with crisp casing trim",
    highlights: ["Precision mortise & reveal gaps", "Weatherstripping & threshold seal", "Hardware & lock alignment"],
    steps: [
      {
        id: "door-category",
        question: "What type of door are you looking to install or replace?",
        suggestion:
          "Pro Tip: Pre-hung doors save labor on older slightly out-of-square GTA frames, while slab replacements work great when existing jambs are solid.",
        options: [
          "Interior bedroom, bathroom, or closet door (slab or pre-hung)",
          "Front entry, side, or insulated steel/fiberglass exterior door",
          "Sliding barn door, French double doors, or pocket door",
        ],
      },
      {
        id: "door-supply",
        question: "Do you already have the new door and hardware?",
        suggestion:
          "Pro Tip: Measuring both the door slab width/thickness and rough jamb opening before purchasing prevents costly return trips.",
        options: [
          "Yes — door and handle/hinges are on site",
          "Replacing multiple interior doors (2+ doors)",
          "Need measurement check & help sourcing the right door",
        ],
      },
    ],
  },
};

const defaultServiceConfig = {
  tagline: "Trusted local craftsmanship with upfront scope & tidy cleanup",
  highlights: ["Experienced GTA technicians", "Transparent upfront pricing", "7-day flexible scheduling"],
  steps: [
    {
      id: "project-scope",
      question: "How would you describe the scope of your project?",
      suggestion:
        "Pro Tip: Sharing a quick summary of your space and timeline helps us bring the exact materials and tools on the first visit.",
      options: [
        "Small repair or single-item installation",
        "Medium home upgrade or multi-item task list",
        "Larger renovation — I'd like an in-person consultation",
      ],
    },
    {
      id: "project-timeline",
      question: "When would you like to get started?",
      suggestion:
        "Pro Tip: We operate 7 days a week across Toronto, Scarborough, and the GTA with rapid turnaround for urgent requests.",
      options: [
        "As soon as possible (within 48 hours)",
        "Within the next 1 – 2 weeks",
        "Flexible / planning ahead",
      ],
    },
  ],
};

export function getServiceQuestionConfig(serviceName = "") {
  const normalized = serviceName.trim().toLowerCase();
  if (serviceQuestionBank[normalized]) {
    return serviceQuestionBank[normalized];
  }
  if (normalized.includes("floor")) {
    return serviceQuestionBank["hardwood flooring installation"];
  }
  const partialKey = Object.keys(serviceQuestionBank).find(
    (k) => normalized.includes(k) || k.includes(normalized)
  );
  return partialKey ? serviceQuestionBank[partialKey] : defaultServiceConfig;
}
