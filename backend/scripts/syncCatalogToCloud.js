const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, "../.env") });

const mongoose = require("mongoose");
const { v2: cloudinary } = require("cloudinary");
const Services = require("../models/service");
const Tools = require("../models/tools");

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const ARTIFACT_DIR =
  "C:/Users/USER/.gemini/antigravity/brain/ba91b0df-710c-41db-8492-4ef27c342897";
const ACQUIRED_DIR = path.join(ARTIFACT_DIR, "scratch/acquired");

const SERVICE_CATALOG = [
  {
    matchNames: ["Paint Repair"],
    name: "Paint Repair",
    description:
      "Surface scraping and sanding of chipped or peeling areas, drywall patching and spackling of holes or cracks, color matching, spot priming, and application of seamless topcoats on interior or exterior surfaces.",
    file: path.join(ARTIFACT_DIR, "svc_paint_repair_1796042448941.jpg"),
    publicId: "svc_paint_repair",
  },
  {
    matchNames: ["Exhaust Fan Installation"],
    name: "Exhaust Fan Installation",
    description:
      "Ceiling or wall cutout preparation, housing unit mounting, electrical circuit and switch wiring, ductwork routing to an exterior wall or roof vent cap, and airflow/backdraft damper testing.",
    file: path.join(ARTIFACT_DIR, "svc_exhaust_fan_1796042460236.jpg"),
    publicId: "svc_exhaust_fan",
  },
  {
    matchNames: [
      "Hardware Flooring Installation",
      "Hardwood Flooring Installation",
    ],
    name: "Hardwood Flooring Installation",
    description:
      "Subfloor inspection and preparation, moisture testing, layout planning, and nail-down or glue-down installation of solid or engineered wood planks, finished with shoe molding and transitions.",
    file: path.join(ACQUIRED_DIR, "svc_hardwood_clean_1.jpg"),
    publicId: "svc_hardwood_flooring",
  },
  {
    matchNames: ["Water Heater Installation"],
    name: "Water Heater Installation",
    description:
      "Disconnection and haul-away of existing units, plumbing and gas/electrical line integration, pressure relief valve setup, and installation of traditional tank or tankless water heating systems to local building codes.",
    file: path.join(ARTIFACT_DIR, "svc_water_heater_1796042416800.jpg"),
    publicId: "svc_water_heater",
  },
  {
    matchNames: ["Kitchen Cabinet Installation"],
    name: "Kitchen Cabinet Installation",
    description:
      "Laser leveling, wall anchoring, face-frame alignment, and fitting of base/wall cabinetry, as well as cabinet refacing (applying new veneers, door fronts, drawer boxes, and hardware over existing framing).",
    file: path.join(ARTIFACT_DIR, "svc_kitchen_cabinets_1796042427540.jpg"),
    publicId: "svc_kitchen_cabinets",
  },
  {
    matchNames: ["Garage Door Installation"],
    name: "Garage Door Installation",
    description:
      "Assembly and hanging of sectional overhead panels, track alignment, high-tension spring balancing, safety sensor calibration, and motorized smart opener installation.",
    file: path.join(ARTIFACT_DIR, "svc_garage_door_1796042439053.jpg"),
    publicId: "svc_garage_door",
  },
  {
    matchNames: ["Deck Restoration"],
    name: "Deck Restoration",
    description:
      "Deep power washing, replacement of weathered or loose boards and railings, multi-grit wood sanding, brightening, and application of freeze-thaw durable penetrating stain or protective sealant.",
    file: path.join(ARTIFACT_DIR, "hero_2_deck_restoration_1796042426039.jpg"),
    publicId: "svc_deck_restoration",
  },
  {
    matchNames: ["Backyard Storage Shed Building"],
    name: "Backyard Storage Shed Building",
    description:
      "Site leveling and compacted gravel or paver pad preparation, sturdy wood-framed or kit shed construction, snow-load roof shingling, weatherproof trim sealing, and lockable door fitting.",
    file: path.join(ACQUIRED_DIR, "svc_shed_clean.jpg"),
    publicId: "svc_storage_shed",
  },
  {
    matchNames: ["Smart Locks"],
    name: "Smart Locks",
    description:
      "Removal of legacy deadbolts, precision strike-plate and bore alignment for friction-free throwing, installation of Wi-Fi, keypad, or biometric smart locks, and complete smartphone app configuration.",
    file: path.join(ACQUIRED_DIR, "svc_smart_locks_v1.jpg"),
    publicId: "svc_smart_locks",
  },
  {
    matchNames: ["Shelf Mounting"],
    name: "Shelf Mounting",
    description:
      "Laser-leveled layout and heavy-load anchoring of floating wood shelves, pantry and garage shelving systems, or gallery ledges into wood studs, condo metal studs, or masonry walls.",
    file: path.join(ARTIFACT_DIR, "svc_shelf_mounting_1796042416604.jpg"),
    publicId: "svc_shelf_mounting",
  },
  {
    matchNames: ["Industrial Sign Installation"],
    name: "Industrial Sign Installation",
    description:
      "Precision mounting of commercial storefront lettering, illuminated channel signs, lobby logos, and industrial facility signage using weather-sealed masonry, steel, or structural standoff hardware.",
    file: path.join(ARTIFACT_DIR, "svc_industrial_sign_1796042426818.jpg"),
    publicId: "svc_industrial_sign",
  },
  {
    matchNames: ["TV Wall Mounting"],
    name: "TV Wall Mounting",
    description:
      "Secure flush, tilt, or full-motion articulating TV mounting on drywall, condo steel studs, or fireplace masonry with 4x weight-rated anchoring, soundbar mounting, and clean cable concealment.",
    file: path.join(ARTIFACT_DIR, "svc_tv_mounting_1796042437783.jpg"),
    publicId: "svc_tv_mounting",
  },
  {
    matchNames: ["Barbeque Grill Deep Cleaning"],
    name: "Barbeque Grill Deep Cleaning",
    description:
      "Full disassembly and food-safe degreasing of cooking grates, flavorizer bars, heat plates, drip trays, and hood interiors, plus burner port clearing, igniter testing, and stainless-steel exterior polishing.",
    file: path.join(ACQUIRED_DIR, "svc_bbq_clean_1.jpg"),
    publicId: "svc_bbq_cleaning",
  },
  {
    matchNames: ["Door Installation"],
    name: "Door Installation",
    description:
      "Plumb and square installation of interior slab or pre-hung doors, insulated exterior entry doors, and sliding barn or French doors, complete with mortised hinges, weatherstripping, casing trim, and hardware.",
    file: path.join(ACQUIRED_DIR, "svc_door_installation.jpg"),
    publicId: "svc_door_installation",
  },
];

