import { useEffect, useRef, useState, type ComponentType, type MouseEvent } from 'react';
import {
  BookOpen,
  Calendar,
  Check,
  Compass,
  Feather,
  Globe,
  GraduationCap,
  Headphones,
  Heart,
  HeartHandshake,
  MessageSquareQuote,
  Mic,
  Presentation,
  Radio,
  Sparkles,
  Tag,
  TrendingUp,
  Users,
} from 'lucide-react';
import {
  APPLY_URL,
  EXPERT_CARDS,
  GUIDE_CREDENTIALS,
  IDEA_STEPS,
  MARQUEE_ITEMS,
  MEDIA,
  OUTCOMES,
  PRESS_LOGOS,
  THOUGHT_LEADERSHIP_PILLARS,
} from '../data/programData';
import { Reveal } from '../components/Reveal';
import { JourneySection } from '../components/JourneySection';
import { IncludedSection } from '../components/IncludedSection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { FaqSection } from '../components/FaqSection';
import { InvitationSection } from '../components/InvitationSection';
import { Footer } from '../components/Footer';

type IconComponent = ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;

const IDEA_ICONS: Record<string, IconComponent> = {
  Heal: Heart,
  Free: Feather,
  Express: Mic,
  Impact: Globe,
};

const MARQUEE_ICONS: Record<string, IconComponent> = {
  'Identity Reset': Sparkles,
  'Keynote Message': MessageSquareQuote,
  'Stage Roadmap': Compass,
  'Your Book': BookOpen,
  'Your Podcast': Headphones,
  'TED-style Talk': Mic,
  'Thought Leadership': Globe,
};

const OUTCOME_ICONS: Record<string, IconComponent> = {
  '01': Mic,
  '02': MessageSquareQuote,
  '03': Users,
  '04': TrendingUp,
  '05': HeartHandshake,
  '06': Compass,
};

const EXPERT_ICONS: Record<string, IconComponent> = {
  '01': GraduationCap,
  '02': BookOpen,
  '03': Radio,
  '04': Presentation,
};

const INVESTMENT_HIGHLIGHTS = [
  '52 live weekly sessions (lifetime recordings)',
  '8 one-to-one co-coach sessions',
  '4 strategy sessions with Almas',
  'Personal interview prior to admission',
];

const VIMEO_HERO_SRC =
  'https://player.vimeo.com/video/1258150710?background=1&autoplay=1&muted=1&loop=1&autopause=0&controls=0&playsinline=1&dnt=1&quality=720p&api=1&player_id=hero&app_id=58479';

interface ChangemakerPageProps {
  onNavigate: (path: string) => void;
}

