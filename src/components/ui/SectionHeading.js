import React from "react";
import Reveal from "./Reveal";

function SectionHeading({ eyebrow, title, id }) {
  return (
    <Reveal className="section-heading" variant="left">
      <span className="eyebrow">{eyebrow}</span>
      <h2 id={id}>{title}</h2>
    </Reveal>
  );
}

export default SectionHeading;
