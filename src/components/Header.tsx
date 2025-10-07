import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ThemeToggle from "./ThemeToggle";
import { Menu, X } from "lucide-react";

interface HeaderProps {
  theme: string;
  toggleTheme: () => void;
}

const Header: React.FC<HeaderProps> = ({ theme, toggleTheme }) => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = ["Accueil", "Destinations", "Services", "À propos", "Contact"];

  return (
    <header
      className={`fixed top-0 w-full flex justify-between items-center px-6 py-4 backdrop-blur-md z-50 shadow-sm border-b transition-colors duration-500
        ${theme === "light"
          ? "bg-[rgba(255,247,249,0.85)] border-[#EAB676]/20"
          : "bg-[#0D1117]/70 border-[#E3B23C]/20"}`}
    >
      {/* Logo avec animation infinie */}
      <motion.h1
        className="text-xl font-semibold text-[#EAB676] dark:text-[#E3B23C]"
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
      >
        Travel With Kaoutar
      </motion.h1>

      {/* Navigation desktop */}
      <nav className="hidden md:flex gap-6 text-sm">
        {menuItems.map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase().replace(" ", "")}`}
            className="hover:text-[#EAB676] dark:hover:text-[#E3B23C] transition-colors duration-300"
          >
            {item}
          </a>
        ))}
      </nav>

      {/* Theme toggle */}
      <div className="flex items-center gap-4">
        <ThemeToggle theme={theme} toggleTheme={toggleTheme} />

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700 transition"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-6 h-6 text-gray-800 dark:text-gray-200" /> : <Menu className="w-6 h-6 text-gray-800 dark:text-gray-200" />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="absolute top-full left-0 w-full bg-white dark:bg-[#161B22] shadow-md flex flex-col items-center py-4 gap-4 md:hidden"
          >
            {menuItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(" ", "")}`}
                className="text-lg hover:text-[#EAB676] dark:hover:text-[#E3B23C] transition-colors duration-300"
                onClick={() => setIsOpen(false)}
              >
                {item}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
