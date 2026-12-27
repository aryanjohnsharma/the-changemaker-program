import { Check } from 'lucide-react';
import { INCLUDED_TILES, STATS } from '../data/programData';
import { useInView } from '../hooks/useInView';
import { AnimatedCounter } from './AnimatedCounter';
import { Reveal } from './Reveal';

export function IncludedSection() {
  const { ref: railRef, isInView } = useInView(0.15);

  return (
    <section id="inside" className="section-inside">
      <div className="wrap inside-inner">
        <Reveal>
          <h2 className="H section-heading">What’s included in your transformation</h2>
        </Reveal>

        <div className="g4 stats-grid">
          {STATS.map((stat) => (
            <Reveal key={stat.title} className="stat-card">
              <div className="H stat-number">
                <AnimatedCounter target={stat.value} durationMs={stat.durationMs} />
              </div>
              <div className="T stat-title">{stat.title}</div>
              <div className="T stat-desc">{stat.description}</div>
            </Reveal>
          ))}
        </div>

        <div
          ref={railRef}
          className={`included-timeline ${isInView ? 'is-active' : ''}`}
        >
          {/* Continuous animated line that covers every item */}
          <div className="timeline-track" aria-hidden="true">
            <span className="timeline-fill" />
            <span className="timeline-pulse" />
          </div>

          <div className="included-grid-line">
            {INCLUDED_TILES.map((tile, idx) => (
              <div
                key={tile.title}
                className="included-step"
                style={{ transitionDelay: `${idx * 140}ms` }}
              >
                <div className="included-node" aria-hidden="true">
                  <span className="check-badge">
                    <Check size={14} strokeWidth={2.75} />
                  </span>
                </div>
                <div className="included-copy">
                  <div className="T included-title">{tile.title}</div>
                  <div className="T included-desc">{tile.description}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
