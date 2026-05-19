/* global React */

function Footer() {
  return (
    <footer className="footer" data-screen-label="07 Footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <div className="footer__brand-wordmark">click<em>travel</em></div>
          <p>Excursions boutique au départ de Marrakech. Agafay · Ourika · Essaouira. Réservation par WhatsApp, réponse en 5 minutes.</p>
          <div className="footer__socials">
            <a href="#" aria-label="Instagram"><IcInstagram size={16} /></a>
            <a href="#" aria-label="Facebook"><IcFacebook size={16} /></a>
            <a href="#" aria-label="WhatsApp"><IcWhatsApp size={16} /></a>
          </div>
        </div>

        <div className="footer__col">
          <h4>Destinations</h4>
          <ul>
            <li><a href="#destinations">Désert d'Agafay</a></li>
            <li><a href="#destinations">Vallée de l'Ourika</a></li>
            <li><a href="#destinations">Essaouira</a></li>
            <li><a href="#destinations">Sur mesure</a></li>
          </ul>
        </div>

        <div className="footer__col">
          <h4>L'agence</h4>
          <ul>
            <li><a href="#pourquoi">Pourquoi nous</a></li>
            <li><a href="#faq">FAQ</a></li>
            <li><a href="#">Conditions générales</a></li>
            <li><a href="#">Mentions légales</a></li>
          </ul>
        </div>

        <div className="footer__col">
          <h4>Contact</h4>
          <ul>
            <li>Rue de la Liberté<br/>Marrakech 40000</li>
            <li>+212 6 12 34 56 78</li>
            <li><a href="mailto:salam@clicktravel.ma">salam@clicktravel.ma</a></li>
          </ul>
        </div>
      </div>
      <div className="footer__bottom">
        <span>© 2026 clicktravel — fait à Marrakech.</span>
        <span>Photos : clicktravel & voyageurs.</span>
      </div>
    </footer>
  );
}

window.Footer = Footer;
