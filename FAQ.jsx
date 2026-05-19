/* global React */

const FAQS = [
  {
    q: "Comment se passe la réservation ?",
    a: <>
      <p>Vous nous écrivez sur WhatsApp avec votre destination, la date et le nombre de voyageurs. On répond en moins de 5 minutes avec les disponibilités, le tarif exact et les détails du programme.</p>
      <p>Aucun acompte n'est demandé pour confirmer.</p>
    </>,
  },
  {
    q: "Quels sont les tarifs ?",
    a: <p>Les tarifs varient selon la destination, la taille du groupe et la saison. On préfère vous donner le prix juste après vous avoir parlé — pas une grille générique. Comptez en moyenne entre 45 et 110 € par personne pour une journée.</p>,
  },
  {
    q: "Vous venez nous chercher au riad ?",
    a: <p>Oui — pick-up et retour à votre riad ou hôtel à Marrakech compris dans toutes nos excursions. On reste flexibles sur l'horaire si vous voulez profiter du lever de soleil.</p>,
  },
  {
    q: "Que comprend une journée type ?",
    a: <p>Transport climatisé, guide local francophone, eau, déjeuner traditionnel et toutes les activités annoncées (dromadaire, cascades, baignade selon la destination). Pourboires non inclus.</p>,
  },
  {
    q: "Les enfants sont-ils les bienvenus ?",
    a: <p>Bien sûr. Ourika est idéale dès 4 ans, Agafay et Essaouira à partir de 6 ans. Précisez l'âge des enfants au moment de la demande — on adapte le rythme.</p>,
  },
  {
    q: "Peut-on annuler ?",
    a: <p>Annulation gratuite jusqu'à 24h avant le départ. Au-delà, on garde 30% pour rémunérer le guide et le chauffeur déjà mobilisés. La météo extrême annule sans frais.</p>,
  },
];

function FAQ() {
  const [open, setOpen] = React.useState(0);

  return (
    <section className="section-faq" id="faq" data-screen-label="05 FAQ">
      <div className="faq__inner">
        <div className="section-head reveal" style={{ padding: 0, marginBottom: 8 }}>
          <div>
            <span className="eyebrow-rule">Questions fréquentes</span>
            <h2>On a déjà <em>répondu.</em></h2>
          </div>
          <p>Pas trouvé ? Posez la question directement sur WhatsApp.</p>
        </div>

        <div className="faq-list reveal" data-d="2">
          {FAQS.map((f, i) => (
            <div className={`faq-row ${open === i ? 'is-open' : ''}`} key={i}>
              <button
                type="button"
                className="faq-row__q"
                aria-expanded={open === i}
                onClick={() => setOpen(open === i ? -1 : i)}
              >
                <span>{f.q}</span>
                <IcChevDown size={20} />
              </button>
              <div className="faq-row__a">
                <div className="faq-row__a-inner">{f.a}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

window.FAQ = FAQ;