const TOOL_CATALOG = [
  {
    matchNames: ["Range", "Adjustable Wrench Set"],
    name: "Adjustable Wrench & Torque Set",
    description:
      "Heavy-duty chrome-vanadium adjustable wrench and precision torque wrench kit ideal for plumbing fittings, fastener assembly, and mechanical home repairs.",
    prices: [18, 28, 65, 160],
    file: path.join(ARTIFACT_DIR, "tool_wrench_set_1796042417136.jpg"),
    publicId: "tool_wrench_set",
  },
  {
    matchNames: ["Power Drill"],
    name: "20V Brushless Power Drill",
    description:
      "Commercial-grade 20V brushless cordless hammer drill/driver with high-capacity lithium battery pack and charger for wood, drywall, metal, and light masonry drilling.",
    prices: [22, 34, 85, 210],
    file: path.join(ARTIFACT_DIR, "tool_power_drill_1796042427334.jpg"),
    publicId: "tool_power_drill",
  },
  {
    matchNames: ["Screw Driver", "Precision Screwdriver Set"],
    name: "Precision Screwdriver & Bit Kit",
    description:
      "Insulated magnetic screwdriver and multi-bit driver set engineered for electrical fixtures, cabinetry hardware, smart lock installs, and delicate appliance repairs.",
    prices: [12, 18, 42, 110],
    file: path.join(ARTIFACT_DIR, "tool_screwdriver_set_1796042438420.jpg"),
    publicId: "tool_screwdriver_set",
  },
  {
    matchNames: ["Pressure Washer (3200 PSI)"],
    name: "Pressure Washer (3200 PSI)",
    description:
      "High-output portable pressure washer with quick-connect spray wand and multi-angle nozzles for restoring decks, driveways, patios, siding, and outdoor stone.",
    prices: [45, 68, 175, 420],
    file: path.join(ACQUIRED_DIR, "tool_pressure_washer.jpg"),
    publicId: "tool_pressure_washer",
  },
  {
    matchNames: ["Sliding Compound Miter Saw"],
    name: "Sliding Compound Miter Saw",
    description:
      "Precision 10-inch sliding compound miter saw with carbide finish blade for crisp bevel and crosscuts on baseboards, crown molding, deck boards, and framing lumber.",
    prices: [38, 56, 145, 360],
    file: path.join(ACQUIRED_DIR, "tool_miter_saw.jpg"),
    publicId: "tool_miter_saw",
  },
  {
    matchNames: ["Random Orbital Sander"],
    name: "Random Orbital Sander",
    description:
      "Variable-speed 5-inch random orbital sander with dust extraction port for swirl-free smoothing of decks, doors, drywall patches, and refinished furniture.",
    prices: [20, 32, 78, 190],
    file: path.join(ACQUIRED_DIR, "tool_orbital_sander_clean.jpg"),
    publicId: "tool_orbital_sander",
  },
  {
    matchNames: ["Multi-Position Extension Ladder (16 ft)"],
    name: "Multi-Position Extension Ladder (16 ft)",
    description:
      "Heavy-duty non-conductive fiberglass extension ladder with slip-resistant rungs for safe interior ceiling work, exhaust fan installs, signage, and exterior maintenance.",
    prices: [26, 40, 98, 240],
    file: path.join(ACQUIRED_DIR, "tool_extension_ladder.jpg"),
    publicId: "tool_extension_ladder",
  },
];

