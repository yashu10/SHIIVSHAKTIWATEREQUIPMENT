"use client";

import { useUI } from "../context/UIContext";

/** Phone-only bar pinned to the bottom of the screen: call, WhatsApp or ask for a quote in one tap. */
export function MobileActionBar() {
  const { openLeadPopup } = useUI();

  return (
    <nav className="action-bar" aria-label="Quick contact">
      <a href="tel:+919712666160">
        <i className="fa-solid fa-phone" aria-hidden="true"></i>
        <span>Call</span>
      </a>
      <a
        className="wa"
        href="https://wa.me/919712666160?text=Hello%2C%20I%20am%20interested%20in%20your%20bottling%20machinery."
        target="_blank"
        rel="noopener noreferrer"
      >
        <i className="fa-brands fa-whatsapp" aria-hidden="true"></i>
        <span>WhatsApp</span>
      </a>
      <button type="button" className="quote" onClick={() => openLeadPopup("quote")}>
        <i className="fa-solid fa-file-signature" aria-hidden="true"></i>
        <span>Get Quote</span>
      </button>
    </nav>
  );
}
