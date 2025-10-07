import Header from "./components/Header";
import ParticlesBackground from "./components/ParticlesBackground";
import { useTheme } from "./hooks/useTheme";
import Hero from "./components/Hero";
import Destinations from "./components/Destinations";
import Services from "./components/Services";
import About from "./components/About";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={`${theme} relative`}>
      {/* 🌀 Fond animé */}
      <ParticlesBackground darkMode={theme === "dark"} />

      {/* 🌙 Header */}
      <Header theme={theme} toggleTheme={toggleTheme} />

      {/* 🌍 Sections principales */}
      <main className="relative z-10">
        <Hero />
        <Destinations />
        <Services />
        <About />
        <Testimonials />
        <Contact />
      </main>

      {/* 👣 Footer */}
      <Footer />
    </div>
  );
}

export default App;
