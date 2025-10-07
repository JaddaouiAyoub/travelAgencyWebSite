import { motion } from "framer-motion";

const Footer: React.FC = () => {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="py-8 px-6 text-center bg-[#fff7f9] dark:bg-[#0D1117] border-t border-[#EAB676]/20 dark:border-[#E3B23C]/20"
    >
      <p className="text-sm text-gray-600 dark:text-gray-400">
        © {new Date().getFullYear()} <span className="font-semibold text-[#EAB676] dark:text-[#E3B23C]">Travel With Kaoutar</span>.  
        Tous droits réservés.
      </p>
      <div className="flex justify-center gap-4 mt-3">
        <a href="#home" className="hover:text-[#EAB676] dark:hover:text-[#E3B23C] text-sm">Accueil</a>
        <a href="#about" className="hover:text-[#EAB676] dark:hover:text-[#E3B23C] text-sm">À propos</a>
        <a href="#contact" className="hover:text-[#EAB676] dark:hover:text-[#E3B23C] text-sm">Contact</a>
      </div>
    </motion.footer>
  );
};

export default Footer;
