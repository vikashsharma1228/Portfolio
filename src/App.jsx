import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    /* overflow-x-hidden zaroori hai, lekin overflow-y ko touch mat karna */
    <div className="bg-[#0a0a0a] min-h-screen text-white selection:bg-cyan-500/30 overflow-x-hidden relative">
      
      {/* Background Effects: Isse 'absolute' rakha hai 'fixed' ki jagah taaki scroll mein panga na ho */}
      <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-20%] w-96 h-96 bg-cyan-500/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[20%] right-[-20%] w-96 h-96 bg-purple-500/10 blur-[120px] rounded-full"></div>
      </div>

      <Navbar />

      {/* Main Content Wrapper */}
      <main className="w-full flex flex-col">
        <Hero />
        
        <Skills />

        {/* Projects Section: Isko full width rakha hai stacking ke liye */}
        <section className="w-full relative">
          <Projects />
        </section>
        
        <Education />

        {/* Contact aur Footer ko container mein rakha hai for clean look */}
        <div className="max-w-7xl mx-auto px-4 w-full">
          <Contact />
          <Footer />
        </div>
      </main>
    </div>
  );
}

export default App;