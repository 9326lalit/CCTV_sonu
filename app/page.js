"use client";

export default function HomePage() {
  return (
    <div className="page-shell">
      <header className="header">
        <div className="brand">
          <div className="brand-mark">SN</div>
          <div>
            <div className="brand-name">SuryaNetra</div>
            <div className="brand-tag">Smart Surveillance</div>
          </div>
        </div>
        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#industries">Industries</a>
          <a href="#process">Process</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="cta-button" href="#contact">WhatsApp</a>
      </header>

      <section id="home" className="hero-section">
        <div className="hero-copy">
          <span className="eyebrow">Trusted by 500+ families, businesses, industries</span>
          <h1>Professional CCTV for homes, farms, shops & industries.</h1>
          <p>Protect your family, business, farmland and valuable assets with advanced surveillance systems engineered for total peace of mind.</p>
          <div className="hero-actions">
            <a className="primary-btn" href="#contact">Book Free Site Visit</a>
            <a className="secondary-btn" href="https://wa.me/919876543210" target="_blank">WhatsApp Expert</a>
          </div>
          <div className="hero-stats">
            <div><strong>1000+</strong><span>Projects Completed</span></div>
            <div><strong>500+</strong><span>Satisfied Customers</span></div>
            <div><strong>24×7</strong><span>Support Available</span></div>
            <div><strong>10+</strong><span>Years Experience</span></div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-card live-card">
            <strong>Live monitoring</strong>
            <span>All cameras online</span>
          </div>
          <div className="hero-image-frame">
            <img src="/images/hero-farmers.png" alt="Farmers CCTV Surveillance" />
          </div>
          <div className="hero-card feature-card">
            <strong>4K Night Vision</strong>
            <span>Crystal-clear footage</span>
          </div>
        </div>
      </section>

      <section id="services" className="section section-light">
        <div className="section-header">
          <p className="section-label">Our Services</p>
          <h2>Complete security solutions, end-to-end.</h2>
          <p>From consultation to long-term support — every component is engineered for clarity, reliability and uptime.</p>
        </div>
        <div className="cards-grid services-grid">
          <article className="service-card">
            <img src="/images/service-1.png" alt="Residential CCTV" />
            <h3>Residential CCTV</h3>
            <p>Home security with smart remote viewing.</p>
            <a href="#contact">Learn More</a>
          </article>
          <article className="service-card">
            <img src="/images/service-2.png" alt="Commercial CCTV" />
            <h3>Commercial CCTV</h3>
            <p>Protect your shop, office and storefront 24×7.</p>
            <a href="#contact">Learn More</a>
          </article>
          <article className="service-card">
            <img src="/images/service-3.png" alt="Industrial Security" />
            <h3>Industrial Security</h3>
            <p>Plant-wide surveillance for factories and warehouses.</p>
            <a href="#contact">Learn More</a>
          </article>
          <article className="service-card">
            <img src="/images/service-4.png" alt="Farm Surveillance" />
            <h3>Farm Surveillance</h3>
            <p>Monitor farmland, livestock and crop safety.</p>
            <a href="#contact">Learn More</a>
          </article>
          <article className="service-card">
            <img src="/images/service-5.png" alt="PTZ & IP Cameras" />
            <h3>PTZ & IP Cameras</h3>
            <p>Smart coverage for large sites and flexible views.</p>
            <a href="#contact">Learn More</a>
          </article>
          <article className="service-card">
            <img src="/images/service-6.png" alt="Night Vision Systems" />
            <h3>Night Vision Systems</h3>
            <p>Clear footage after dark with low-light sensors.</p>
            <a href="#contact">Learn More</a>
          </article>
        </div>
      </section>

      <section id="industries" className="section section-white">
        <div className="section-header">
          <p className="section-label">Industries We Serve</p>
          <h2>Tailored security for every property type.</h2>
          <p>From village farmhouses to enterprise plants — we engineer the right system for your environment.</p>
        </div>
        <div className="cards-grid industries-grid">
          <article className="industry-card">
            <h3>Homes & Villas</h3>
            <p>Secure living spaces with intelligent alerts.</p>
          </article>
          <article className="industry-card">
            <h3>Apartments & Societies</h3>
            <p>24×7 surveillance for community living.</p>
          </article>
          <article className="industry-card">
            <h3>Farms & Agriculture</h3>
            <p>Crop, livestock and boundary protection.</p>
          </article>
          <article className="industry-card">
            <h3>Retail & Jewellery</h3>
            <p>High-value asset monitoring and guard support.</p>
          </article>
        </div>
      </section>

      <section className="section section-dark stats-section">
        <div className="stats-grid">
          <div className="stat-card"><strong>Certified Engineers</strong><span>Trusted, background-verified teams.</span></div>
          <div className="stat-card"><strong>Fast Service</strong><span>Same-day site visits across most service areas.</span></div>
          <div className="stat-card"><strong>Warranty Included</strong><span>Comprehensive product + workmanship warranty.</span></div>
          <div className="stat-card"><strong>After-Sales Support</strong><span>Dedicated support after every installation.</span></div>
          <div className="stat-card"><strong>Premium Brands Only</strong><span>Hikvision, CP Plus, Dahua, Honeywell and more.</span></div>
          <div className="stat-card"><strong>Transparent Pricing</strong><span>Clear quotes, no hidden charges.</span></div>
        </div>
      </section>

      <section id="process" className="section section-light process-section">
        <div className="section-header">
          <p className="section-label">How We Work</p>
          <h2>A precise, 8-step installation process.</h2>
        </div>
        <div className="process-cards">
          <article className="process-card"><h3>01</h3><p>Free Consultation</p></article>
          <article className="process-card"><h3>02</h3><p>Site Survey</p></article>
          <article className="process-card"><h3>03</h3><p>System Design</p></article>
          <article className="process-card"><h3>04</h3><p>Product Selection</p></article>
          <article className="process-card"><h3>05</h3><p>Professional Installation</p></article>
          <article className="process-card"><h3>06</h3><p>Testing & Commissioning</p></article>
          <article className="process-card"><h3>07</h3><p>Training & Handover</p></article>
          <article className="process-card"><h3>08</h3><p>Long-Term Support</p></article>
        </div>
      </section>

      <section id="projects" className="section section-white projects-section">
        <div className="section-header">
          <p className="section-label">Recent Projects</p>
          <h2>A glimpse of our installations.</h2>
          <p>Every project completed with the same standard of craft.</p>
        </div>
        <div className="projects-grid">
          <div className="project-card"><img src="/images/project-1.png" alt="Project" /><span>Residential</span></div>
          <div className="project-card"><img src="/images/project-2.svg" alt="Project" /><span>Warehouse</span></div>
          <div className="project-card"><img src="/images/project-3.svg" alt="Project" /><span>Farm</span></div>
          <div className="project-card"><img src="/images/project-4.svg" alt="Project" /><span>Office</span></div>
          <div className="project-card"><img src="/images/project-5.svg" alt="Project" /><span>Retail</span></div>
          <div className="project-card"><img src="/images/project-6.svg" alt="Project" /><span>School</span></div>
        </div>
      </section>

      <section className="section section-dark testimonial-section">
        <div className="testimonial-card">
          <p>“I can now monitor my farmland from my phone, even at night. Best decision for my family’s peace of mind.”</p>
          <div className="testimonial-author">
            <span>Suraj Gosale</span>
            <small>Surya Village · Farm Surveillance</small>
          </div>
        </div>
      </section>

      <section className="section section-light about-section">
        <div className="about-grid">
          <div>
            <p className="section-label">About SuryaNetra</p>
            <h2>Founded on a simple promise — every property deserves security.</h2>
            <p>SuryaNetra was founded by Lalit Khairnar with a clear mission: bring honest, world-class CCTV installation to homes, farms, shops and industries across India.</p>
            <div className="about-badges">
              <span>Mission: Safer spaces, smarter surveillance.</span>
              <span>Vision: Reliable remote CCTV access.</span>
              <span>Values: Integrity, care, customer-first.</span>
            </div>
          </div>
          <div className="about-image-panel">
            <img src="/images/about-1.svg" alt="About SuryaNetra" />
            <div className="about-quick">
              <strong>10+</strong>
              <span>Years of combined experience</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-white faq-section">
        <div className="faq-header">
          <p className="section-label">Frequently Asked Questions</p>
          <h2>Answers to common questions.</h2>
        </div>
        <div className="faq-list">
          <details><summary>How much does a CCTV installation cost?</summary><p>Pricing depends on camera type, cabling and storage. We quote after a free site survey.</p></details>
          <details><summary>How long does installation take?</summary><p>Most systems are installed in one day for homes and small businesses.</p></details>
          <details><summary>Do you provide a warranty?</summary><p>Yes, we include product and workmanship warranty with every installation.</p></details>
          <details><summary>Can I view my CCTV cameras from my mobile?</summary><p>Yes, all systems are mobile-ready with secure remote access.</p></details>
        </div>
      </section>

      <section id="contact" className="section section-dark contact-section">
        <div className="contact-shell">
          <div className="contact-info">
            <p className="section-label">Get In Touch</p>
            <h2>Book a free site survey today.</h2>
            <p>Tell us about your property — we’ll schedule a free site visit and design a custom security solution.</p>
            <div className="contact-boxes">
              <div><strong>Call / WhatsApp</strong><span>+91 98765 43210</span></div>
              <div><strong>Email</strong><span>hello@suryanetra.in</span></div>
              <div><strong>Service Area</strong><span>Across India · HQ in Maharashtra</span></div>
            </div>
          </div>
          <form className="contact-form" onSubmit={(event) => event.preventDefault()}>
            <div className="form-grid">
              <input type="text" placeholder="Full Name" required />
              <input type="tel" placeholder="Phone Number" required />
              <input type="text" placeholder="City" required />
              <input type="text" placeholder="Property Type" required />
            </div>
            <textarea placeholder="Message" rows="4"></textarea>
            <button type="submit">Get Free Site Survey</button>
          </form>
        </div>
      </section>

      <footer className="footer">
        <p>Built by Lalit Khairnar</p>
        <p>SuryaNetra Smart Surveillance · Designed for farms, homes, shops and industries.</p>
      </footer>
    </div>
  );
}
