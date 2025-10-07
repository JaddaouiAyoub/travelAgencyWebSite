import { motion } from "framer-motion";

const About: React.FC = () => {
  return (
    <section id="àpropos" className="py-20 px-6 flex flex-col md:flex-row items-center gap-10 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="flex-1"
      >
        <img
          src="https://images.unsplash.com/photo-1523225918988-00624e6d8fee?w=1800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGNvdXBsZSUyMHRyYXZlbGluZ3xlbnwwfHwwfHx8MA%3D%3D"
          alt="Couple voyage"
          className="rounded-2xl shadow-lg object-cover w-full h-[350px]"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="flex-1 text-center md:text-left"
      >
        <h2 className="text-3xl font-bold mb-4">🌍 À propos de nous</h2>
        <p className="leading-relaxed">
          Chez <span className="font-semibold text-[#EAB676] dark:text-[#E3B23C]">Travel With Kaoutar</span>, nous croyons que l’amour mérite les plus beaux voyages.
          Nous organisons des séjours romantiques uniques, combinant luxe, culture et émotions fortes,
          pour que chaque couple vive une expérience inoubliable à travers les plus belles villes du monde.
        </p>
      </motion.div>
    </section>
  );
};

export default About;
