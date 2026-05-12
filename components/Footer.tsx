export default function Footer() {
  return (
    <footer id="contact">
      <div className="wrapper ptb-100 flex-row contact-content">
        <div className="contact-address">
          <span className="suptitle">Address</span>
          <h2>Contacts</h2>
          <div>
            <p><i className="fas fa-map-marker-alt"></i>4239 Lapeer Rd, Port Hurons, MI 48060</p>
            <p>
              <a href="#"><i className="fas fa-phone"></i>+1 (800) 478-42-51</a>
            </p>
            <p><i className="far fa-clock"></i>We are open Mn-Fr: 10am - 8pm</p>
          </div>
          <ul className="footer-social">
            <li><a href="#"><i className="fab fa-facebook-f"></i></a></li>
            <li><a href="#"><i className="fab fa-twitter"></i></a></li>
            <li><a href="#"><i className="fab fa-instagram"></i></a></li>
            <li><a href="#"><i className="fab fa-youtube"></i></a></li>
          </ul>
        </div>
        <div className="contact-map">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2918.8840785320544!2d-82.49493468465671!3d42.980715479150156!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88259e93ea837f03%3A0x9eaf24e841d574ed!2z4232MDYwLCDQodCo0JA!5e0!3m2!1sru!2sua!4v1640107647193!5m2!1sru!2sua"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
          ></iframe>
        </div>
      </div>
      <p className="wrapper copy">
        Copyright &copy;. All rights reserved. <a href="#">Terms of use</a> and Privacy Policy.
      </p>
    </footer>
  );
}
