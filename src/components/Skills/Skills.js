import React from "react";
import { Element } from "react-scroll";
import { skillCategories } from "../../data/content";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import "./_skills.scss";

function Skills() {
  return (
    <Element name="skills-page" className="section skills-page" id="skills-page">
      <div className="container">
        <SectionHeading eyebrow="Toolbox" title="My Skills" />
        <div className="skills-grid">
          {skillCategories.map((cat, ci) => (
            <Reveal
              as="section"
              className="card skill-card"
              delay={ci * 90}
              variant={["flip", "zoom", "blur", "pop"][ci % 4]}
              key={cat.title}
              aria-label={cat.title}
            >
              <h3>{cat.title}</h3>
              <ul className="chips">
                {cat.items.map(({ name, icon: Icon }) => (
                  <li className="chip" key={name}>
                    <Icon aria-hidden="true" />
                    {name}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </Element>
  );
}

export default Skills;
