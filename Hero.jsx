/* global React */

const HEADLINES = [
  { line: <>Explorez le Maroc <em>autrement.</em></>, lede: "Excursions boutique depuis Marrakech vers le désert d'Agafay, la vallée de l'Ourika et les remparts d'Essaouira." },
  { line: <>Trois journées. <em>Un seul Maroc.</em></>, lede: "Désert, montagne ou océan — choisissez votre escale et réservez en 5 minutes sur WhatsApp." },
  { line: <>Le Maroc, <em>à votre rythme.</em></>, lede: "Petites équipes, guides locaux, pick-up à votre riad. Aucun paiement en ligne — on vous répond avec les disponibilités." },
];

const HERO_IMAGES = {
  agafay: 'https://upload.wikimedia.org/wikipedia/commons/8/84/Agafay_desert.jpg',
  ourika: 'https://upload.wikimedia.org/wikipedia/commons/1/14/Ourika_Valley_%2CMarrakech.jpg',
  essaouira: 'https://upload.wikimedia.org/wikipedia/commons/3/3b/Ramparts_of_Essaouira.JPG',
};

function Hero({ variant = 'blob', headlineIndex = 0, openWA }) {
  const h = HEADLINES[headlineIndex] || HEADLINES[0];

  return (
    <section className="hero" data-variant={variant} id="top" data-screen-label="01 Hero">
      <div className="hero__blobs">
        <div className="hero__blob hero__blob--1" />
        <div className="hero__blob hero__blob--2" />
        <div className="hero__blob hero__blob--3" />
      </div>

      <div className="hero__inner">
        <div className="hero__copy reveal is-in">
          <span className="eyebrow-rule">Boutique · Marrakech</span>
          <h1>{h.line}</h1>
          <p className="lede">{h.lede}</p>

          <div className="hero__actions">
            <button className="btn btn--primary btn--lg" onClick={openWA}>
              <IcWhatsApp size={18} />
              Réserver sur WhatsApp
            </button>
            <a className="btn btn--ghost" href="#destinations">
              Découvrir les excursions
              <IcArrowRight size={16} />
            </a>
          </div>

          <div className="hero__trust">
            <span><IcStar size={14} /> 4.9 sur 200+ voyageurs</span>
            <span className="dot" />
            <span><IcShield size={14} /> Petits groupes · guide local</span>
            <span className="dot" />
            <span><IcCheck size={14} /> Pick-up à votre riad</span>
          </div>
        </div>

        {variant === 'blob'  && <HeroBlob />}
        {variant === 'arch'  && <HeroArch />}
        {variant === 'split' && <HeroSplit />}
      </div>
    </section>
  );
}

function HeroBlob() {
  return (
    <div className="hero__visual reveal is-in" data-d="2">
      <div className="hero-collage">
        <div className="hero-photo hero-photo--main" style={{ backgroundImage: `url(${HERO_IMAGES.agafay})` }} />
        <div className="hero-photo hero-photo--inset" style={{ backgroundImage: `url(${HERO_IMAGES.essaouira})` }} />
        <div className="hero-photo hero-photo--tiny" style={{ backgroundImage: `url(${HERO_IMAGES.ourika})` }} />
      </div>
      <div className="hero-tag hero-tag--1">
        <IcMapPin size={14} />
        Depuis Marrakech
      </div>
      <div className="hero-tag hero-tag--2">
        <IcClock size={14} />
        Journée · 8h
      </div>
    </div>
  );
}

function HeroArch() {
  return (
    <div className="hero-arch reveal is-in" data-d="2">
      <div className="hero-arch__frame" />
      <div className="hero-arch__door" style={{ backgroundImage: `url(${HERO_IMAGES.agafay})` }} />
      <div className="hero-arch__mini">
        <div style={{ backgroundImage: `url(${HERO_IMAGES.ourika})` }} title="Ourika" />
        <div style={{ backgroundImage: `url(${HERO_IMAGES.essaouira})` }} title="Essaouira" />
      </div>
      <div className="hero-tag hero-tag--3">
        <IcSun size={14} />
        Lever 06:14 · Coucher 19:48
      </div>
    </div>
  );
}

function HeroSplit() {
  return (
    <div className="hero-split reveal is-in" data-d="2">
      <div className="hero-split__photo" style={{ backgroundImage: `url(${HERO_IMAGES.agafay})` }} />
      <div className="hero-split__inset" style={{ backgroundImage: `url(${HERO_IMAGES.ourika})` }} title="Ourika" />
    </div>
  );
}

window.Hero = Hero;
