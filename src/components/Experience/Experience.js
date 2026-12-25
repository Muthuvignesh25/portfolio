import React from "react";
import { Element } from "react-scroll";
import { LuBuilding2, LuCalendar } from "react-icons/lu";
import { experiences } from "../../data/content";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import "./_experience.scss";

function Experience() {
  return (
    <Element name="experience" className="section experience" id="experience">
      <div className="container">
        <SectionHeading eyebrow="Career" title="Work Experience" />
        <ol className="timeline">
          {experiences.map((exp, i) => (
            <Reveal
              as="li"
              className="timeline-item"
              delay={i * 120}
              variant={i % 2 ? "right" : "left"}
              key={exp.company}
            >
              <span className="timeline-dot" aria-hidden="true" />
              <article className="card timeline-card">
                <header className="timeline-head">
                  <span className="logo-chip">
                    {exp.logo ? (
                      <img src={exp.logo} alt="" width="40" height="40" loading="lazy" />
                    ) : (
                      <LuBuilding2 aria-hidden="true" />
                    )}
                  </span>
                  <div>
                    <h3>{exp.role}</h3>
                    <p className="company">{exp.company}</p>
                  </div>
                  <span className="date">
                    <LuCalendar aria-hidden="true" /> {exp.date}
                  </span>
                </header>
                <ul className="points">
                  {exp.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </ol>
      </div>
    </Element>
  );
}

export default Experience;
