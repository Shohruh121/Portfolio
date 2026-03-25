import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-bg">
      <Navbar />
      <Hero />
      <div className="space-y-0">
        <About />
        <Services />
        <Portfolio />
        <Skills />
        <Contact />
      </div>
      <Footer />
    </div>
  );
}

export default App;
