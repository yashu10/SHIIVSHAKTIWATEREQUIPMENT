import CertificatesGallery from "../../components/CertificatesGallery";

export const metadata = {
  title: "About Us",
  description: "Established in 1998, SHIIV SHAKTI WATER EQUIPMENT PVT. LTD. is one of Gujarat's leading manufacturers of mineral water bottling equipment with 25+ years combined experience.",
};

export default function About() {
  const coreValues = [
    { icon: "fa-award", title: "Quality Excellence" },
    { icon: "fa-handshake-angle", title: "Customer Commitment" },
    { icon: "fa-lightbulb", title: "Innovation & Technology" },
    { icon: "fa-leaf", title: "Environmental Responsibility" },
    { icon: "fa-shield-halved", title: "Integrity & Trust" },
    { icon: "fa-arrow-trend-up", title: "Continuous Improvement" },
  ];

  return (
    <main>
      {/* Page Header */}
      <section className="page-header pattern-bg active">
        <div className="container">
          <h1 className="page-title fade-up">ABOUT <span className="text-gradient">SHIV SHAKTI</span></h1>
          <p className="page-subtitle fade-up delay-1">Pioneering mineral water bottling and treatment solutions globally.</p>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="section-padding bg-light">
        <div className="container" style={{ maxWidth: "1000px" }}>
          
          {/* Shiv Shakti Group Of Company Structure */}
          <div className="group-section-wrapper animate-on-scroll">
            <div className="group-chart-box">
              <h2 className="group-chart-title">
                SHIV SHAKTI <span>GROUP OF COMPANY</span>
              </h2>
              <div className="org-tree">
                <div className="org-connector-main"></div>

                <div className="org-row-2">
                  <div className="org-box-wrap left-wrap">
                    <div className="org-connector-drop"></div>
                    <div className="org-box">
                      <i className="fa-solid fa-screwdriver-wrench"></i>
                      <span>SHIV SHAKTI ENGG. WORKS</span>
                    </div>
                  </div>
                  <div className="org-box-wrap right-wrap">
                    <div className="org-connector-drop"></div>
                    <a 
                      href="https://www.mineralwaterfillingmachineinindia.com/index.php" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="org-box"
                      style={{ textDecoration: "none", color: "#fff", cursor: "pointer" }}
                    >
                      <i className="fa-solid fa-industry"></i>
                      <span>SHIV SHAKTI ENTERPRISE</span>
                    </a>
                  </div>
                </div>

                <div className="org-row-3">
                  <div className="org-connector-drop-long"></div>
                  <div className="org-box highlight-box">
                    <i className="fa-solid fa-droplet"></i>
                    <span>SHIIV SHAKTI WATER EQUIPMENT PVT. LTD.</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="group-stats-box">
              <div className="stat-item">
                <div className="stat-icon-circle">
                  <i className="fa-regular fa-calendar-check"></i>
                </div>
                <div className="stat-text">
                  <h3 className="gradient-text">1998</h3>
                  <p>Established In</p>
                </div>
              </div>
              <div className="stat-item">
                <div className="stat-icon-circle">
                  <i className="fa-solid fa-award"></i>
                </div>
                <div className="stat-text">
                  <h3 className="gradient-text">25+</h3>
                  <p>Years of Experience</p>
                </div>
              </div>
              <div className="stat-item">
                <div className="stat-icon-circle">
                  <i className="fa-solid fa-users"></i>
                </div>
                <div className="stat-text">
                  <h3 className="gradient-text">1500+</h3>
                  <p>Happy Clients</p>
                </div>
              </div>
            </div>
          </div>

          <div className="about-content-section animate-on-scroll">
            <h2>
              <i className="fa-solid fa-clock-rotate-left"></i> Company History
            </h2>
            <p>
              Established in 1998, SHIIV SHAKTI WATER EQUIPMENT PVT. LTD. has grown to become one of Gujarat&apos;s
              leading manufacturers of mineral water bottling equipment. With over 25+ years of combined industry
              experience, our team has successfully delivered 1000+ projects across 15+ countries.
            </p>
          </div>

          {/* Founder */}
          <div className="founder-section animate-on-scroll">
            <div className="founder-photo">
              <img
                src="/assets/images/pradip_patel_blue.webp"
                alt="Mr. Pradip Patel, Founder of SHIIV SHAKTI WATER EQUIPMENT PVT. LTD."
                width={640}
                height={800}
                loading="lazy"
              />
            </div>
            <div className="founder-info">
              <span className="founder-tag">Meet Our Founder</span>
              <h2>Mr. Pradip Patel</h2>
              <h3>Founder &amp; Managing Director</h3>
              <p>
                Mr. Pradip Patel founded SHIIV SHAKTI WATER EQUIPMENT PVT. LTD. in 1998 in Ahmedabad with a simple
                goal: to give entrepreneurs dependable, affordable bottling machinery built to international standards.
                Under his leadership the company has grown into a trusted manufacturer and exporter of water filling
                machines, R.O. plants, PET blow moulding and complete turnkey bottling lines.
              </p>
              <p>
                Guided by his hands-on approach to engineering and a customer-first mindset, the company has delivered
                1000+ projects across 15+ countries. He continues to personally lead the team on quality, innovation
                and after-sales support, so every client gets a plant that runs reliably from day one.
              </p>
              <ul className="founder-points">
                <li><i className="fa-solid fa-circle-check"></i> Established in 1998, 25+ years of industry experience</li>
                <li><i className="fa-solid fa-circle-check"></i> ISO 9001:2015 certified manufacturing</li>
                <li><i className="fa-solid fa-circle-check"></i> Turnkey projects delivered across 15+ countries</li>
              </ul>
              <a href="/contact/" className="btn btn-primary">Talk to Our Team</a>
            </div>
          </div>

          {/* Co-Founder */}
          <div className="founder-section founder-reverse animate-on-scroll">
            <div className="founder-photo">
              <img
                src="/assets/images/sonal_patel_blue.webp"
                alt="Mrs. Sonal Patel, Co-Founder of SHIIV SHAKTI WATER EQUIPMENT PVT. LTD."
                width={640}
                height={800}
                loading="lazy"
              />
            </div>
            <div className="founder-info">
              <span className="founder-tag">Meet Our Co-Founder</span>
              <h2>Mrs. Sonal Patel</h2>
              <h3>Co-Founder</h3>
              <p>
                Mrs. Sonal Patel is the Co-Founder of SHIIV SHAKTI WATER EQUIPMENT PVT. LTD. and an integral part of the
                leadership team that has built the company since 1998. Together with Mr. Pradip Patel, she has helped
                shape its growth into a trusted manufacturer and exporter of bottling machinery.
              </p>
              <p>
                She is the point of contact for many of our customers and works closely with clients and the team to
                ensure enquiries, orders and after-sales support are handled promptly and with care.
              </p>
              <a href="/contact/" className="btn btn-primary">Contact Us</a>
            </div>
          </div>

          <div className="mission-vision-wrapper">
            <div className="mv-card animate-on-scroll">
              <h2>
                <i className="fa-solid fa-bullseye"></i> Our Mission
              </h2>
              <p>
                To provide world-class, innovative bottling and water treatment solutions that exceed customer
                expectations while maintaining the highest standards of quality and environmental responsibility.
              </p>
            </div>
            <div className="mv-card animate-on-scroll delay-1">
              <h2>
                <i className="fa-solid fa-eye"></i> Our Vision
              </h2>
              <p>
                To be the most trusted name in mineral water filling machinery globally, known for reliability,
                innovation, and customer satisfaction.
              </p>
            </div>
          </div>

          <div className="about-content-section animate-on-scroll">
            <h2>
              <i className="fa-solid fa-star"></i> Our Core Values
            </h2>
            <div className="values-grid">
              {coreValues.map((val, idx) => (
                <div key={idx} className="value-card">
                  <i className={`fa-solid ${val.icon}`}></i>
                  <span>{val.title}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="about-content-section animate-on-scroll">
            <h2>
              <i className="fa-solid fa-industry"></i> Infrastructure
            </h2>
            <p>
              Our state-of-the-art manufacturing facility in Ahmedabad spans 15,000 square feet, equipped with
              modern CNC machines, testing laboratories, and assembly lines. We maintain strict quality control at
              every stage of production.
            </p>
          </div>

          <div className="about-content-section animate-on-scroll">
            <h2>
              <i className="fa-solid fa-users-gear"></i> Our Team
            </h2>
            <p>
              Led by industry veterans with decades of experience, our team includes skilled engineers,
              technicians, quality control experts, and customer support specialists dedicated to your success.
            </p>
          </div>

          <div className="about-content-section animate-on-scroll">
            <h2>
              <i className="fa-solid fa-certificate"></i> Our Certifications
            </h2>
            <p>
              We maintain strict compliance with international manufacturing and quality standards. As an ISO & CE
              Certified manufacturer, our corporate mandate focuses on delivering excellence, ensuring consistent
              growth, and maintaining strong core values across all operations.
            </p>
            <CertificatesGallery />
          </div>

        </div>
      </section>
    </main>
  );
}
