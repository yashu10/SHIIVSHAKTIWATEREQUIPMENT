// One source of truth for the machine-readable versions of the site (llms.txt, Markdown, MCP, WebMCP).
import productsData from "../data/products.json";

export const SITE_URL = "https://www.shivshaktiwaterequipment.com";
export const SITE_NAME = "SHIIV SHAKTI WATER EQUIPMENT PVT. LTD.";

export const SUMMARY =
  "Manufacturer and exporter of water, juice, soda and beer filling machines, industrial R.O. plants, PET blow moulding, labelling, batch coding and shrink wrapping machines. Based in Ahmedabad, Gujarat, India, since 1998.";

export const CONTACT = {
  phone: "+91 97126 66160",
  whatsapp: "https://wa.me/919712666160",
  email: "contact@shivshaktiwaterequipment.com",
  address:
    "Plot No. B/5, Revabhai Industrial Estate, Part-2, Opp. Ishwarkrupa Weighbridge, CTM, Ahmedabad, Gujarat 380026, India",
};

export const PRICING_NOTE = "Prices are quoted per requirement. Send capacity, bottle size and country to receive a quotation.";

export const machines = productsData.map((p) => {
  const slug = p.filename.replace(/\.html$/, "");
  return {
    slug,
    name: p.title,
    category: p.category,
    tagline: p.tagline,
    overview: p.overview,
    url: `${SITE_URL}/products/${slug}/`,
    specs: p.specs.map((s) => ({ name: s.k, value: s.v })),
  };
});

export function searchMachines(query: string) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return machines.filter((m) => {
    const text = `${m.name} ${m.category} ${m.tagline}`.toLowerCase();
    return words.every((w) => text.includes(w));
  });
}

const keyPages = [
  ["Home", "/", "Company overview and machine catalogue"],
  ["Products", "/products/", "All machines by category"],
  ["Export", "/export/", "Export enquiries, process and markets"],
  ["About", "/about/", "Company history and founders"],
  ["Blog", "/blog/", "Articles on bottling and water treatment"],
  ["Videos", "/video/", "Machines running"],
  ["Contact", "/contact/", "Enquiry form and contact details"],
];

const pageList = () => keyPages.map(([t, path, d]) => `- [${t}](${SITE_URL}${path}): ${d}`).join("\n");

const contactList = () =>
  [`- Phone / WhatsApp: ${CONTACT.phone}`, `- Email: ${CONTACT.email}`, `- Address: ${CONTACT.address}`].join("\n");

export function llmsTxt() {
  return `# ${SITE_NAME}

> ${SUMMARY}

${PRICING_NOTE}

## Key pages

${pageList()}

## Machines

${machines.map((m) => `- [${m.name}](${m.url}): ${m.tagline}`).join("\n")}

## Machine-readable

- [Home page as Markdown](${SITE_URL}/index.md)
- [Machine catalogue (JSON)](${SITE_URL}/catalog.json)
- [MCP server card](${SITE_URL}/.well-known/mcp/server-card.json)

## Contact

${contactList()}
`;
}

export function homeMarkdown() {
  const body = machines
    .map(
      (m) =>
        `### [${m.name}](${m.url})\n\n${m.tagline}\n\n${m.specs
          .slice(0, 3)
          .map((s) => `- ${s.name}: ${s.value}`)
          .join("\n")}`
    )
    .join("\n\n");

  return `# ${SITE_NAME}

${SUMMARY}

## Pages

${pageList()}

## Machines

${body}

## Pricing

${PRICING_NOTE}

## Contact

${contactList()}
`;
}
