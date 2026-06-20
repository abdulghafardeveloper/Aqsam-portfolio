import { MapPin, Phone, Mail, Quote } from "lucide-react";

function Contact() {
  return (
    <section id="contact">
      <div className="container contact-container">
        <h2 className="section-title">Contact Me</h2>
        <p className="section-subtitle text-center">Let's Discuss Your Project</p>

        <div className="contact-grid">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert("Thanks! Your message has been recorded.");
            }}
            className="contact-form"
          >
            <input required placeholder="Full Name" />

            <input required type="email" placeholder="Email Address" />

            <textarea required rows="5" placeholder="Project Details"></textarea>

            <button className="btn btn-primary">Send Message</button>
          </form>

          <div>
            <ContactItem icon={<MapPin />} label="Bahwalpur, Pakistan" />
            <ContactItem icon={<Phone />} label="+92 303 4584132" href="https://wa.me/923098951687" />
            <ContactItem icon={<Mail />} label="www.aqsamjaved786@gmail.com" href="mailto:www.aqsamjaved786@gmail.com" />
          
            <div className="quote-box">
              <Quote />
              <p>
                Let's turn your idea into a Shopify store that actually sells.
                Fast replies, clean work.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactItem({ icon, label, href }) {
  const content = (
    <div className="contact-item">
      <div className="contact-icon">{icon}</div>
      <span>{label}</span>
    </div>
  );

  return href ? (
    <a href={href} target="_blank" rel="noreferrer">
      {content}
    </a>
  ) : (
    content
  );
}

export default Contact;