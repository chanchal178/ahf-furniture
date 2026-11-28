export default function Contact() {
  return (
    <>
      <section className="page-hero">
        <p className="eyebrow">LET'S CONNECT</p>

        <h1>
          Have a space in mind?
          <br />
          <em>Let's talk.</em>
        </h1>

        <p>
          For custom furniture, project enquiries or simply to say hello,
          reach out to us.
        </p>
      </section>

      <section className="contact-layout section-wrap">
        <div className="contact-details">
          <p className="eyebrow">CONTACT AHF FURNITURE</p>

          <h2>
            We'd love to
            <br />
            <em>hear from you.</em>
          </h2>

          <div className="contact-item">
            <small>CALL US</small>
            <a href="tel:+919913014019">+91 99130 14019</a>
            <a href="tel:+916367754060">+91 63677 54060</a>
          </div>

          <div className="contact-item">
            <small>EMAIL US</small>
            <a href="mailto:hira.ram.15@email.com">
              hira.ram.15@email.com
            </a>
          </div>

          <div className="contact-item">
            <small>VISIT US</small>
            <p>
              16 Prime Industrial Park,
              <br />
              Satej, Gujarat
            </p>
          </div>

          <a
            className="btn whatsapp-btn"
            href="https://wa.me/919913014019"
            target="_blank"
            rel="noreferrer"
          >
            Chat on WhatsApp ↗
          </a>

          <a
            className="text-link"
            href="https://wa.me/916367754060"
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp: +91 63677 54060 ↗
          </a>
        </div>

        <div className="contact-map">
          <div className="map-heading">
            <span>FIND US</span>
            <span>AHF FURNITURE</span>
          </div>

          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d117486.49671475093!2d72.4365487157159!3d23.043847322999667!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e9d003a42e483%3A0x64bf2bcf52f5f6c4!2sArjun%20enterprises!5e0!3m2!1sen!2sin!4v1793535683293!5m2!1sen!2sin"
            title="AHF Furniture location"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </section>
    </>
  );
}