export function ChangemakerPage({ onNavigate }: ChangemakerPageProps) {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  const subscribeToVimeo = () => {
    const target = iframeRef.current?.contentWindow;
    if (!target) return;
    target.postMessage(
      JSON.stringify({ method: 'addEventListener', value: 'play' }),
      'https://player.vimeo.com'
    );
    target.postMessage(
      JSON.stringify({ method: 'addEventListener', value: 'timeupdate' }),
      'https://player.vimeo.com'
    );
  };

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.origin !== 'https://player.vimeo.com') return;
      let payload: { event?: string; data?: { seconds?: number } } | null = null;
      if (typeof event.data === 'string') {
        try {
          payload = JSON.parse(event.data);
        } catch {
          return;
        }
      } else if (event.data && typeof event.data === 'object') {
        payload = event.data;
      }
      if (!payload) return;
      if (payload.event === 'ready') {
        subscribeToVimeo();
      } else if (
        payload.event === 'play' ||
        (payload.event === 'timeupdate' && (payload.data?.seconds ?? 0) > 0.05)
      ) {
        setIsVideoPlaying(true);
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  const handleHomeClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    onNavigate('/');
  };

  return (
    <div className="page-shell">
      <main>
        {/* Hero with full-bleed Vimeo background video (poster stays visible until video plays) */}
        <section className="hero">
          <div className="hero-bg" aria-hidden="true">
            <img src={MEDIA.heroSpeaker} alt="" fetchPriority="high" className="hero-poster" />
            <div className="hero-video-wrap">
              <iframe
                ref={iframeRef}
                src={VIMEO_HERO_SRC}
                title="HERO VIDEO-1"
                onLoad={subscribeToVimeo}
                allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                className={`hero-video-frame ${isVideoPlaying ? 'is-playing' : ''}`}
                tabIndex={-1}
              />
            </div>
          </div>
          <div className="hero-scrim" aria-hidden="true" />

          <header className="site-header">
            <div className="wrap nav-inner">
              <a href="/" className="H navt navt-link" onClick={handleHomeClick}>
                The Changemaker Program
              </a>
              <nav className="nav-actions" aria-label="Primary">
                <span className="T hm">Cohort starts 15 January 2027</span>
                <a
                  className="btn btn-nav"
                  href={APPLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Apply to Join
                </a>
              </nav>
            </div>
          </header>

          <div className="wrap hero-content">
            <h1 className="H a2 hero-heading">
              Free your voice.
              <br />
              <span className="hero-accent">Create your impact.</span>
            </h1>
            <p className="T a3 hero-sub">
              Express who you really are. Take your voice out into the world.
            </p>
            <div className="a4 hero-ctas">
              <a className="btn" href={APPLY_URL} target="_blank" rel="noopener noreferrer">
                Apply to Join
              </a>
              <a className="btn o" href="#journey">
                See the journey
              </a>
            </div>
            <p className="T a4 hero-lead-meta">A 12-month program for accomplished leaders</p>
          </div>
        </section>

        {/* Smooth seamless marquee ticker with icons */}
        <div className="marquee" aria-label="Program focus areas">
          <div className="marquee-viewport" aria-hidden="true">
            <div className="tick">
              {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => {
                const Icon = MARQUEE_ICONS[item] ?? Sparkles;
                return (
                  <span key={`${item}-${idx}`} className="tick-item">
                    <span className="tick-icon">
                      <Icon size={20} strokeWidth={2} />
                    </span>
                    <span className="H tick-label">{item}</span>
                    <span className="tick-star">✦</span>
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        {/* The Idea */}
        <section id="idea" className="section-idea">
          <div className="sp">
            <div className="idea-media">
              <img src={MEDIA.ideaPodium} alt="Leader speaking at a podium" />
            </div>
            <div className="idea-body">
              <Reveal>
                <h2 className="H idea-heading">
                  More freedom within.
                  <br />
                  Larger impact outside.
                </h2>
              </Reveal>
              <Reveal>
                <p className="T idea-copy">
                  Most programs only teach you what sells. We do the soul work first: we heal and
                  free your voice, then take it out into the world.
                </p>
              </Reveal>
              <Reveal className="idea-steps">
                {IDEA_STEPS.map((step) => {
                  const Icon = IDEA_ICONS[step] ?? Sparkles;
                  return (
                    <span key={step} className="T idea-step">
                      <span className="idea-step-icon" aria-hidden="true">
                        <Icon size={18} strokeWidth={2.25} />
                      </span>
                      <span>{step}</span>
                    </span>
                  );
                })}
              </Reveal>
            </div>
          </div>
        </section>

        {/* 12-Month Journey */}
        <JourneySection />

        {/* Everything in the program */}
        <IncludedSection />

        {/* What you walk away with */}
        <section className="section-outcomes">
          <div className="wrap outcomes-inner">
            <Reveal className="outcomes-header">
              <h2 className="H outcomes-heading">What you walk away with</h2>
              <p className="T outcomes-sub">
                By the end of the 12 months, your voice is ready to be heard far beyond your
                business.
              </p>
            </Reveal>

            <div className="g3 outcomes-grid">
              {OUTCOMES.map((item) => {
                const Icon = OUTCOME_ICONS[item.number] ?? Sparkles;
                return (
                  <Reveal key={item.number} className="outcome-row">
                    <div className="outcome-top">
                      <span className="outcome-icon" aria-hidden="true">
                        <Icon size={20} strokeWidth={2} />
                      </span>
                      <span className="H outcome-num">{item.number}</span>
                    </div>
                    <div className="T outcome-title">{item.title}</div>
                    <div className="T outcome-desc">{item.description}</div>
                  </Reveal>
                );
              })}
            </div>

            <Reveal className="tl-banner">
              <h3 className="H tl-heading">Ready to become a thought leader in your space</h3>
              <div className="g3 tl-grid">
                {THOUGHT_LEADERSHIP_PILLARS.map((pillar) => (
                  <div key={pillar.title} className="tl-item">
                    <div className="T tl-title">{pillar.title}</div>
                    <div className="T tl-desc">{pillar.description}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* Quote banner */}
        <section className="section-quote">
          <Reveal className="wrap quote-inner">
            <div className="H quote-mark" aria-hidden="true">
              “
            </div>
            <blockquote className="H qt">
              To create impact, you need to free your voice. To free your voice, you need to heal
              your voice.
            </blockquote>
            <div className="T quote-author">Almas Virani</div>
          </Reveal>
        </section>

        {/* Your guide */}
        <section className="section-guide">
          <div className="sp sp-guide">
            <div className="guide-media">
              <img src={MEDIA.almasGuide} alt="Almas Virani reading in the mountains" />
            </div>
            <div className="guide-body">
              <Reveal>
                <h2 className="H guide-heading">Almas Virani</h2>
              </Reveal>
              <Reveal>
                <p className="T guide-role">Author. Speaker. Poet. Traveller.</p>
              </Reveal>
              <div className="cr">
                {GUIDE_CREDENTIALS.map((cred) => (
                  <Reveal key={cred.title} className="cr-row">
                    <div className="T cr-label">{cred.label}</div>
                    <div className="H cr-title">{cred.title}</div>
                    <div className="T cr-desc">{cred.description}</div>
                  </Reveal>
                ))}
              </div>
              <Reveal>
                <p className="T guide-footer">
                  She leads the cohort herself, joined by expert coaches for the one-to-one work.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Featured in */}
        <section className="section-press">
          <div className="wrap press-inner">
            <Reveal>
              <p className="T press-label">Featured in</p>
            </Reveal>
            <div className="press-logos">
              {PRESS_LOGOS.map((logo) => (
                <img
                  key={logo.alt}
                  className="fl"
                  src={logo.src}
                  alt={logo.alt}
                  style={{ width: logo.width }}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Experts */}
        <section className="section-experts">
          <div className="wrap experts-inner">
            <Reveal>
              <h2 className="H experts-heading">Meet the experts who take your journey further</h2>
            </Reveal>
            <div className="g4 experts-grid">
              {EXPERT_CARDS.map((card) => {
                const Icon = EXPERT_ICONS[card.number] ?? Sparkles;
                return (
                  <Reveal key={card.number} className="expert-col">
                    <div className="expert-top">
                      <span className="expert-icon" aria-hidden="true">
                        <Icon size={20} strokeWidth={2} />
                      </span>
                      <span className="T expert-num">{card.number}</span>
                    </div>
                    <div className="H expert-title">{card.title}</div>
                    <div className="T expert-desc">{card.description}</div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <TestimonialsSection />

        {/* FAQ */}
        <div id="faq">
          <FaqSection />
        </div>

        {/* Apply */}
        <section id="apply" className="section-apply">
          <div className="wrap g2 apply-inner">
            <div>
              <Reveal>
                <h2 className="H apply-heading">Join the January 2027 cohort.</h2>
              </Reveal>
              <Reveal>
                <p className="T apply-copy">
                  8 to 10 hand-picked people. Almas personally interviews every applicant, so we are
                  sure the program is right for you.
                </p>
              </Reveal>
              <Reveal>
                <a className="btn k" href={APPLY_URL} target="_blank" rel="noopener noreferrer">
                  Apply to Join
                </a>
              </Reveal>
            </div>

            <Reveal className="investment-card">
              <div className="investment-head">
                <div className="T investment-label">Your investment</div>
                <span className="T investment-chip">
                  <Calendar size={14} strokeWidth={2.25} aria-hidden="true" />
                  <span>Starts 15 Jan 2027</span>
                </span>
              </div>

              <div className="H price-row">
                <span className="rupee">₹</span>49,167
                <span className="T price-suffix">+ GST per month</span>
              </div>

              <div className="investment-ledger">
                <div className="investment-line">
                  <span className="T investment-key">Duration</span>
                  <span className="T investment-val">12 months</span>
                </div>
                <div className="investment-line">
                  <span className="T investment-key">Total</span>
                  <span className="T investment-val">₹5,90,000 + GST</span>
                </div>
              </div>

              <ul className="investment-features">
                {INVESTMENT_HIGHLIGHTS.map((item) => (
                  <li key={item} className="T">
                    <span className="investment-check" aria-hidden="true">
                      <Check size={13} strokeWidth={3} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="T price-discount">
                <Tag size={16} strokeWidth={2.25} aria-hidden="true" />
                <span>Pay in full and get a discount</span>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Personal invitation */}
        <InvitationSection />
      </main>

      <Footer variant="changemaker" onNavigate={onNavigate} />
    </div>
  );
}
