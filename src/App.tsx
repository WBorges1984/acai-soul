import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeaturedProducts } from './components/FeaturedProducts';
import { Benefits } from './components/Benefits';
import { Menu } from './components/Menu';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <FeaturedProducts />
      <Benefits />
      <Menu />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  );
}

export default App;