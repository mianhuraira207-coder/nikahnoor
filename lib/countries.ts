export interface Country {
  code: string; name: string; slug: string; region: string;
  features: { hasCaste: boolean; hasTribe: boolean; hasMahr: boolean; hasDowry: boolean; hasHukou: boolean; hasSinSod: boolean; hasBridePrice: boolean };
}

export const countries: Country[] = [
  { code: "PK", name: "Pakistan", slug: "pakistan", region: "South Asia", features: { hasCaste: true, hasTribe: false, hasMahr: false, hasDowry: true, hasHukou: false, hasSinSod: false, hasBridePrice: false } },
  { code: "IN", name: "India", slug: "india", region: "South Asia", features: { hasCaste: true, hasTribe: false, hasMahr: false, hasDowry: true, hasHukou: false, hasSinSod: false, hasBridePrice: false } },
  { code: "SA", name: "Saudi Arabia", slug: "saudi-arabia", region: "MENA", features: { hasCaste: false, hasTribe: true, hasMahr: true, hasDowry: false, hasHukou: false, hasSinSod: false, hasBridePrice: false } },
  { code: "AE", name: "UAE", slug: "uae", region: "MENA", features: { hasCaste: false, hasTribe: true, hasMahr: true, hasDowry: false, hasHukou: false, hasSinSod: false, hasBridePrice: false } },
  { code: "US", name: "United States", slug: "united-states", region: "Americas", features: { hasCaste: false, hasTribe: false, hasMahr: false, hasDowry: false, hasHukou: false, hasSinSod: false, hasBridePrice: false } },
  { code: "GB", name: "United Kingdom", slug: "united-kingdom", region: "Europe", features: { hasCaste: false, hasTribe: false, hasMahr: false, hasDowry: false, hasHukou: false, hasSinSod: false, hasBridePrice: false } },
  { code: "NG", name: "Nigeria", slug: "nigeria", region: "Africa", features: { hasCaste: false, hasTribe: true, hasMahr: false, hasDowry: true, hasHukou: false, hasSinSod: false, hasBridePrice: true } },
  { code: "TH", name: "Thailand", slug: "thailand", region: "Southeast Asia", features: { hasCaste: false, hasTribe: false, hasMahr: false, hasDowry: true, hasHukou: false, hasSinSod: true, hasBridePrice: false } },
  { code: "CN", name: "China", slug: "china", region: "East Asia", features: { hasCaste: false, hasTribe: false, hasMahr: false, hasDowry: true, hasHukou: true, hasSinSod: false, hasBridePrice: false } },
  { code: "BD", name: "Bangladesh", slug: "bangladesh", region: "South Asia", features: { hasCaste: true, hasTribe: false, hasMahr: false, hasDowry: true, hasHukou: false, hasSinSod: false, hasBridePrice: false } },
  { code: "CA", name: "Canada", slug: "canada", region: "Americas", features: { hasCaste: false, hasTribe: false, hasMahr: false, hasDowry: false, hasHukou: false, hasSinSod: false, hasBridePrice: false } },
  { code: "AU", name: "Australia", slug: "australia", region: "Oceania", features: { hasCaste: false, hasTribe: false, hasMahr: false, hasDowry: false, hasHukou: false, hasSinSod: false, hasBridePrice: false } },
  { code: "MY", name: "Malaysia", slug: "malaysia", region: "Southeast Asia", features: { hasCaste: false, hasTribe: false, hasMahr: false, hasDowry: true, hasHukou: false, hasSinSod: false, hasBridePrice: false } },
  { code: "ID", name: "Indonesia", slug: "indonesia", region: "Southeast Asia", features: { hasCaste: false, hasTribe: false, hasMahr: false, hasDowry: true, hasHukou: false, hasSinSod: false, hasBridePrice: false } },
  { code: "EG", name: "Egypt", slug: "egypt", region: "MENA", features: { hasCaste: false, hasTribe: false, hasMahr: true, hasDowry: false, hasHukou: false, hasSinSod: false, hasBridePrice: false } },
];

export function getCountryBySlug(slug: string) { return countries.find(c => c.slug === slug); }
export function getCountryByCode(code: string) { return countries.find(c => c.code === code); }

export function getRegionFields(code: string) {
  const c = getCountryByCode(code); if (!c) return [];
  const f: any[] = [];
  if (c.features.hasCaste) f.push({ name: "caste", label: "Caste / Biradari", type: "text" }, { name: "motherTongue", label: "Mother Tongue", type: "text" }, { name: "familyType", label: "Family Type", type: "select", options: ["Joint", "Nuclear", "Extended"] });
  if (c.features.hasTribe) f.push({ name: "tribe", label: "Tribe / Clan", type: "text" }, { name: "familyType", label: "Family Type", type: "select", options: ["Joint", "Nuclear", "Extended"] });
  if (c.features.hasMahr) f.push({ name: "mahrExpectation", label: "Mahr Expectation", type: "select", options: ["Small", "Moderate", "Substantial", "Negotiable"] }, { name: "waliContact", label: "Wali Contact", type: "text" });
  if (c.features.hasHukou) f.push({ name: "hukou", label: "Hukou", type: "text" }, { name: "housingStatus", label: "Housing", type: "select", options: ["Own", "Renting", "With Parents", "Mortgage"] });
  if (c.features.hasSinSod) f.push({ name: "sinSodExpectation", label: "Sin Sod", type: "select", options: ["None", "Small", "Moderate", "Substantial"] });
  if (c.features.hasBridePrice) f.push({ name: "bridePriceExpectation", label: "Bride Price", type: "text" }, { name: "churchMosque", label: "Church/Mosque", type: "text" });
  if (["US","GB","CA","AU"].includes(code)) f.push({ name: "backgroundCountry", label: "Background Country", type: "text" }, { name: "traditionLevel", label: "Tradition Level", type: "select", options: ["Very Traditional", "Moderate", "Liberal"] });
  return f;
}
