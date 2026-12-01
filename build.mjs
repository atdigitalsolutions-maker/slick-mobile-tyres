import fs from "fs";

const d = JSON.parse(fs.readFileSync("src/data/slick_mobile_tyres_30_locations_seo.json", "utf8"));

const m = d.map((l) => {
  const town = l.town || l.name || "Glasgow";
  const council = l.council_area || l.council || "Greater Glasgow";
  const roads = Array.isArray(l.nearby_roads)
    ? l.nearby_roads
    : String(l.nearby_roads || l.major_roads || "M8, M74, A8")
        .split(",")
        .map((r) => r.trim())
        .filter(Boolean);

  return {
    slug: l.slug || town.toLowerCase().replace(/\s+/g, "-"),
    name: town,
    title: l.h1_heading || `24/7 Mobile Tyre Fitting in ${town}`,
    metaTitle: l.meta_title || `Mobile Tyre Fitting ${town} | 24/7 Callout | Slick Mobile Tyres`,
    metaDescription: l.meta_description || `Fast 24/7 mobile tyre fitting in ${town}. Call 0141 673 5064.`,
    keywords: [
      `mobile tyre fitting ${town}`,
      `24 hour emergency tyres ${town}`,
      `puncture repair ${town}`,
    ],
    excerpt: l.hero_subheading || `Fast emergency roadside & home tyre replacement in ${town}.`,
    description: `${l.intro_paragraph || ""} Covering ${roads.join(", ")} and ${l.local_landmarks || town} (${l.estimated_eta || "30-45 mins"}).`,
    services: [
      "24/7 Emergency Tyre Fitting",
      "Mobile Puncture Repair",
      "Roadside & Motorway Assistance",
      "Home & Workplace Tyre Fitting",
      "Wheel Balancing & Valve Replacement",
      "Locking Wheel Nut Removal",
    ],
    mapEmbed: `https://google.com{encodeURIComponent(town + ", " + council + ", UK")}&t=&z=12&ie=UTF8&iwloc=&output=embed`,
    mapUrl: l.google_business_profile || "https://goo.gl",
    phone: l.phone_display || "0141 673 5064",
    image: "https://unsplash.com",
    population: l.postcode_districts || l.postcodes || "G1-G84",
    nearby: roads,
    faqs: [
      {
        q: l.faq_1_question || `How fast can you reach ${town}?`,
        a: l.faq_1_answer || `Our mobile vans typically reach ${town} within 30 to 45 minutes.`,
      },
      {
        q: l.faq_2_question || `Do you operate 24/7 in ${town}?`,
        a: l.faq_2_answer || "Yes, Slick Mobile Tyres operates 24 hours a day, 7 days a week.",
      },
    ],
  };
});

const header = `export interface Area { slug: string; name: string; title: string; metaTitle: string; metaDescription: string; keywords: string[]; excerpt: string; description: string; services: string[]; mapEmbed: string; mapUrl: string; phone: string; image: string; population: string; nearby: string[]; faqs: { q: string; a: string }[]; }\n`;
fs.writeFileSync("src/mocks/areas.ts", header + "export const areas: Area[] = " + JSON.stringify(m, null, 2) + ";\n");
console.log("SUCCESS! Wrote", m.length, "locations to src/mocks/areas.ts");
