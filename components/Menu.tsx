import Link from 'next/link';
import { getMenuItemsBySlugs, menuSections, type MenuItem as MenuItemType } from '@/lib/menu-items';
import QRCodeButton from './QRCodeButton';


function MenuItem({ item }: { item: MenuItemType }) {
  return (
    <div className="item-product flex-row ptb-20">
      <div className="item-product-img">
        <a className="image-popup-no-margins" href={item.imageFull}>
          <img src={item.imageThumb} alt={item.title} />
          <div className="pos-ab icon-search">
            <i className="fas fa-search-plus"></i>
          </div>
          {/*/.icon-search*/}
        </a>
      </div>
      {/*/.item-product-img*/}
      <div className="item-product-text">
        <div className="menu-title flex-row">
          <h3>{item.title}</h3>
          <span>{item.price}</span>
        </div>
        <p>{item.shortDescription}</p>
        <p className="menu-ingredients">{item.ingredients.join(', ')}</p>
        <div className="menu-item-actions">
          <Link className="menu-detail-link" href={`/menu/${item.slug}`}>View detail</Link>
          <QRCodeButton dishSlug={item.slug} />
        </div>

      </div>
      {/*/.item-product-text*/}
    </div>
  );
}

export default function Menu() {
  return (
    <section id="menu">
      <div className="brush-top"></div>
      <div className="wrapper ptb-100">
        <div className="header-menu-list flex-row">
          <div>
            <span className="suptitle">Our Menu</span>
            <h2>menu</h2>
          </div>
          <div className="menu-list">
            <ul>
              {menuSections.map((section) => (
                <li key={section.label}><a href="#">{section.label}</a></li>
              ))}
            </ul>
          </div>
          {/*/.menu-list*/}
        </div>
        {/*/.header-menu-list*/}
        <div className="menu-item">
          {menuSections.map((section) => (
            <div className="item-list flex-row" key={section.label}>
              {getMenuItemsBySlugs(section.itemSlugs).map((item) => (
                <MenuItem item={item} key={`${section.label}-${item.slug}`} />
              ))}
            </div>
          ))}
        </div>
        {/*/.menu-item*/}
      </div>
      {/*/.wrapper*/}
    </section>
  );
}
