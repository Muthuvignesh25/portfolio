import React, { useState } from "react";
import { Element } from "react-scroll";
import { TypeAnimation } from "react-type-animation";
import { LuArrowRight, LuDownload, LuMail, LuPhone } from "react-icons/lu";
import { SiGithub } from "react-icons/si";
import profileImage from "../../assets/images/latest-profile.jpg";
import { contact, profile } from "../../data/content";
import useReducedMotion from "../../hooks/useReducedMotion";
import Reveal from "../ui/Reveal";
import "./_header.scss";

function Header() {
  const reduced = useReducedMotion();
  const [tilted, setTilted] = useState(false);
  return (
    <Element name="home" className="hero" id="home">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <Reveal as="span" className="badge">
            <span className="pulse" aria-hidden="true" /> Software Engineer
          </Reveal>
          <Reveal delay={80}>
            <h1 className="hero-title" aria-label={profile.greeting}>
              {reduced ? (
                <span className="gradient-text">{profile.greeting}</span>
              ) : (
                <TypeAnimation
                  sequence={[profile.greeting]}
                  speed={40}
                  cursor
                  wrapper="span"
                  className="gradient-text type-cursor"
                  aria-hidden="true"
                />
              )}
            </h1>
          </Reveal>
          <Reveal as="p" className="hero-summary" delay={160}>
            {profile.summary}
          </Reveal>
          <Reveal className="hero-cta" delay={240}>
            <a
              className="btn btn-primary"
              href={contact.resumeLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              View Resume <LuArrowRight aria-hidden="true" />
            </a>
            <a
              className="btn btn-secondary"
              href={contact.resumeFile}
              download="MuthuvigneshN_Resume.pdf"
            >
              <LuDownload aria-hidden="true" /> Download PDF
            </a>
          </Reveal>
          <Reveal className="hero-links" delay={320}>
            <a href={`mailto:${contact.email}`} aria-label="Email">
              <LuMail aria-hidden="true" />
            </a>
            <a href={`tel:${contact.phone}`} aria-label="Phone">
              <LuPhone aria-hidden="true" />
            </a>
            <a
              href={contact.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <SiGithub aria-hidden="true" />
            </a>
          </Reveal>
        </div>
        <Reveal className="hero-photo" delay={200} variant="zoom">
          <div
            className={`photo-frame ${tilted ? "is-tilted" : ""}`}
            onPointerUp={(e) => {
              if (e.pointerType !== "mouse") setTilted((t) => !t);
            }}
          >
            <img
              src={profileImage}
              alt="Portrait of Muthuvignesh"
              width="450"
              height="450"
              fetchpriority="high"
            />
          </div>
        </Reveal>
      </div>
    </Element>
  );
}

export default Header;
