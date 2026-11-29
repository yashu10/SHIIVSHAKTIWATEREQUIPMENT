"use client";

import { useUI } from "../context/UIContext";

export function HomeQuoteBand() {
  const { openLeadPopup } = useUI();

  return (
    <section className="quote-band">
      <div className="container quote-band-inner">
        <div>
          <span className="quote-band-eyebrow">Made in India · Custom line design</span>
          <h2>Planning a bottling plant?</h2>
          <p>Tell us your product, bottle size and capacity. We will come back with a proposal for your plant.</p>
          <div className="quote-band-actions">
            <button type="button" className="btn quote-band-primary" onClick={() => openLeadPopup("quote")}>
              Request A Quote
            </button>
            <button type="button" className="btn quote-band-ghost" onClick={() => openLeadPopup("brochure")}>
              <i className="fa-solid fa-file-arrow-down" aria-hidden="true"></i> Download Brochure
            </button>
          </div>
        </div>
        <ul>
          <li><i className="fa-solid fa-circle-check" aria-hidden="true"></i> Filling, labelling, coding and shrink wrapping</li>
          <li><i className="fa-solid fa-circle-check" aria-hidden="true"></i> R.O. plants and PET blow moulding</li>
          <li><i className="fa-solid fa-circle-check" aria-hidden="true"></i> Installation, operator training and after-sales support</li>
        </ul>
      </div>
    </section>
  );
}
