import Preloader from '@/components/Preloader';
import Header from '@/components/Header';
import BgHeader from '@/components/BgHeader';
import About from '@/components/About';
import Offer from '@/components/Offer';
import Menu from '@/components/Menu';
import BookATable from '@/components/BookATable';
import Gallery from '@/components/Gallery';
import Testimonials from '@/components/Testimonials';
import Footer from '@/components/Footer';
import ScrollTop from '@/components/ScrollTop';
import ClientScripts from '@/components/ClientScripts';

export default function Home() {
  return (
    <>
      <Preloader />
      <Header />
      <BgHeader />
      <About />
      <Offer />
      <Menu />
      <BookATable />
      <Gallery />
      <Testimonials />
      <Footer />
      <ScrollTop />
      <ClientScripts />
    </>
  );
}
