import { motion } from "framer-motion";

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 px-6 text-center">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-3xl font-bold mb-12"
      >
        📞 Contactez-nous
      </motion.h2>

      <motion.form
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-xl mx-auto p-8 rounded-2xl shadow-md space-y-4 "
      >
        <input
          type="text"
          placeholder="Votre nom"
          className="text w-full p-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent focus:ring-2 focus:ring-[#EAB676] outline-none"
        />
        <input
          type="email"
          placeholder="Votre email"
          className="text w-full p-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent focus:ring-2 focus:ring-[#EAB676] outline-none"
        />
        <textarea
          placeholder="Votre message"
          rows={4}
          className="text w-full p-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent focus:ring-2 focus:ring-[#EAB676] outline-none"
        ></textarea>

        <motion.button
          whileHover={{ scale: 1.05 }}
          className="bg-[#EAB676] text-white font-semibold py-3 px-6 rounded-lg hover:bg-[#e09d56] transition"
        >
          Envoyer le message
        </motion.button>
      </motion.form>
    </section>
  );
};

export default Contact;
