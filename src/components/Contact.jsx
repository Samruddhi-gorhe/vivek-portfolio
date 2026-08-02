import { Mail, Phone } from "lucide-react";

function Contact() {
  return (
    <section id="contact" className="contact-section">

      <p className="eyebrow">
        CONTACT
      </p>

      <h2>
        Let's build something great.
      </h2>

      <p>
        Interested in connecting or discussing a Java
        development opportunity? Feel free to get in touch.
      </p>


      <div className="contact-buttons">

        <a
          href="mailto:vivekmurtadak11@gmail.com"
          className="contact-item"
        >
          <Mail size={19} />

          <span>
            vivekmurtadak11@gmail.com
          </span>
        </a>


        <a
          href="tel:+917057572202"
          className="contact-item"
        >
          <Phone size={19} />

          <span>
            +91 70575 72202
          </span>
        </a>


        <a
          href="https://www.linkedin.com/in/vivek-murtadak-893a66171/"
          target="_blank"
          rel="noreferrer"
          className="contact-item"
        >
          LinkedIn
        </a>

      </div>

    </section>
  );
}

export default Contact;