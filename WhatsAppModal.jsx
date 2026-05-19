/* global React */

function buildPrefill(prefill) {
  const lines = ["Bonjour clicktravel,"];
  const dest = prefill?.destination;
  if (dest) lines.push(`Je voudrais réserver une excursion vers ${dest}.`);
  else      lines.push("Je voudrais réserver une excursion.");

  const meta = [];
  if (prefill?.date)   meta.push(`Date : ${formatDateFR(prefill.date)}`);
  if (prefill?.time)   meta.push(`Horaire : ${prefill.time}`);
  if (prefill?.adults) meta.push(`Voyageurs : ${prefill.adults} adultes${prefill?.kids ? `, ${prefill.kids} enfants` : ''}`);
  if (meta.length) {
    lines.push("");
    lines.push(...meta);
  }

  lines.push("");
  lines.push("Quelles sont les disponibilités et le tarif ?");
  lines.push("Merci !");
  return lines.join("\n");
}

function formatDateFR(iso) {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
  } catch { return iso; }
}

function WhatsAppModal({ open, onClose, prefill }) {
  const [message, setMessage] = React.useState(() => buildPrefill(prefill));
  const dialogRef = React.useRef(null);

  React.useEffect(() => {
    setMessage(buildPrefill(prefill));
  }, [prefill, open]);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const onSend = () => {
    const url = `https://wa.me/212612345678?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    onClose();
  };

  const now = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  const destFirstLine = prefill?.destination ? `vers ${prefill.destination}` : '';

  return (
    <div className={`wa-modal ${open ? 'is-open' : ''}`}
         onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}
         aria-hidden={!open}>
      <div className="wa-modal__dialog" role="dialog" aria-modal="true" aria-label="Aperçu WhatsApp" ref={dialogRef}>
        <div className="wa-modal__head">
          <div className="wa-modal__avatar">
            <img src="assets/logo-clicktravel.png" alt="" />
          </div>
          <div>
            <div className="wa-modal__head-title">click<em>travel</em></div>
            <div className="wa-modal__head-sub">en ligne · répond en 5 min</div>
          </div>
          <button className="wa-modal__head-close" aria-label="Fermer" onClick={onClose}>
            <IcX size={16} />
          </button>
        </div>

        <div className="wa-modal__body">
          <div className="wa-modal__bubble">
            Salam ! Ici clicktravel. Dites-nous votre date {destFirstLine && <>et l'excursion souhaitée — <em>{prefill.destination}</em> par exemple</>} — on revient avec les disponibilités.
            <span className="wa-modal__bubble-time">{now}</span>
          </div>
          {open && (
            <div className="wa-modal__bubble wa-modal__bubble--me" style={{ whiteSpace: 'pre-line' }}>
              {message}
              <span className="wa-modal__bubble-time">{now}</span>
            </div>
          )}
        </div>

        <div className="wa-modal__compose">
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={2}
            aria-label="Votre message"
          />
          <button className="wa-modal__send" onClick={onSend} aria-label="Envoyer sur WhatsApp">
            <IcSend size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

window.WhatsAppModal = WhatsAppModal;
