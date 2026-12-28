import { useState, type KeyboardEvent } from 'react';
import { APPLY_URL, PHASES } from '../data/programData';
import { Reveal } from './Reveal';

export function JourneySection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      setActiveIndex((index + 1) % PHASES.length);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setActiveIndex((index - 1 + PHASES.length) % PHASES.length);
    } else if (event.key === 'Home') {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      setActiveIndex(PHASES.length - 1);
    }
  };

  return (
    <section id="journey" className="section-journey">
      <div className="wrap journey-inner">
        <Reveal className="section-head">
          <h2 className="H journey-heading">Three phases. One path.</h2>
          <p className="T section-note-dark">Click a phase to explore it ↓</p>
        </Reveal>

        <nav className="jump" aria-label="Jump to phase">
          {PHASES.map((phase) => (
            <a key={phase.id} href={`#${phase.id}`}>
              <span className="jump-meta">
                <span>{phase.phaseName}</span>
                <span>{phase.months}</span>
              </span>
              <b>{phase.title}</b>
            </a>
          ))}
        </nav>

        <div className="tabs">
          <div className="bar2" role="tablist" aria-label="Program phases">
            {PHASES.map((phase, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={phase.id}
                  type="button"
                  role="tab"
                  id={`tab-${phase.id}`}
                  aria-selected={isActive}
                  aria-controls={phase.id}
                  tabIndex={isActive ? 0 : -1}
                  className={`tab-btn ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActiveIndex(index)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                >
                  <span className="tab-meta">
                    <span>{phase.phaseName}</span>
                    <span>{phase.months}</span>
                  </span>
                  <b>{phase.title}</b>
                </button>
              );
            })}
          </div>

          <div className="panels">
            {PHASES.map((phase, index) => {
              const isActive = index === activeIndex;
              return (
                <div
                  key={phase.id}
                  id={phase.id}
                  role="tabpanel"
                  aria-labelledby={`tab-${phase.id}`}
                  className={`pn ${isActive ? 'is-active' : ''}`}
                >
                  <div className="pimg">
                    <img
                      src={phase.image}
                      alt=""
                      style={{
                        objectPosition: phase.objectPosition,
                        transform: `scale(${phase.imageScale})`,
                      }}
                    />
                    <div className="pimg-scrim" />
                    <div className="H pimg-title">{phase.overlayTitle}</div>
                  </div>
                  <div className="phase-body">
                    <div className="T phase-meta">
                      <span>{phase.phaseName}</span>
                      <span className="meta-rule" aria-hidden="true" />
                      <span>{phase.months}</span>
                    </div>
                    <h3 className="H phase-title">{phase.title}</h3>
                    <p className="T phase-subtitle">{phase.subtitle}</p>
                    <ul className="phase-list">
                      {phase.points.map((point, idx) => (
                        <li key={point}>
                          <b>{idx + 1}</b>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="T phase-callout">{phase.callout}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <Reveal className="section-cta-row">
          <a className="btn" href={APPLY_URL} target="_blank" rel="noopener noreferrer">
            Apply to Join
          </a>
        </Reveal>
      </div>
    </section>
  );
}
