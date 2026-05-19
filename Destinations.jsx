/* global React */

const DESTS = [
  {
    key: 'agafay',
    num: '01',
    tag: 'Désert · Sunset',
    imageUrl: 'https://imgs.search.brave.com/pQw3JTfRcx3vKA_Daml1gmfM3Kmq6W5usWFIH_ME8Og/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/dGhlcmVwdWJsaWNv/ZnJvc2UuY29tL3dw/LWNvbnRlbnQvdXBs/b2Fkcy8yMDI0LzAx/L0RTQzA3MzUwLWUx/NzA2MjMwNzU2ODc5/LTEwMjR4NjY0Lmpw/Zw',
    title: <>Agafay <em>désert.</em></>,
    desc: "Étendue rocailleuse à 35 min de Marrakech. Dromadaires, coucher de soleil sur l'Atlas, dîner berbère sous les étoiles.",
    highlights: [
      { icon: IcSun,      t: 'Coucher de soleil' },
      { icon: IcCompass,  t: 'Buggy & quad' },
      { icon: IcSparkles, t: 'Dîner berbère' },
      { icon: IcCamera,   t: 'Pause photo' },
    ],
    meta: [
      { icon: IcClock, t: '8h · journée' },
      { icon: IcUsers, t: '2–8 voyageurs' },
      { icon: IcMapPin, t: '35 min' },
    ],
  },
  {
    key: 'ourika',
    num: '02',
    tag: 'Atlas · Nature',
    imageUrl: 'https://imgs.search.brave.com/98vPUIIyQLxyVNy5wpiWymaDa2Rgu5nSpudA9m4Bj6E/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvNTk1/MDUzNTExL3Bob3Rv/L291cmlrYS12YWxs/ZXktaW4taGlnaC1h/dGxhcy5qcGc_cz02/MTJ4NjEyJnc9MCZr/PTIwJmM9dTJ2QzNB/TFFDQWVEXzZ5cVBH/MGdfMXpwV0xDWnU3/d2tTTGJRUC11cmpT/VT0',
    title: <>Vallée d'<em>Ourika.</em></>,
    desc: "Cascades, villages berbères et déjeuner les pieds dans la rivière. L'Atlas vert que l'on traverse à pied, pas en bus.",
    highlights: [
      { icon: IcMountain, t: 'Cascades' },
      { icon: IcWaves,    t: 'Rivière' },
      { icon: IcHeart,    t: 'Villages' },
      { icon: IcSparkles, t: 'Marché safran' },
    ],
    meta: [
      { icon: IcClock, t: '9h · journée' },
      { icon: IcUsers, t: '2–10 voyageurs' },
      { icon: IcMapPin, t: '1h15' },
    ],
  },
  {
    key: 'essaouira',
    num: '03',
    tag: 'Atlantique · Médina',
    imageUrl: 'https://imgs.search.brave.com/khth24bAxGNrahMnE8TncvHnkgJOU08UEWXQ2K7lRk8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9ldmVy/eWRheXdhbmRlcmVy/LmNvbS93cC1jb250/ZW50L3VwbG9hZHMv/MjAyNC8wNS8zLWlu/LTEtR3VpZGVkLUVz/c2FvdWlyYS1Ub3Vy/LmpwZw',
    title: <>Essaouira <em>l'océan.</em></>,
    desc: "La cité des alizés. Remparts portugais, port bleu, poissons grillés au quai. Une parenthèse marine après les rouges du désert.",
    highlights: [
      { icon: IcWaves,    t: 'Atlantique' },
      { icon: IcCompass,  t: 'Remparts' },
      { icon: IcPalm,     t: 'Arganiers' },
      { icon: IcSparkles, t: 'Médina UNESCO' },
    ],
    meta: [
      { icon: IcClock, t: '11h · journée' },
      { icon: IcUsers, t: '2–10 voyageurs' },
      { icon: IcMapPin, t: '2h30' },
    ],
  },
];

function Destinations({ cardStyle = 'arch', openWA }) {
  return (
    <section className="section-destinations" id="destinations" data-screen-label="03 Destinations">
      <div className="section-head reveal">
        <div>
          <span className="eyebrow-rule">Trois escales</span>
          <h2>Choisissez votre <em>journée.</em></h2>
        </div>
        <p>
          Trois directions au départ de Marrakech.<br />
          Une décision, un message, et on s'occupe du reste.
        </p>
      </div>

      <div className="container">
        <div className={`dest-grid dest-grid--${cardStyle}`}>
          {DESTS.map((d, i) => (
            <DestCard
              key={d.key}
              data={d}
              cardStyle={cardStyle}
              reveal={i + 1}
              onBook={() => openWA({
                destination:
                  d.key === 'agafay'
                    ? "Désert d'Agafay"
                    : d.key === 'ourika'
                      ? "Vallée de l'Ourika"
                      : 'Essaouira',
              })}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function DestCard({ data, cardStyle, reveal, onBook }) {
  return (
    <article className={`dest dest--${data.key} reveal`} data-d={reveal}>
      <div className="dest__media">
        <div
          className="dest__photo"
          style={{
            backgroundImage: `linear-gradient(180deg, transparent 45%, rgba(43,33,24,0.5)), url(${data.imageUrl})`,
          }}
        >
          <span>· {data.tag}</span>
        </div>
        <div className="dest__tag">
          {data.key === 'agafay' && <IcSun size={12} />}
          {data.key === 'ourika' && <IcMountain size={12} />}
          {data.key === 'essaouira' && <IcWaves size={12} />}
          {data.tag}
        </div>
        <div className="dest__num">{data.num}</div>
      </div>
      <div className="dest__body">
        <h3>{data.title}</h3>
        <p>{data.desc}</p>
        <ul className="dest__highlights">
          {data.highlights.map((h, i) => (
            <li key={i}><h.icon size={14} />{h.t}</li>
          ))}
        </ul>
        <div className="dest__meta">
          {data.meta.map((m, i) => (
            <span key={i}><m.icon size={12} />{m.t}</span>
          ))}
        </div>
        <div className="dest__cta">
          <button className="btn btn--primary" onClick={onBook} style={{ width: '100%', justifyContent: 'center' }}>
            <IcWhatsApp size={16} />
            Réserver {data.key === 'agafay' ? 'Agafay' : data.key === 'ourika' ? 'Ourika' : 'Essaouira'}
          </button>
        </div>
      </div>
    </article>
  );
}

window.Destinations = Destinations;
