/* global React */

const DESTINATIONS_OPTIONS = [
  { v: 'agafay',    label: "Désert d'Agafay" },
  { v: 'ourika',    label: "Vallée de l'Ourika" },
  { v: 'essaouira', label: "Essaouira" },
  { v: 'mix',       label: "Je ne sais pas encore" },
];

const TIME_OPTIONS = [
  { v: 'morning',   label: "Matin · 08h00" },
  { v: 'midday',    label: "Midi · 11h00" },
  { v: 'afternoon', label: "Après-midi · 14h00" },
  { v: 'sunset',    label: "Coucher de soleil · 16h30" },
];

function BookingCard({ openWA }) {
  const today = new Date();
  const tomorrow = new Date(today.getTime() + 86400000);
  const isoDate = tomorrow.toISOString().slice(0, 10);

  const [dest, setDest] = React.useState('agafay');
  const [date, setDate] = React.useState(isoDate);
  const [time, setTime] = React.useState('sunset');
  const [adults, setAdults]   = React.useState(2);
  const [kids,   setKids]     = React.useState(0);

  const destLabel = DESTINATIONS_OPTIONS.find(d => d.v === dest)?.label || 'Agafay';
  const timeLabel = TIME_OPTIONS.find(t => t.v === time)?.label || '';

  const onSubmit = (e) => {
    e.preventDefault();
    openWA({
      destination: destLabel,
      date,
      time: timeLabel,
      adults,
      kids,
    });
  };

  return (
    <div className="booking-wrap" id="reserver">
      <form className="booking reveal is-in" onSubmit={onSubmit}>
        <div className="booking__head">
          <h3>Demandez vos disponibilités</h3>
          <div className="booking__head-rule" />
          <span className="booking__head-tag">Réponse · 5 min</span>
        </div>

        <div className="booking__row">
          <div className="field field--select">
            <label className="field__lbl" htmlFor="bk-dest">
              <IcMapPin size={13} /> Destination
            </label>
            <select id="bk-dest" value={dest} onChange={(e) => setDest(e.target.value)}>
              {DESTINATIONS_OPTIONS.map(o => <option key={o.v} value={o.v}>{o.label}</option>)}
            </select>
          </div>

          <div className="field">
            <label className="field__lbl" htmlFor="bk-date">
              <IcCalendar size={13} /> Date
            </label>
            <input id="bk-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>

          <div className="field">
            <label className="field__lbl">
              <IcUsers size={13} /> Voyageurs
            </label>
            <Stepper
              adults={adults} setAdults={setAdults}
              kids={kids} setKids={setKids}
            />
          </div>

          <button type="submit" className="btn btn--primary btn--lg">
            <IcWhatsApp size={18} />
            Demander
          </button>
        </div>

        <div className="booking__note">
          <IcCheck size={15} />
          Aucun paiement en ligne — on vous répond avec les disponibilités et le tarif exact.
        </div>
      </form>
    </div>
  );
}

function Stepper({ adults, setAdults, kids, setKids }) {
  return (
    <div className="stepper">
      <button type="button" className="stepper__btn" aria-label="Moins d'adultes"
        disabled={adults <= 1}
        onClick={() => setAdults(Math.max(1, adults - 1))}>−</button>
      <span className="stepper__val">{adults} <small>adultes</small></span>
      <button type="button" className="stepper__btn" aria-label="Plus d'adultes"
        onClick={() => setAdults(Math.min(12, adults + 1))}>+</button>
      <span style={{ width: 1, height: 18, background: 'var(--border)' }} />
      <button type="button" className="stepper__btn" aria-label="Moins d'enfants"
        disabled={kids <= 0}
        onClick={() => setKids(Math.max(0, kids - 1))}>−</button>
      <span className="stepper__val">{kids} <small>enfants</small></span>
      <button type="button" className="stepper__btn" aria-label="Plus d'enfants"
        onClick={() => setKids(Math.min(8, kids + 1))}>+</button>
    </div>
  );
}

window.BookingCard = BookingCard;
