/* global React */

const FINAL_CTA_IMAGE = 'https://upload.wikimedia.org/wikipedia/commons/3/3b/Ramparts_of_Essaouira.JPG';

function FinalCTA({ openWA }) {
  return (
    <section className="section-final" id="contact" data-screen-label="06 Final CTA">
      <div className="final-wrap">
        <div className="final reveal">
          <div className="final__copy">
            <span className="eyebrow-rule">Un message, une journée</span>
            <h2>Dites-nous la date,<br />on s'occupe <em>du reste.</em></h2>
            <p>Notre équipe répond en moins de 5 minutes, 7 jours sur 7, en français comme en anglais. Aucun paiement avant d'avoir parlé.</p>

            <div className="final__actions">
              <button className="btn btn--primary btn--lg" onClick={() => openWA()} style={{ background: 'var(--ct-whatsapp)', boxShadow: '0 14px 32px rgba(37,211,102,0.42)' }}>
                <IcWhatsApp size={18} />
                Ouvrir WhatsApp
              </button>
              <span className="final__small">
                <IcClock size={14} />
                Réponse moyenne · 3 min
              </span>
            </div>
          </div>

          <div className="final__visual">
            <div className="final__arch-frame" />
            <div className="final__arch" style={{ backgroundImage: `url(${FINAL_CTA_IMAGE})` }} />
          </div>
        </div>
      </div>
    </section>
  );
}

window.FinalCTA = FinalCTA;
