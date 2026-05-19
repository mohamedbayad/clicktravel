/* global React, ReactDOM */

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "hero": "blob",
  "ctaStyle": "pill",
  "cardStyle": "arch",
  "density": "comfortable",
  "zellige": true,
  "bg": "cream",
  "headline": 0
}/*EDITMODE-END*/;

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  // WhatsApp modal state
  const [waOpen, setWaOpen] = React.useState(false);
  const [prefill, setPrefill] = React.useState({});

  const openWA = React.useCallback((p) => {
    setPrefill(p || {});
    setWaOpen(true);
  }, []);
  const closeWA = React.useCallback(() => setWaOpen(false), []);

  // Apply body data attrs for CSS hooks
  React.useEffect(() => {
    document.body.dataset.density   = t.density;
    document.body.dataset.bg        = t.bg;
    document.body.dataset.ctaStyle  = t.ctaStyle;
    document.body.dataset.zellige   = t.zellige ? 'on' : 'off';
  }, [t.density, t.bg, t.ctaStyle, t.zellige]);

  // Scroll reveal observer
  React.useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.06 });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, [t.hero, t.cardStyle, t.headline]);

  return (
    <>
      <Header />
      <main>
        <Hero variant={t.hero} headlineIndex={t.headline} openWA={openWA} />
        <Marquee />
        <BookingCard openWA={openWA} />
        <Destinations cardStyle={t.cardStyle} openWA={openWA} />
        <ItineraryDivider />
        <Why />
        <FAQ />
        <FinalCTA openWA={openWA} />
      </main>
      <Footer />

      <StickyWhatsApp onClick={() => openWA()} />
      <WhatsAppModal open={waOpen} onClose={closeWA} prefill={prefill} />

      <TweaksPanel title="Tweaks">
        <TweakSection label="Layout" />
        <TweakSelect label="Hero variant" value={t.hero}
          options={[
            { value: 'blob',  label: 'Photo collage' },
            { value: 'arch',  label: 'Arched doorway' },
            { value: 'split', label: 'Edge split' },
          ]}
          onChange={(v) => setTweak('hero', v)} />
        <TweakSelect label="Destination cards" value={t.cardStyle}
          options={[
            { value: 'arch',   label: 'Arch mask · 3-up' },
            { value: 'square', label: 'Square photo · 3-up' },
            { value: 'mag',    label: 'Magazine · alternating' },
          ]}
          onChange={(v) => setTweak('cardStyle', v)} />
        <TweakRadio label="Density" value={t.density}
          options={['cozy', 'comfortable', 'airy']}
          onChange={(v) => setTweak('density', v)} />

        <TweakSection label="Style" />
        <TweakRadio label="Primary CTA" value={t.ctaStyle}
          options={[
            { value: 'pill',    label: 'Pill' },
            { value: 'outline', label: 'Outline' },
            { value: 'chunky',  label: 'Chunky' },
          ]}
          onChange={(v) => setTweak('ctaStyle', v)} />
        <TweakRadio label="Background" value={t.bg}
          options={[
            { value: 'cream',  label: 'Cream' },
            { value: 'cream2', label: 'Deep cream' },
            { value: 'sand',   label: 'Sand' },
          ]}
          onChange={(v) => setTweak('bg', v)} />
        <TweakToggle label="Zellige pattern" value={t.zellige}
          onChange={(v) => setTweak('zellige', v)} />

        <TweakSection label="Copy" />
        <TweakSelect label="Hero headline" value={t.headline}
          options={[
            { value: 0, label: "Poétique — Explorez le Maroc autrement." },
            { value: 1, label: "Direct — Trois journées. Un seul Maroc." },
            { value: 2, label: "Minimal — Le Maroc, à votre rythme." },
          ]}
          onChange={(v) => setTweak('headline', Number(v))} />
      </TweaksPanel>
    </>
  );
}

/* ---------- supporting bits ---------- */

function Marquee() {
  const items = [
    <>Agafay <em>· désert</em></>,
    <>Ourika <em>· atlas</em></>,
    <>Essaouira <em>· atlantique</em></>,
    <>Marrakech <em>· depart</em></>,
  ];
  // Render the loop twice so the keyframe -50% lines up exactly
  const loop = [...items, ...items, ...items, ...items];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {loop.map((it, i) => (
          <span className="marquee__item" key={i}>{it}</span>
        ))}
      </div>
    </div>
  );
}

function ItineraryDivider() {
  return (
    <div className="itinerary-divider reveal" style={{ padding: '0 24px', margin: '8px auto 8px' }}>
      <IcCompass size={16} />
      <span style={{ fontFamily: 'var(--font-body)', fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase' }}>
        · Journée type ·
      </span>
      <IcCompass size={16} />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
