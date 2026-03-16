import React, { useState } from 'react';
import ReactDOM from 'react-dom';
import reactToWebComponent from 'react-to-webcomponent';
// import {useLocation, useNavigate} from "react-router-dom";
import { useHistory } from 'react-router-dom';

const FAQWidget = () => {
  const [activeCategory, setActiveCategory] = useState('Toutes');
  const [search, setSearch] = useState('');
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const PRIMARY = '#023D79';
  const SECONDARY = '#00BD61';
  const history = useHistory();

  const faqs = [
    { cat: 'General', q: 'What is the traduction certificate?', a: "A traduction certificate is réalisée by a traducteur assermenté and accompagnée d'une signature et d'un cachet. Elle certifies the accuracy and exhaustivity of the traduction and is recognized by all the authorities, tribunals and administrations." },
    { cat: 'General', q: 'Combinations of temps before a traduction?', a: "Default: 10 days. Traduction urgente (3 days) : +50% de supplément. Traduction urgente (24 hours) : +100% de supplément. The exact duration depends on the type and volume of the document." },
    { cat: 'General', q: 'Ma traduction sera-t-elle reconnue par les autorités?', a: 'Oui. All of the traductions are realized by a certified teacher and are reconnoitered by all the administrations, universities, tribunals and organisms officiel – without certification supplement.' },
    { cat: 'General', q: 'Quels documents puis-je télécharger ?', a: 'You can download the scans or photos from your documents in PDF, JPG, PNG or TIFF format. You can assure us that all the texts are easily accessible.' },
    { cat: 'General', q: 'Do you know the origins?', a: "You don't have to worry about our origins. Téléchargez simply a scan or a photo lisible de votre document. Your original restent en securité chez vous." },
    { cat: 'Délai', q: 'Comment recevrai-je ma traduction?', a: "You will receive a preliminary numerical version in PDF by e-mail. The original has a cachet and a signature that is ensuite and is recommended by courier. Frais d'expédition: Morocco 100 DH, Europe 20 €." },
    { cat: 'Délai', q: 'Puis-je commander le week-end?', a: 'Oui, vous pouvez commander 24h/24. Les commandes passées le week-end seront traitées le jour ouvré suivant.' },
    { cat: 'Tariff', q: 'Comment the price is calculated?', a: 'The additional document cost 20 € (200 dirhams) per document. Certain documents comme les bulletins scolaires cost 50 € (500 Dirhams). Other documents cost €40 (400 Dirhams) per page. The supplements express are calculated separately.' },
    { cat: 'Tariff', q: "Proposez-vous d'autres types de traduction?", a: "Pour d'autres types de traduction, veuillez nous contacter pour obtenir un devis personnalisé." },
    { cat: 'Command', q: "What happens if you're satisfied?", a: 'Your satisfaction is not a priority. If you find the errors, you will correct the translation gratuitement in 14 days.' },
    { cat: 'Command', q: 'What modes of payment are accepted?', a: 'Espèces, virement bancaire, PayPal et Visa. For the companies, the payment on fact is even possible.' },
    { cat: 'Command', q: 'Les traductions doivent-elles être certifiées en plus ?', a: 'Non. Les traductions que nous réalisons ne écessitent pas de certification supplémentaire. Elles sont acceptées par toutes les authorités.' },
    { cat: 'Security', q: 'Mon document is in security?', a: 'Absolute. All documents are transmitted via SSL encryption and stored on secure servers. Automatic suppression after 30 days. Conforms to RGPD.' },
  ];

  const categories = ['Toutes', 'General', 'Délai', 'Tariff', 'Command', 'Security'];

  const countForCat = (cat: string) =>
    cat === 'Toutes' ? faqs.length : faqs.filter(f => f.cat === cat).length;

  const filteredFaqs = faqs.filter(f => {
    const matchCat = activeCategory === 'Toutes' || f.cat === activeCategory;
    const matchSearch = f.q.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div style={{ fontFamily: 'DM Sans, sans-serif' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&display=swap');
        @import url('https://fonts.cdnfonts.com/css/aileron');

        .faq-section {
          display: flex;
          gap: 32px;
          padding: 48px 60px;
          background: #ffffff;
          max-width: 1200px;
          margin: 0 auto;
          align-items: flex-start;
        }

        /* ── LEFT SIDEBAR ── */
        .faq-sidebar {
          width: 300px;
          flex-shrink: 0;
          position: sticky;
          top: 24px;
          align-self: flex-start;
        }

        .search-wrap {
          position: relative;
          margin-bottom: 24px;
        }
        .search-icon {
          position: absolute;
          left: 13px;
          top: 50%;
          transform: translateY(-50%);
          color: #aaa;
          font-size: 15px;
          pointer-events: none;
        }
        .search-input {
          width: 100%;
          box-sizing: border-box;
          padding: 11px 14px 11px 38px;
          border: 1.5px solid #e0e0e0;
          border-radius: 8px;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          color: #333;
          outline: none;
          transition: border-color 0.2s;
          background: #fff;
        }
        .search-input:focus { border-color: #023D79; }
        .search-input::placeholder { color: #aaa; }

        .cat-label {
          font-family: 'DM Sans', sans-serif;
          font-size: 11px;
          font-weight: 700;
          color: #023D79;
          text-transform: uppercase;
          letter-spacing: 1.8px;
          margin-bottom: 10px;
        }

        .cat-btn {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          box-sizing: border-box;
          padding: 10px 16px;
          margin-bottom: 4px;
          border-radius: 8px;
          background: transparent;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          color: #444;
          transition: all 0.2s;
          text-align: left;
        }
        .cat-btn:hover { background: #f0f5fa; border-color: #c5d4e8; }
        .cat-btn.active {
          background: #023D79;
          border-color: #023D79;
          color: #fff;
          font-weight: 600;
          box-shadow: 0 4px 14px rgba(2,61,121,0.22);
        }
        .cat-count {
          font-size: 13px;
          opacity: 0.7;
        }
        .cat-btn.active .cat-count { opacity: 0.85; }

        /* ── CONTACT CARD ── */
        .contact-card {
          margin-top: 24px;
          border: 1.5px solid #d4e8d8;
          border-radius: 12px;
          padding: 20px;
          background: #f5fdf7;
        }
        .contact-icon {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: #e0f5eb;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 10px;
          color: #00BD61;
          font-size: 16px;
        }
        .contact-title {
          font-family: 'Aileron', 'DM Sans', sans-serif;
          font-weight: 700;
          font-size: 15px;
          color: #023D79;
          margin-bottom: 6px;
        }
        .contact-desc {
          font-family: 'DM Sans', sans-serif;
          font-size: 13px;
          color: #666;
          line-height: 1.55;
          margin-bottom: 14px;
        }
        .email-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 9px 18px;
          background: #023D79;
          color: #fff;
          border: none;
          border-radius: 7px;
          font-family: 'DM Sans', sans-serif;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s;
        }
        .email-btn:hover { background: #012e5c; }

        /* ── MAIN FAQ AREA ── */
        .faq-main {
          flex: 1;
          min-width: 0;
        }

        .faq-list {
          border-top: 2px solid #f0f0f0;
        }

        .faq-row {
          border-bottom: 1.5px solid #f0f0f0;
          overflow: hidden;
        }

        .faq-trigger {
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 22px 4px;
          background: none;
          border: none;
          cursor: pointer;
          text-align: left;
          gap: 16px;
        }
        .faq-trigger:hover .faq-q { color: #023D79; }

        .faq-q {
          font-family: 'DM Sans', sans-serif;
          font-size: 16px;
          font-weight: 500;
          color: #1a1a2e;
          line-height: 1.45;
          transition: color 0.2s;
        }
        .faq-q.open { color: #023D79; font-weight: 600; }

        .faq-chevron {
          flex-shrink: 0;
          width: 28px;
          height: 28px;
          border-radius: 50%;
          border: 1.5px solid #dde4ee;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s;
          color: #888;
          font-size: 11px;
        }
        .faq-chevron.open {
          background: #023D79;
          border-color: #023D79;
          color: #fff;
          transform: rotate(180deg);
        }

        .faq-answer {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.38s cubic-bezier(0.4, 0, 0.2, 1), padding 0.3s;
          font-family: 'DM Sans', sans-serif;
          font-size: 15px;
          font-weight: 400;
          color: #6b7280;
          line-height: 1.7;
          padding: 0 4px;
        }
        .faq-answer.open {
          max-height: 300px;
          padding-bottom: 22px;
        }

        .no-results {
          padding: 60px 0;
          text-align: center;
          color: #aaa;
          font-family: 'DM Sans', sans-serif;
          font-size: 15px;
        }

        /* ── CTA BANNER ── */
        .cta-banner {
          margin-top: 16px;
          background: #f7f9fc;
          border: 1.5px solid #e8edf2;
          border-radius: 14px;
          padding: 36px 40px;
          text-align: center;
        }
        .cta-title {
          font-family: 'Aileron', 'DM Sans', sans-serif;
          font-weight: 700;
          font-size: 20px;
          color: #023D79;
          margin-bottom: 6px;
        }
        .cta-sub {
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          color: #888;
          margin-bottom: 20px;
        }
        .cta-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 28px;
          background: #00BD61;
          color: #fff;
          border: none;
          border-radius: 8px;
          font-family: 'DM Sans', sans-serif;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s, transform 0.15s;
        }
        .cta-btn:hover { background: #009f52; transform: translateY(-1px); }

        @media (max-width: 820px) {
          .faq-section { flex-direction: column; padding: 28px 20px; }
          .faq-sidebar { width: 100%; position: static; }
        }
      `}</style>

      <div className="faq-section">

        {/* ── SIDEBAR ── */}
        <div className="faq-sidebar">
          <div className="search-wrap">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Research a question..."
              className="search-input"
              value={search}
              onChange={e => { setSearch(e.target.value); setOpenIndex(null); }}
            />
          </div>

          <div className="cat-label">Categories</div>

          {categories.map(cat => (
            <button
              key={cat}
              className={`cat-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => { setActiveCategory(cat); setOpenIndex(null); }}
            >
              <span>{cat === 'Toutes' ? `Toutes` : cat}</span>
              <span className="cat-count">( {countForCat(cat)} ) </span>
            </button>
          ))}

          {/* Contact card */}
          <div className="contact-card">
            <div className="contact-icon">?</div>
            <div className="contact-title">Question not found?</div>
            <div className="contact-desc">
              Contactez-nous directement — nous sommes là pour vous aider.
            </div>
            <a
              className="email-btn"
              href="mailto:info@traduction24.fr"
              onClick={(e) => {
                // Prevent the Shadow DOM from swallowing the click
                e.preventDefault();
                window.location.href = "mailto:info@traduction24.fr";
              }}
              style={{ cursor: 'pointer' }}
            >
              ✉ Write an email
            </a>
          </div>
        </div>

        {/* ── MAIN CONTENT ── */}
        <div className="faq-main">
          <div className="faq-list">
            {filteredFaqs.length === 0 ? (
              <div className="no-results">No matching questions found.</div>
            ) : (
              filteredFaqs.map((faq, i) => {
                const isOpen = openIndex === i;
                return (
                  <div key={i} className="faq-row">
                    <button
                      className="faq-trigger"
                      onClick={() => setOpenIndex(isOpen ? null : i)}
                    >
                      <span className={`faq-q ${isOpen ? 'open' : ''}`}>{faq.q}</span>
                      <span className={`faq-chevron ${isOpen ? 'open' : ''}`}>▼</span>
                    </button>
                    <div className={`faq-answer ${isOpen ? 'open' : ''}`}>
                      {faq.a}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* CTA Banner */}
          <div className="cta-banner">
            <div className="cta-title">Convincing?</div>
            <div className="cta-sub">Pass your main command.</div>
            <a
              className="cta-btn"
              href="https://elmanbi.wixsite.com/mohamefd/commander"
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => {
                // If it's a normal click (not ctrl/cmd), handle it manually
                if (!e.ctrlKey && !e.metaKey) {
                  e.preventDefault();
                  window.open('https://elmanbi.wixsite.com/mohamefd/commander', '_blank');
                }
              }}
              style={{ cursor: 'pointer', display: 'inline-block' }}
            >
              Commander →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

// Register as Web Component
const CustomElement = reactToWebComponent(FAQWidget, React, ReactDOM as any);
customElements.define('custom-faq-system', CustomElement);

export default CustomElement;