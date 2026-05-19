/* global React */

function StickyWhatsApp({ onClick }) {
  return (
    <button className="sticky-wa" onClick={onClick} aria-label="Discuter sur WhatsApp">
      <span className="sticky-wa__pulse" />
      <IcWhatsApp size={22} />
      <span>Discuter</span>
    </button>
  );
}

window.StickyWhatsApp = StickyWhatsApp;
