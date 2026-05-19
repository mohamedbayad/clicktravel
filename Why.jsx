/* global React */

const WHY_ITEMS = [
  {
    n: '01',
    Icon: IcShield,
    title: "Guides locaux",
    text: "Des guides francophones nés dans la région — pas des intermédiaires lus depuis une fiche.",
  },
  {
    n: '02',
    Icon: IcUsers,
    title: "Petits groupes",
    text: "Maximum 8 à 10 voyageurs. Vous n'attendez personne, personne ne vous attend.",
  },
  {
    n: '03',
    Icon: IcSparkles,
    title: "Détails soignés",
    text: "Pause photo aux bons endroits, déjeuner chez l'habitant, dromadaire à l'heure dorée.",
  },
  {
    n: '04',
    Icon: IcWhatsApp,
    title: "Tout par WhatsApp",
    text: "Pas de plateforme, pas de paiement en ligne. Un message, on confirme, on vient vous chercher.",
  },
];

function Why() {
  return (
    <section className="section-why" id="pourquoi" data-screen-label="04 Pourquoi nous">
      <div className="section-head reveal">
        <div>
          <span className="eyebrow-rule">Pourquoi nous</span>
          <h2>Le Maroc <em>de l'intérieur,</em><br/>jamais pressé.</h2>
        </div>
        <p>
          On organise depuis Marrakech pour les voyageurs qui veulent goûter — pas cocher.
        </p>
      </div>

      <div className="why__grid">
        {WHY_ITEMS.map((it, i) => (
          <div className="why__card reveal" key={it.n} data-d={i + 1}>
            <span className="why__num">— {it.n}</span>
            <div className="why__icon"><it.Icon size={22} /></div>
            <h3>{it.title}</h3>
            <p>{it.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

window.Why = Why;
