import Link from 'next/link';

export default function Header({ homeHrefPrefix = '' }: { homeHrefPrefix?: string }) {
  return (
    <header id="home">
      <div className="header-top flex-row wrapper ptb-20">
        <div className="header-contacts flex-row">
          <p><i className="fas fa-map-marker-alt"></i>2900 Lapeer Rd, Port Hurons, MI 49070</p>
          <a href="#"><i className="fas fa-phone"></i>+1 (800) 478-42-51</a>
        </div>
        {/*/.header-contacts*/}
        <ul className="header-social">
          <li><a href="#"><i className="fab fa-facebook-f"></i></a></li>
          <li><a href="#"><i className="fab fa-twitter"></i></a></li>
          <li><a href="#"><i className="fab fa-instagram"></i></a></li>
          <li><a href="#"><i className="fab fa-youtube"></i></a></li>
        </ul>
      </div>
      {/*/.header-top*/}
      <div className="header-bottom border-t">
        <div className="wrapper ptb-20 flex-row">
          <Link id="logo" href={`${homeHrefPrefix}#home`}><img src="/images/logo.png" alt="" /></Link>
          <a id="openmenu" href="#"><i className="fas fa-bars"></i></a>
          <nav className="flex-row nav">
            <a id="closemenu" href="#"><i className="fas fa-times"></i></a>
            <ul className="header-menu">
              <li><Link href={`${homeHrefPrefix}#home`}>Home</Link></li>
              <li><Link href={`${homeHrefPrefix}#about`}>About Us</Link></li>
              <li><Link href={`${homeHrefPrefix}#menu`}>Menu</Link></li>
              <li><Link href={`${homeHrefPrefix}#gallery`}>Gallery</Link></li>
              <li><Link href={`${homeHrefPrefix}#contact`}>Contacts</Link></li>
            </ul>
            <Link className="popup" href={`${homeHrefPrefix}#book-a-table`}>book a table</Link>
          </nav>
        </div>
        {/*/.wrapper*/}
      </div>
      {/*/.header-bottom*/}
    </header>
  );
}
