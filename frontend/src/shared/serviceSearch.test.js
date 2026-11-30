import { searchServicesByRegex } from "./serviceSearch";

const mockServices = [
  { _id: "1", name: "Paint Repair", description: "Drywall patching, color matching, topcoats" },
  { _id: "2", name: "Exhaust Fan Installation", description: "Bathroom ventilation and ducting" },
  { _id: "3", name: "Hardwood Flooring Installation", description: "Solid and engineered oak wood planks" },
  { _id: "4", name: "Water Heater Installation", description: "Tank and tankless hot water systems" },
  { _id: "5", name: "Kitchen Cabinet Installation", description: "Base/wall cabinetry and refacing" },
  { _id: "6", name: "Garage Door Installation", description: "Overhead panels and smart openers" },
  { _id: "7", name: "Deck Restoration", description: "Power washing, sanding, and cedar sealing" },
  { _id: "8", name: "Backyard Storage Shed Building", description: "Custom timber garden shed construction" },
  { _id: "9", name: "Smart Locks", description: "Wi-Fi keypad and fingerprint deadbolts" },
  { _id: "10", name: "Shelf Mounting", description: "Floating shelves and heavy-duty brackets" },
  { _id: "11", name: "Industrial Sign Installation", description: "Storefront and commercial wall signage" },
  { _id: "12", name: "TV Wall Mounting", description: "Flush and full-motion mounts with concealed cables" },
  { _id: "13", name: "Barbeque Grill Deep Cleaning", description: "Food-safe degreasing of grates and burners" },
  { _id: "14", name: "Door Installation", description: "Interior and exterior doors with casing trim" },
];

describe("searchServicesByRegex (Frontend Hero Search)", () => {
  test("matches direct service names", () => {
    const res = searchServicesByRegex("Deck Restoration", mockServices);
    expect(res.length).toBeGreaterThan(0);
    expect(res[0].name).toBe("Deck Restoration");
  });

  test("understands vague customer queries via compiled intent regexes", () => {
    expect(searchServicesByRegex("cold shower leaking hot water tank", mockServices)[0].name).toBe(
      "Water Heater Installation"
    );
    expect(searchServicesByRegex("hang my 65 inch tv and hide wires", mockServices)[0].name).toBe(
      "TV Wall Mounting"
    );
    expect(searchServicesByRegex("keyless keypad for front door", mockServices).some((s) => s.name === "Smart Locks")).toBe(
      true
    );
    expect(searchServicesByRegex("greasy bbq grill grates", mockServices)[0].name).toBe(
      "Barbeque Grill Deep Cleaning"
    );
    expect(searchServicesByRegex("hole in drywall needs repaint", mockServices)[0].name).toBe(
      "Paint Repair"
    );
    expect(searchServicesByRegex("foggy bathroom mirror noisy vent", mockServices)[0].name).toBe(
      "Exhaust Fan Installation"
    );
  });

  test("returns empty array when no services match", () => {
    expect(searchServicesByRegex("quantum warp drive", mockServices)).toEqual([]);
    expect(searchServicesByRegex("swimming pool excavation", mockServices)).toEqual([]);
    expect(searchServicesByRegex("   ", mockServices)).toEqual([]);
  });
});
