import React from "react";
import { Element, Link } from "react-scroll";
import { LuArrowUp, LuFileText, LuMail, LuPhone } from "react-icons/lu";
import { SiGithub } from "react-icons/si";
import { contact } from "../../data/content";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import "./_footer.scss";

function Contact() {
  return (
    <Element name="contact" className="section contact" id="contact">
      <div className="container">
        <SectionHeading eyebrow="Get in touch" title="Contact" />
        <Reveal className="contact-grid" variant="blur">
          <a className="card contact-card" href={`tel:${contact.phone}`}>
            <LuPhone aria-hidden="true" />
            <span className="label">Phone</span>
            <span className="value">{contact.phone}</span>
          </a>
          <a className="card contact-card" href={`mailto:${contact.email}`}>
            <LuMail aria-hidden="true" />
            <span className="label">Email</span>
            <span className="value">{contact.email}</span>
          </a>
          <a
            className="card contact-card"
            href={contact.resumeLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            <LuFileText aria-hidden="true" />
            <span className="label">Resume</span>
            <span className="value">View Resume</span>
          </a>
          <a
            className="card contact-card"
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <SiGithub aria-hidden="true" />
            <span className="label">GitHub</span>
            <span className="value">Muthuvignesh25</span>
          </a>
        </Reveal>
      </div>
      <footer className="footer container">
        <span>© {new Date().getFullYear()} Muthuvignesh</span>
        <Link to="home" smooth duration={400} href="#home" className="to-top">
          Back to top <LuArrowUp aria-hidden="true" />
        </Link>
      </footer>
    </Element>
  );
}

export default Contact;
