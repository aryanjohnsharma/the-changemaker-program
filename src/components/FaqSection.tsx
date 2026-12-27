import { Plus } from 'lucide-react';
import { FAQ_LEFT, FAQ_RIGHT } from '../data/programData';
import { Reveal } from './Reveal';

export function FaqSection() {
  return (
    <section className="section-faq">
      <div className="wrap faq-inner">
        <Reveal>
          <h2 className="H faq-heading">Good to know</h2>
        </Reveal>
        <div className="g2 faq-grid">
          <div>
            {FAQ_LEFT.map((item) => (
              <details key={item.question} className="q">
                <summary>
                  <span>{item.question}</span>
                  <span className="faq-icon" aria-hidden="true">
                    <Plus size={18} strokeWidth={2.6} />
                  </span>
                </summary>
                <div className="faq-answer">{item.answer}</div>
              </details>
            ))}
          </div>
          <div>
            {FAQ_RIGHT.map((item) => (
              <details key={item.question} className="q">
                <summary>
                  <span>{item.question}</span>
                  <span className="faq-icon" aria-hidden="true">
                    <Plus size={18} strokeWidth={2.6} />
                  </span>
                </summary>
                <div className="faq-answer">{item.answer}</div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
