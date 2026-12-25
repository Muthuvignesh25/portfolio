import React from "react";
import { Element } from "react-scroll";
import { achievements } from "../../data/content";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import "./_achievements.scss";

function Achievements() {
  return (
    <Element name="achievements" className="section achievements" id="achievements">
      <div className="container">
        <SectionHeading eyebrow="Highlights" title="Achievements" />
        <div className="achievements-grid">
          {achievements.map(({ title, icon: Icon, points }, i) => (
            <Reveal as="article" className="card achievement-card" delay={i * 90} variant={i % 2 ? "right" : "left"} key={title}>
              <span className="achievement-icon">
                <Icon aria-hidden="true" />
              </span>
              <h3>{title}</h3>
              <ul className="points">
                {points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </Element>
  );
}

export default Achievements;
