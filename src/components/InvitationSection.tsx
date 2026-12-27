import { ArrowUpRight } from 'lucide-react';
import { APPLY_URL, INVITATION_PARAGRAPHS, MEDIA } from '../data/programData';
import { Reveal } from './Reveal';

export function InvitationSection() {
  return (
    <section className="section-invitation">
      <div className="wrap invitation-layout">
        <Reveal className="invitation-aside">
          <figure className="invitation-portrait-card">
            <div className="invitation-portrait-frame">
              <img src={MEDIA.almasInvitation} alt="Almas Virani" />
            </div>
            <figcaption className="invitation-caption">
              <span className="H invitation-caption-name">Almas Virani</span>
              <span className="T invitation-caption-role">Founder, Champion Speaker Co.</span>
            </figcaption>
          </figure>
        </Reveal>

        <div className="invitation-letter">
          <Reveal>
            <h2 className="H invitation-heading">A personal invitation from Almas</h2>
          </Reveal>

          <Reveal className="invitation-prose">
            <p className="T invitation-lead">
              I believe every person has an inherent voice, and that voice can impact the world. I
              struggled to find my own, and it gives me immense joy to help others find theirs. If
              this is your time, I would love to have you with us on 15 January.
            </p>
            {INVITATION_PARAGRAPHS.map((paragraph, idx) => (
              <p key={idx} className="T invitation-para">
                {paragraph}
              </p>
            ))}
          </Reveal>

          <Reveal>
            <figure className="invitation-quote-card">
              <span className="H invitation-quote-mark" aria-hidden="true">
                “
              </span>
              <blockquote className="H invitation-quote">
                My purpose is to help people create an impact and live a more fulfilled life.
              </blockquote>
              <figcaption className="T invitation-quote-cite">
                <span className="cite-rule" aria-hidden="true" />
                <span>Almas Virani</span>
              </figcaption>
            </figure>
          </Reveal>

          <Reveal className="invitation-actions">
            <a className="btn k invitation-cta-btn" href={APPLY_URL} target="_blank" rel="noopener noreferrer">
              Apply to Join
              <ArrowUpRight size={17} strokeWidth={2.5} aria-hidden="true" />
            </a>
            <span className="T invitation-date-note">Cohort begins 15 January 2027</span>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
