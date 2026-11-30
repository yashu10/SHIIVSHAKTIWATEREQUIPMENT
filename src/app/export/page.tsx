import type { Metadata } from "next";
import Link from "next/link";
import productsData from "../../data/products.json";
import { productSrcSet } from "../../lib/responsiveImage";
import ExportEnquiryForm from "./ExportEnquiryForm";
import styles from "./export.module.css";

const URL = "https://www.shivshaktiwaterequipment.com/export/";
const TITLE = "Water Filling & Bottling Machine Exporter from India";
const DESCRIPTION =
  "Export water, juice, soda and beer filling machines, R.O. plants, PET blow moulding, labelling and shrink wrapping machines from Ahmedabad, India. Send your capacity and country for an export quote.";
const WHATSAPP =
  "https://wa.me/919712666160?text=Hello%2C%20I%20want%20an%20export%20quote%20for%20your%20machinery.%20My%20country%20is%20";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL },
};

const stats = [
  ["1998", "Manufacturing since"],
  ["25+", "Years of experience"],
  ["1500+", "Happy clients"],
  ["India", "Made in Ahmedabad, Gujarat"],
];

const line = [
  ["fa-droplet", "R.O. Plant"],
  ["fa-bottle-water", "Blow Moulding"],
  ["fa-fill-drip", "Filling & Capping"],
  ["fa-tag", "Labelling"],
  ["fa-barcode", "Batch Coding"],
  ["fa-box-open", "Shrink Wrapping"],
];

const reasons = [
  ["fa-industry", "Complete turnkey lines", "R.O. plant, blow moulding, filling, labelling, coding and shrink wrapping from one manufacturer."],
  ["fa-shield-halved", "SS 304 / SS 316 build", "Stainless steel construction with food-grade contact parts on filling lines."],
  ["fa-sliders", "Made to your plant", "Capacity, bottle size, voltage and layout planned around your requirement."],
  ["fa-box", "Export packing & documents", "Export documentation and container-friendly packing."],
  ["fa-screwdriver-wrench", "Installation & training", "On-site or remote installation support and operator training."],
  ["fa-headset", "After-sales support", "Spare parts and technical support after your machine is running."],
];

const steps = [
  ["Send your requirement", "Product, bottle size, capacity and country."],
  ["Receive a proposal", "Machine details with FOB or CIF pricing."],
  ["See your machine", "Factory visit or video walkthrough before dispatch, on request."],
  ["Packing & shipping", "Export packing and shipping documents."],
  ["Installation", "On-site or remote installation and operator training."],
  ["Support", "Spare parts and technical help."],
];

const markets = ["Africa", "Middle East", "Southeast Asia", "South America", "South Asia"];

const checklist = [
  "Which liquid you will fill (water, juice, soda, oil, dairy, chemical)",
  "Bottle sizes and bottle material (PET or glass)",
  "Capacity you need, in bottles per hour",
  "Your country, power voltage and frequency",
  "Space available for the plant",
];

const faqs = [
  [
    "Which countries do you export to?",
    "We work with buyers from Africa, the Middle East, Southeast Asia, South America and South Asia. Tell us your country in the enquiry form and our team will reply about your market.",
  ],
  [
    "Can the machine match our power supply and bottle size?",
    "Yes. Share your voltage, frequency, bottle sizes and required capacity with your enquiry, so the machine can be planned for them.",
  ],
  [
    "On which terms do you quote?",
    "Our export proposal is given with FOB or CIF pricing. Tell us your destination port if you want a CIF quote.",
  ],
  [
    "How long do delivery and installation take?",
    "Standard delivery is 30 to 60 days, depending on the machine and customisation. Installation and commissioning typically take 5 to 10 days on site. Shipping time to your country is additional.",
  ],
  [
    "Do you help with installation and training?",
    "Yes. Installation and operator training can be done on site or with remote support. We discuss the plan with your quotation.",
  ],
];

