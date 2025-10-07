import { motion } from "framer-motion";

const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative w-full h-screen flex flex-col items-center justify-center text-center overflow-hidden"
    >
      {/* Image de fond */}
      <img
        src="https://plus.unsplash.com/premium_photo-1664301939505-d8982e2919f6?w=1800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGNvdXBsZSUyMHRyYXZlbGluZ3xlbnwwfHwwfHx8MA%3D%3D"
        alt="Couple romantique"
        className="absolute inset-0 w-full h-full object-cover brightness-75"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/20 dark:from-black/60"></div>

      {/* Texte animé */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 px-4"
      >
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 leading-tight drop-shadow-lg">
          ✈️ Voyage romantique dans les plus belles villes du monde
        </h1>
        <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
          ❤️ <b>Travel With Kaoutar</b> vous emmène vivre une expérience unique — Turquie, France, Espagne & Italie 🇹🇷🇫🇷🇪🇸🇮🇹
        </p>

        <motion.a
          href="#contact"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-[#EAB676] hover:bg-[#e4a964] text-white font-semibold px-8 py-3 rounded-full shadow-lg"
        >
          Réserver maintenant 💫
        </motion.a>
      </motion.div>
    </section>
  );
};

export default Hero;
