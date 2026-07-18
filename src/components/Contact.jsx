import { useRef } from "react";
import emailjs from "@emailjs/browser";
import { MapPin, Phone, Mail, Quote } from "lucide-react";
import { toast } from "react-toastify";

function Contact() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(() => {
        toast.success("Message sent successfully!");
        form.current.reset();
      })
      .catch((error) => {
        console.log(error);
        toast.error("Failed to send message!");
      });
  };

  return (
    <section id="contact">
      <div className="container contact-container">

        <h2 className="section-title">Contact Me</h2>

        <p className="section-subtitle text-center">
          Let's Discuss Your Project
        </p>

        <div className="contact-grid">

          <form ref={form} onSubmit={sendEmail} className="contact-form">

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              required
            />

            <textarea
              name="message"
              rows="5"
              placeholder="Project Details"
              required
            ></textarea>

            <button type="submit" className="btn btn-primary">
              Send Message
            </button>

          </form>

          <div>

            <ContactItem
              icon={<MapPin />}
              label="Bahawalpur, Pakistan"
            />

            <ContactItem
              icon={<Phone />}
              label="+92 303 4584132"
              href="https://wa.me/923034584132"
            />

            <ContactItem
              icon={<Mail />}
              label="www.aqsamjaved786@gmail.com"
              href="mailto:www.aqsamjaved786@gmail.com"
            />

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