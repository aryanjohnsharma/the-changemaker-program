import { useRef, useState, type TouchEvent } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { MEDIA, TESTIMONIALS } from '../data/programData';
import { Reveal } from './Reveal';

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const total = TESTIMONIALS.length;
  const active = TESTIMONIALS[activeIndex];

  const goTo = (index: number) => {
    const next = (index + total) % total;
    setActiveIndex(next);
    setIsExpanded(false);
  };

  const handleTouchStart = (e: TouchEvent<HTMLElement>) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 48) return;
    if (delta < 0) goTo(activeIndex + 1);
    else goTo(activeIndex - 1);
  };

  return (
    <section className="section-testimonials">
      <div className="wrap testimonials-inner">
        <Reveal className="section-head">
          <h2 className="H testimonials-heading">Hear from leaders who have worked with us</h2>
        </Reveal>

        <div className="g2 testimonials-grid">
          <Reveal className="video-card">
            <div className="video-backdrop" aria-hidden="true">
              <img src={MEDIA.deepakPoster} alt="" />
            </div>
            <div className="video-foreground">
              <video
                controls
                playsInline
                preload="metadata"
                poster={MEDIA.deepakPoster}
                aria-label="Video testimonial from Deepak Wadhwani"
                className="testimonial-video"
              >
                <source src={MEDIA.deepakVideo} type="video/mp4" />
              </video>
              <div className="T video-name">Deepak Wadhwani</div>
              <div className="T video-role">Creator of Business Buddha</div>
              <div className="T video-role">TEDx and International Speaker</div>
            </div>
          </Reveal>

          <div className="tmw">
            <article
              key={active.id}
              id={`testimonial-${active.id}`}
              className="tmc is-active"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              aria-live="polite"
            >
              <div className="tmc-top">
                <div className="H tmc-quote-mark" aria-hidden="true">
                  “
                </div>
                <div className="T tmc-count" aria-label={`Slide ${activeIndex + 1} of ${total}`}>
                  {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                </div>
              </div>

              <div className="T tmc-quote">
                {active.highlight && <span className="tmc-highlight">{active.highlight}</span>}
                {active.quote}
              </div>

              {active.secondaryQuote && (
                <div className="T tmc-secondary">{active.secondaryQuote}</div>
              )}

              <div className="tmc-expand-wrap">
                <button
                  type="button"
                  className="T tmc-summary"
                  aria-expanded={isExpanded}
                  onClick={() => setIsExpanded((prev) => !prev)}
                >
                  {isExpanded ? 'Read less' : 'Read full story'}
                </button>
                {isExpanded && (
                  <div
                    className="T tmc-more"
                    style={{ maxHeight: active.moreMaxHeight ?? 220 }}
                  >
                    {active.moreParagraphs.map((paragraph, pIdx) => (
                      <p key={pIdx}>{paragraph}</p>
                    ))}
                  </div>
                )}
              </div>

              <div className="tmc-author">
                <img
                  src={active.avatar}
                  alt={active.name}
                  style={
                    active.avatarPosition ? { objectPosition: active.avatarPosition } : undefined
                  }
                />
                <div>
                  <div className="T tmc-name">{active.name}</div>
                  {active.roleLines.map((line) => (
                    <div key={line} className="T tmc-role">
                      {line}
                    </div>
                  ))}
                </div>
              </div>
            </article>

            {/* Prev / Next arrows + pill progress indicator */}
            <div className="tmn-bar">
              <button
                type="button"
                className="tmn-arrow"
                onClick={() => goTo(activeIndex - 1)}
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={20} strokeWidth={2.25} />
              </button>

              <div className="tmn" role="tablist" aria-label="Written testimonials">
                {TESTIMONIALS.map((item, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls={`testimonial-${item.id}`}
                      aria-label={`Show testimonial from ${item.name}`}
                      className={`tmn-dot ${isActive ? 'is-active' : ''}`}
                      onClick={() => goTo(index)}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                className="tmn-arrow"
                onClick={() => goTo(activeIndex + 1)}
                aria-label="Next testimonial"
              >
                <ChevronRight size={20} strokeWidth={2.25} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
