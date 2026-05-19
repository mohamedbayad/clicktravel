/* global React */

function Header() {
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`} data-screen-label="00 Header">
      <div className="site-header__inner">
        <a className="brand" href="#top" aria-label="clicktravel">
          <img src="assets/logo-clicktravel.png" alt="" />
          <span className="brand__wordmark">click<em>travel</em></span>
        </a>

        <nav className="nav" aria-label="Navigation principale">
          <a href="#destinations">Destinations</a>
          <a href="#pourquoi">Pourquoi nous</a>
          <a href="#faq">FAQ</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="header-right">
          <button className="lang-pill" aria-label="Changer la langue">
            <IcGlobe size={14} />
            FR · EN
          </button>
          <a className="btn btn--primary btn--sm" href="#reserver">
            <IcWhatsApp size={15} />
            Réserver
          </a>
          <button className="menu-btn" aria-label="Menu">
            <IcMenu size={22} />
          </button>
        </div>
      </div>
    </header>
  );
}

window.Header = Header;