export default function ExportPage() {
  const machines = productsData.map((p) => ({
    title: p.title,
    slug: p.filename.replace(/\.html$/, ""),
    image: `/assets/images/${p.image}`,
    category: p.category,
    capacity: p.specs[0],
  }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <span className={styles.pill}>Made in India · For export</span>
          <h1>
            Water Filling &amp; Bottling Machinery <span>Exporter from India</span>
          </h1>
          <p>
            From a single filling machine to a complete bottling line. Send us your product, bottle size, capacity and
            country, and get an export proposal for your plant.
          </p>
          <div className={styles.actions}>
            <a href="#enquiry" className={styles.btnLight}>
              Get Export Quote
            </a>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className={styles.btnWhatsapp}>
              <i className="fa-brands fa-whatsapp" aria-hidden="true"></i> WhatsApp Us
            </a>
            <a
              href={encodeURI("/assets/images/Shiv Shakti Broucher.pdf")}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.btnGhost}
            >
              <i className="fa-solid fa-file-arrow-down" aria-hidden="true"></i> Brochure
            </a>
          </div>
        </div>
      </section>

      <div className="container">
        <ul className={styles.stats}>
          {stats.map(([v, l]) => (
            <li key={l}>
              <strong>{v}</strong>
              <span>{l}</span>
            </li>
          ))}
        </ul>
      </div>

      <section className={styles.section}>
        <div className="container">
          <header className={styles.head}>
            <h2>One supplier for your complete line</h2>
            <p>Plan the whole plant together, from water treatment to the packed bundle.</p>
          </header>
          <ol className={styles.line}>
            {line.map(([icon, label]) => (
              <li key={label}>
                <i className={`fa-solid ${icon}`} aria-hidden="true"></i>
                <span>{label}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`${styles.section} ${styles.tinted}`} id="machines">
        <div className="container">
          <header className={styles.head}>
            <h2>Export machines</h2>
            <p>Choose a machine and ask for its export quote.</p>
          </header>
          <ul className={styles.machines}>
            {machines.map((m) => (
              <li key={m.title}>
                <img
                  src={m.image}
                  srcSet={productSrcSet(m.image)}
                  sizes="(max-width: 768px) 45vw, 280px"
                  alt={`${m.title} for export`}
                  width={1024}
                  height={1024}
                  loading="lazy"
                  decoding="async"
                />
                <div>
                  <h3>
                    <Link href={`/products/${m.slug}/`}>{m.title}</Link>
                  </h3>
                  {m.capacity && (
                    <p>
                      <b className={styles.capLabel}>{m.capacity.k}: </b>
                      {m.capacity.v}
                    </p>
                  )}
                  <a href="#enquiry" data-machine={m.title} className={styles.quoteLink}>
                    Get export quote
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <header className={styles.head}>
            <h2>Why international buyers choose us</h2>
          </header>
          <ul className={styles.reasons}>
            {reasons.map(([icon, title, text]) => (
              <li key={title}>
                <i className={`fa-solid ${icon}`} aria-hidden="true"></i>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${styles.section} ${styles.dark}`}>
        <div className="container">
          <header className={styles.head}>
            <h2>How exporting with us works</h2>
          </header>
          <ol className={styles.steps}>
            {steps.map(([title, text], i) => (
              <li key={title}>
                <span>{i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
          <h3 className={styles.marketsTitle}>Markets we serve</h3>
          <ul className={styles.markets}>
            {markets.map((m) => (
              <li key={m}>
                <i className="fa-solid fa-location-dot" aria-hidden="true"></i> {m}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${styles.section} ${styles.tinted}`} id="enquiry">
        <div className={`container ${styles.enquiry}`}>
          <div>
            <h2>Get your export quote</h2>
            <p>To get a correct quote quickly, tell us:</p>
            <ul className={styles.checklist}>
              {checklist.map((c) => (
                <li key={c}>
                  <i className="fa-solid fa-circle-check" aria-hidden="true"></i> {c}
                </li>
              ))}
            </ul>
            <div className={styles.direct}>
              <a href="tel:+919712666160">
                <i className="fa-solid fa-phone" aria-hidden="true"></i> +91 97126 66160
              </a>
              <a href="mailto:contact@shivshaktiwaterequipment.com">
                <i className="fa-solid fa-envelope" aria-hidden="true"></i> contact@shivshaktiwaterequipment.com
              </a>
            </div>
          </div>
          <ExportEnquiryForm machines={machines.map((m) => m.title)} />
        </div>
      </section>

      <section className={styles.section}>
        <div className={`container ${styles.faq}`}>
          <header className={styles.head}>
            <h2>Export questions</h2>
          </header>
          {faqs.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}
