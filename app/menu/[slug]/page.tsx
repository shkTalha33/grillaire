import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ClientScripts from '@/components/ClientScripts';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import QRCodeButton from '@/components/QRCodeButton';
import ScrollTop from '@/components/ScrollTop';
import { getMenuItemBySlug, getRelatedMenuItems, menuItems } from '@/lib/menu-items';


type MenuDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return menuItems.map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({ params }: MenuDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = getMenuItemBySlug(slug);

  if (!item) {
    return {
      title: 'Menu Item Not Found - Grillaire',
    };
  }

  return {
    title: `${item.title} - Grillaire`,
    description: item.shortDescription,
  };
}

export default async function MenuDetailPage({ params }: MenuDetailPageProps) {
  const { slug } = await params;
  const item = getMenuItemBySlug(slug);

  if (!item) {
    notFound();
  }

  const relatedItems = getRelatedMenuItems(item.slug);

  return (
    <>
      <Header homeHrefPrefix="/" />
      <section className="menu-detail-hero" style={{ backgroundImage: `url(${item.imageFull})` }}>
        <div className="overlay menu-detail-hero-overlay">
          <div className="wrapper">
            <span className="suptitle">Menu Detail</span>
            <h1>{item.title}</h1>
            <p>{item.shortDescription}</p>
          </div>
        </div>
      </section>

      <main id="menu-detail">
        <div className="brush-top"></div>
        <div className="wrapper ptb-100">
          <div className="menu-detail-card flex-row">
            <div className="menu-detail-image">
              <img src={item.imageFull} alt={item.title} />
            </div>
            <div className="menu-detail-content">
              <span className="suptitle">{item.category}</span>
              <div className="menu-detail-title flex-row">
                <h2>{item.title}</h2>
                <span>{item.price}</span>
              </div>
              <p>{item.longDescription}</p>

              <div className="menu-detail-stats flex-row">
                <div>
                  <span>Prep Time</span>
                  <strong>{item.prepTime}</strong>
                </div>
                <div>
                  <span>Serves</span>
                  <strong>{item.serves}</strong>
                </div>
                <div>
                  <span>Calories</span>
                  <strong>{item.calories}</strong>
                </div>
              </div>

              <h3>Ingredients</h3>
              <ul className="menu-detail-ingredients">
                {item.ingredients.map((ingredient) => (
                  <li key={ingredient}>{ingredient}</li>
                ))}
              </ul>

              <div className="menu-detail-note">
                <h3>Chef Note</h3>
                <p>{item.chefNote}</p>
              </div>

              <div className="menu-detail-actions">
                <Link className="popup" href="/#book-a-table">book a table</Link>
                <Link className="menu-back-link" href="/#menu">Back to menu</Link>
                <QRCodeButton dishSlug={item.slug} />
              </div>

            </div>
          </div>

          <div className="menu-detail-pairings">
            <span className="suptitle">Best With</span>
            <h2>Recommended pairings</h2>
            <ul className="flex-row">
              {item.pairings.map((pairing) => (
                <li key={pairing}>{pairing}</li>
              ))}
            </ul>
          </div>

          <div className="menu-detail-related">
            <span className="suptitle">Explore More</span>
            <h2>Related dishes</h2>
            <div className="menu-detail-related-list flex-row">
              {relatedItems.map((relatedItem) => (
                <Link className="menu-detail-related-card" href={`/menu/${relatedItem.slug}`} key={relatedItem.slug}>
                  <img src={relatedItem.imageThumb} alt={relatedItem.title} />
                  <span>{relatedItem.category}</span>
                  <h3>{relatedItem.title}</h3>
                  <p>{relatedItem.price}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div className="brush-bottom"></div>
      </main>
      <Footer />
      <ScrollTop />
      <ClientScripts />
    </>
  );
}
