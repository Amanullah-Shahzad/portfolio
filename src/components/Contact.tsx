import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-shell">
        <div className="contact-head">
          <div>
            <p className="contact-kicker">Contact</p>
            <h3>Let&apos;s build something impactful together.</h3>
          </div>
          <a
            href="mailto:asifullahsamim@gmail.com"
            className="contact-cta"
            data-cursor="disable"
          >
            Start a conversation <MdArrowOutward />
          </a>
        </div>

        <div className="contact-grid">
          <div className="contact-card">
            <h4>Email</h4>
            <p className="contact-detail">
              <a href="mailto:asifullahsamim@gmail.com" data-cursor="disable">
                asifullahsamim@gmail.com
              </a>
            </p>
            <h4>Education</h4>
            <p className="contact-detail">MSc in Computer Science</p>
          </div>

          <div className="contact-card">
            <h4>Social</h4>
            <a
              href="https://github.com/raxx21"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              GitHub <MdArrowOutward />
            </a>
            <a
              href="https://www.linkedin.com/in/rajesh-chityal-2a70141b3"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              LinkedIn <MdArrowOutward />
            </a>
            <a
              href="https://x.com/raxx21_official"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              X / Twitter <MdArrowOutward />
            </a>
            <a
              href="https://www.instagram.com/therajeshchityal"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Instagram <MdArrowOutward />
            </a>
          </div>

          <div className="contact-card contact-brand">
            <h4>Crafted by</h4>
            <h2>Amanullah Shahzad</h2>
            <p className="contact-detail">
              Full Stack Engineer focused on reliable, scalable products.
            </p>
          </div>
        </div>

        <div className="contact-meta">
          <p>Available for collaboration, consulting, and full-time roles.</p>
          <h5>
            <MdCopyright /> 2026 Amanullah Shahzad
          </h5>
        </div>
      </div>
    </div>
  );
};

export default Contact;
