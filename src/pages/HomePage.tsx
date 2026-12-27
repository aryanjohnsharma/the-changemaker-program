import type { MouseEvent } from 'react';
import { ArrowRight, ArrowUpRight, BookOpen, Globe, Headphones } from 'lucide-react';
import { MEDIA, PRESS_LOGOS } from '../data/programData';
import { Reveal } from '../components/Reveal';
import { Footer } from '../components/Footer';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

const HOME_WORK = [
  {
    number: '01',
    icon: BookOpen,
    label: 'Book',
    title: 'Changemakers',
    description: 'Her published book on voices and leaders creating meaningful impact.',
  },
  {
    number: '02',
    icon: Headphones,
    label: 'Podcast',
    title: 'Beyond Cliche',
    description: 'Conversations that step past surface-level talk into honest stories.',
  },
  {
    number: '03',
    icon: Globe,
    label: 'Global stage',
    title: 'United Nations',
    description:
      'Represented India and spoke at the UN, alongside keynotes and media appearances across the outlets above.',
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const handleInternalClick = (path: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="page-shell">
      <header className="home-header">
        <div className="wrap home-nav">
          <a href="/" className="H home-brand" onClick={handleInternalClick('/')}>
            Almas Virani
          </a>
          <nav className="home-nav-links" aria-label="Primary">
            <a href="#work" className="T home-nav-link">
              Work
            </a>
            <a href="#about" className="T home-nav-link">
              About
            </a>
            <a href="#contact" className="T home-nav-link">
              Contact
            </a>
            <a
              href="/changemaker"
              className="btn home-nav-cta"
              onClick={handleInternalClick('/changemaker')}
            >
              Changemaker Program
              <ArrowRight size={16} strokeWidth={2.25} aria-hidden="true" />
            </a>
          </nav>
        </div>
      </header>

      <main>
        {/* Home Hero */}
        <section className="home-hero">
          <div className="wrap home-hero-grid">
            <div className="home-hero-copy">
              <h1 className="H a2 home-hero-heading">Almas Virani</h1>
              <p className="T a3 home-hero-roles">Author, speaker, poet, and traveller</p>
              <p className="T a3 home-hero-lead">
                Founder of Champion Speaker Co., working with accomplished leaders to heal and
                free their voice before bringing it to stages, books, and podcasts.
              </p>
              <div className="a4 home-hero-ctas">
                <a
                  href="/changemaker"
                  className="btn"
                  onClick={handleInternalClick('/changemaker')}
                >
                  The Changemaker Program
                  <ArrowUpRight size={17} strokeWidth={2.5} aria-hidden="true" />
                </a>
                <a href="#about" className="btn o home-btn-outline">
                  About Almas
                </a>
              </div>
            </div>

            <div className="a3 home-hero-media">
              <div className="home-portrait-frame">
                <img src={MEDIA.almasInvitation} alt="Almas Virani" fetchPriority="high" />
              </div>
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

        {/* Work & Recognition */}
        <section id="work" className="home-work">
          <div className="wrap home-work-inner">
            <Reveal className="section-head">
              <h2 className="H outcomes-heading">Work and recognition</h2>
              <p className="T outcomes-sub">
                Writing, conversations, and stages built around honest human expression.
              </p>
            </Reveal>

            <div className="g3 home-work-grid">
              {HOME_WORK.map((item) => {
                const Icon = item.icon;
                return (
                  <Reveal key={item.number} className="outcome-row">
                    <div className="outcome-top">
                      <span className="outcome-icon" aria-hidden="true">
                        <Icon size={20} strokeWidth={2} />
                      </span>
                      <span className="H outcome-num">{item.number}</span>
                    </div>
                    <div className="T cr-label home-work-label">{item.label}</div>
                    <div className="H home-work-title">{item.title}</div>
                    <div className="T outcome-desc">{item.description}</div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* Featured Program Band */}
        <section className="home-program">
          <div className="wrap home-program-grid">
            <div>
              <Reveal>
                <p className="T home-program-meta">Flagship 12-month cohort</p>
              </Reveal>
              <Reveal>
                <h2 className="H home-program-heading">The Changemaker Program</h2>
              </Reveal>
              <Reveal>
                <p className="T home-program-copy">
                  A live cohort for 8 to 10 hand-picked leaders. Start with inner work, build your
                  signature 45-minute talk, prepare your book and podcast, and map the stages
                  ahead.
                </p>
              </Reveal>
              <Reveal>
                <a
                  href="/changemaker"
                  className="btn k"
                  onClick={handleInternalClick('/changemaker')}
                >
                  Explore the program
                  <ArrowUpRight size={17} strokeWidth={2.5} aria-hidden="true" />
                </a>
              </Reveal>
            </div>

            <Reveal className="home-program-facts">
              <div className="home-fact">
                <div className="H home-fact-num">12</div>
                <div className="T home-fact-label">months of guided coaching</div>
              </div>
              <div className="home-fact">
                <div className="H home-fact-num">52</div>
                <div className="T home-fact-label">live weekly sessions</div>
              </div>
              <div className="home-fact">
                <div className="H home-fact-num">15 Jan</div>
                <div className="T home-fact-label">2027 cohort begins</div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* About */}
        <section id="about" className="home-about">
          <div className="wrap invitation-layout">
            <Reveal className="invitation-aside">
              <div className="invitation-portrait-frame">
                <img src={MEDIA.almasGuide} alt="Almas Virani reading in the mountains" />
              </div>
            </Reveal>

            <div className="invitation-letter">
              <Reveal>
                <h2 className="H invitation-heading">About Almas</h2>
              </Reveal>
              <Reveal className="invitation-prose">
                <p className="T invitation-lead">
                  Every person carries an inherent voice that can shape the world around them. I
                  struggled to find my own, and helping others find theirs brings me real joy.
                </p>
                <p className="T invitation-para">
                  Through Champion Speaker Co., Almas works with accomplished leaders, business
                  owners, and public figures looking for more than speaking tactics. Self-exploration
                  and inner healing sit at the center of every program she leads.
                </p>
                <p className="T invitation-para">
                  She leads cohorts directly alongside specialist coaches across relationships,
                  leadership communication, storytelling, publishing, and podcasting.
                </p>
              </Reveal>

              <Reveal>
                <figure className="invitation-quote-card">
                  <span className="H invitation-quote-mark" aria-hidden="true">
                    “
                  </span>
                  <blockquote className="H invitation-quote">
                    To create impact, you need to free your voice. To free your voice, you need to
                    heal your voice.
                  </blockquote>
                  <figcaption className="T invitation-quote-cite">
                    <span className="cite-rule" aria-hidden="true" />
                    <span>Almas Virani</span>
                  </figcaption>
                </figure>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <div id="contact">
        <Footer variant="home" onNavigate={onNavigate} />
      </div>
    </div>
  );
}
