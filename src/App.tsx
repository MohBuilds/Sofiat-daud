import Hero from './components/Hero';
import About from './components/About';
import Work from './components/Work';
import Dissertation from './components/Dissertation';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Hero />
      <About />
      <Work />
      <Dissertation />
      <Skills />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;