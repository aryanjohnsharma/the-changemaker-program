import { useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy, Mail, Phone } from 'lucide-react';
import { APPLY_URL, CONTACT, MEDIA } from '../data/programData';

export function Footer() {
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);

  const handleCopy = async (field: 'phone' | 'email', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 2000);
    } catch {
      // Clipboard API may be unavailable on non-HTTPS previews; link button still works
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="wrap footer-main">
        <div className="footer-brand-col">
          <div className="footer-brand">
            <img
              src={MEDIA.championSpeakerLogo}
              alt="Champion Speaker Co."
              width={52}
              height={52}
              className="footer-logo"
            />
            <div>
              <div className="H footer-title">The Changemaker Program</div>
              <div className="T footer-org">Champion Speaker Co.</div>
            </div>
          </div>
          <p className="T footer-tagline">
            A 12-month live cohort helping accomplished leaders free their voice and bring it to
            stages, books, and podcasts.
          </p>
          <a className="btn footer-cta" href={APPLY_URL} target="_blank" rel="noopener noreferrer">
            Apply to Join
            <ArrowUpRight size={17} strokeWidth={2.5} aria-hidden="true" />
          </a>
        </div>

        <nav className="footer-nav-col" aria-label="Footer">
          <div className="T footer-col-title">Explore</div>
          <ul className="footer-links">
            <li>
              <a href="#idea">The idea</a>
            </li>
            <li>
              <a href="#journey">12-month journey</a>
            </li>
            <li>
              <a href="#inside">What’s included</a>
            </li>
            <li>
              <a href="#faq">Questions</a>
            </li>
            <li>
              <a href="#apply">Investment</a>
            </li>
          </ul>
        </nav>

        <div className="footer-contact-col">
          <div className="T footer-col-title">Speak with us directly</div>
          <div className="footer-contact-grid">
            <div className="contact-action">
              <a
                className="contact-btn"
                href={`tel:${CONTACT.phone.replace(/\s+/g, '')}`}
              >
                <span className="contact-icon" aria-hidden="true">
                  <Phone size={18} strokeWidth={2.25} />
                </span>
                <span className="contact-text">
                  <span className="T contact-label">Call or WhatsApp</span>
                  <span className="T contact-value">{CONTACT.phone}</span>
                </span>
              </a>
              <button
                type="button"
                className="contact-copy"
                onClick={() => handleCopy('phone', CONTACT.phone)}
                aria-label="Copy phone number"
                title="Copy phone number"
              >
                {copiedField === 'phone' ? (
                  <Check size={16} strokeWidth={2.5} />
                ) : (
                  <Copy size={16} strokeWidth={2} />
                )}
              </button>
            </div>

            <div className="contact-action">
              <a className="contact-btn" href={`mailto:${CONTACT.email}`}>
                <span className="contact-icon" aria-hidden="true">
                  <Mail size={18} strokeWidth={2.25} />
                </span>
                <span className="contact-text">
                  <span className="T contact-label">Email us</span>
                  <span className="T contact-value">{CONTACT.email}</span>
                </span>
              </a>
              <button
                type="button"
                className="contact-copy"
                onClick={() => handleCopy('email', CONTACT.email)}
                aria-label="Copy email address"
                title="Copy email address"
              >
                {copiedField === 'email' ? (
                  <Check size={16} strokeWidth={2.5} />
                ) : (
                  <Copy size={16} strokeWidth={2} />
                )}
              </button>
            </div>
          </div>
          <p className="T footer-cohort-note">Next cohort begins 15 January 2027</p>
        </div>
      </div>

      <div className="wrap footer-bottom">
        <span className="T footer-meta">
          © 2027 Champion Speaker Co. · The Changemaker Program
        </span>
        <button type="button" className="T back-to-top" onClick={scrollToTop}>
          Back to top
          <ArrowUp size={15} strokeWidth={2.25} aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