async function purgeOldServiceCloudinaryAssets() {
  try {
    const existing = await cloudinary.api.resources({
      type: "upload",
      prefix: "galaxyReno/services",
      max_results: 100,
    });
    const publicIds = (existing.resources || []).map((r) => r.public_id);
    if (publicIds.length > 0) {
      await cloudinary.api.delete_resources(publicIds);
      console.log(`Purged ${publicIds.length} old Cloudinary service asset(s).`);
    } else {
      console.log("No existing Cloudinary assets found under galaxyReno/services.");
    }
  } catch (err) {
    console.warn("Prefix cleanup warning:", err.message);
  }
}

async function uploadImage(filePath, folder, publicId) {
  const res = await cloudinary.uploader.upload(filePath, {
    folder,
    public_id: publicId,
    overwrite: true,
    resource_type: "image",
    transformation: [{ width: 1200, crop: "limit", quality: "auto", fetch_format: "auto" }],
  });
  return res.secure_url;
}

async function run() {
  await mongoose.connect(process.env.mongoUrl, {
    serverSelectionTimeoutMS: 8000,
  });
  console.log("Connected to MongoDB.");

  // 1. Purge old service images from Cloudinary
  await purgeOldServiceCloudinaryAssets();

  // 2. Upload & sync all 14 services
  const existingServices = await Services.find({});
  for (const item of SERVICE_CATALOG) {
    const secureUrl = await uploadImage(item.file, "galaxyReno/services", item.publicId);
    const match = existingServices.find((s) =>
      item.matchNames.some((mn) => mn.toLowerCase() === (s.name || "").trim().toLowerCase())
    );
    if (match) {
      match.name = item.name;
      match.description = item.description;
      match.mainImg = secureUrl;
      await match.save();
      console.log(`Updated Service: ${item.name}`);
    } else {
      await Services.create({
        name: item.name,
        description: item.description,
        mainImg: secureUrl,
      });
      console.log(`Created Service: ${item.name}`);
    }
  }

  // 3. Upload & sync all 7 tools
  const existingTools = await Tools.find({});
  for (const item of TOOL_CATALOG) {
    const secureUrl = await uploadImage(item.file, "galaxyReno/tools", item.publicId);
    const match = existingTools.find((t) =>
      item.matchNames.some((mn) => mn.toLowerCase() === (t.name || "").trim().toLowerCase())
    );
    if (match) {
      match.name = item.name;
      match.description = item.description;
      match.image = secureUrl;
      match.prices = item.prices;
      await match.save();
      console.log(`Updated Tool: ${item.name}`);
    } else {
      await Tools.create({
        name: item.name,
        description: item.description,
        image: secureUrl,
        prices: item.prices,
      });
      console.log(`Created Tool: ${item.name}`);
    }
  }

  const totalServices = await Services.countDocuments();
  const totalTools = await Tools.countDocuments();
  console.log(`SYNC COMPLETE -> Services: ${totalServices}, Tools: ${totalTools}`);
  await mongoose.disconnect();
}

run().catch((err) => {
  console.error("Sync failed:", err);
  process.exit(1);
});
