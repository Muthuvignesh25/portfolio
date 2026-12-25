import React, { useCallback, useEffect, useRef, useState } from "react";
import { Element } from "react-scroll";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";
import { certifications } from "../../data/content";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import "./_certifications.scss";

const INTERVAL_MS = 5000;

function Certifications() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef(null);
  const slideRefs = useRef([]);
  const [height, setHeight] = useState(null);
  const count = certifications.length;

  const go = useCallback((i) => setIndex((i + count) % count), [count]);

  const measure = useCallback(() => {
    const el = slideRefs.current[index];
    if (el) setHeight(el.offsetHeight);
  }, [index]);

  useEffect(() => {
    measure();
    const el = slideRefs.current[index];
    let ro;
    if (el && typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(measure);
      ro.observe(el);
    }
    window.addEventListener("resize", measure);
    window.addEventListener("orientationchange", measure);
    return () => {
      if (ro) ro.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("orientationchange", measure);
    };
  }, [measure, index]);

  useEffect(() => {
    if (paused || count < 2) return undefined;
    const id = setInterval(() => setIndex((i) => (i + 1) % count), INTERVAL_MS);
    return () => clearInterval(id);
  }, [paused, count, index]);

  const onTouchEnd = (e) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
    touchX.current = null;
  };

  if (!count) return null;

  return (
    <Element name="certifications" className="section certifications" id="certifications">
      <div className="container">
        <SectionHeading eyebrow="Recognition" title="Certifications" />
        <Reveal
          className="carousel"
          variant="zoom"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={onTouchEnd}
          role="region"
          aria-roledescription="carousel"
          aria-label="Certifications"
        >
          <div className="carousel-viewport" style={height ? { height } : undefined}>
            <div className="carousel-track" style={{ transform: `translateX(-${index * 100}%)` }}>
              {certifications.map(({ title, image }, i) => (
                <figure
                  className="carousel-slide"
                  key={title}
                  ref={(el) => (slideRefs.current[i] = el)}
                  aria-hidden={i !== index}
                >
                  <img src={image} alt={title} draggable="false" onLoad={measure} />
                  <figcaption>{title}</figcaption>
                </figure>
              ))}
            </div>
          </div>
          <button type="button" className="carousel-btn prev" onClick={() => go(index - 1)} aria-label="Previous certificate">
            <LuChevronLeft aria-hidden="true" />
          </button>
          <button type="button" className="carousel-btn next" onClick={() => go(index + 1)} aria-label="Next certificate">
            <LuChevronRight aria-hidden="true" />
          </button>
          <div className="carousel-dots">
            {certifications.map(({ title }, i) => (
              <button
                type="button"
                key={title}
                className={i === index ? "is-active" : ""}
                onClick={() => go(i)}
                aria-label={`Go to ${title}`}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </Element>
  );
}

export default Certifications;

