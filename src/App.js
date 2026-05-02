import React, { useState } from 'react';

// Styles
import './styles/variables.css';
import './styles/global.css';

// Components
import Header from './components/Header';
import SearchBox from './components/SearchBox';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';

// Sections
import Hero from './sections/Hero';
import Promo from './sections/Promo';
import About from './sections/About';
import FoodMenu from './sections/FoodMenu';
import CTA from './sections/CTA';
import Delivery from './sections/Delivery';
import Testimonials from './sections/Testimonials';
import Banner from './sections/Banner';
import Blog from './sections/Blog';

function App() {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      <Header searchOpen={searchOpen} setSearchOpen={setSearchOpen} />
      <SearchBox isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

      <main>
        <Hero />
        <Promo />
        <About />
        <FoodMenu />
        <CTA />
        <Delivery />
        <Testimonials />
        <Banner />
        <Blog />
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}

export default App;
