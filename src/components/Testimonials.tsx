import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

const testimonials = [
  {
    name: "Sofia & Karim",
    text: "Un voyage de rêve 💕 ! Tout était parfaitement organisé, des hôtels magnifiques et des moments inoubliables. Merci Travel With Kaoutar !",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Lina & Adam",
    text: "Des souvenirs gravés à jamais 🌅. On s’est sentis comme dans un film romantique entre la Turquie et l’Italie !",
    image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Sara & Yassine",
    text: "Une organisation au top, et des petites attentions tout au long du séjour ❤️. On recommande sans hésiter !",
    image: "https://images.unsplash.com/photo-1531983412531-1f49a365ffed?auto=format&fit=crop&w=800&q=80",
  },
];

const Testimonials: React.FC = () => {
  const [index, setIndex] = useState(0);

  // Auto-slide toutes les 5s
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section
      id="testimonials"
      className="relative py-24 px-6 text-center overflow-hidden "
    >
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-3xl font-bold mb-12"
      >
        💬 Témoignages
      </motion.h2>

      <div className="relative flex justify-center items-center">
        <div className="relative w-full max-w-4xl h-[350px] flex justify-center items-center">
          <AnimatePresence>
            {testimonials.map((t, i) => {
              const offset = (i - index + testimonials.length) % testimonials.length;
              let x = 0;
              let scale = 1;
              let zIndex = 0;
              let opacity = 1;

              if (offset === 0) {
                x = 0;
                scale = 1;
                zIndex = 3;
                opacity = 1;
              } else if (offset === 1 || offset === -2) {
                x = 250;
                scale = 0.85;
                zIndex = 2;
                opacity = 0.5;
              } else if (offset === 2 || offset === -1) {
                x = -250;
                scale = 0.85;
                zIndex = 2;
                opacity = 0.5;
              }

              return (
                <motion.div
                  key={t.name}
                  className="absolute inset-0 flex justify-center items-center"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity, scale, x }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                  style={{ zIndex }}
                >
                  <div className=" rounded-2xl shadow-lg p-8 w-[90%] sm:w-[70%] mx-auto backdrop-blur-lg border border-white/20 dark:border-gray-700">
                    <img
                      src={t.image}
                      alt={t.name}
                      className="w-20 h-20 rounded-full object-cover mx-auto mb-4 border-4 border-[#EAB676]"
                    />
                    <p className=" italic mb-3 leading-relaxed">
                      “{t.text}”
                    </p>
                    <h3 className="font-semibold text-[#EAB676] dark:text-[#E3B23C]">
                      {t.name}
                    </h3>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Boutons gauche/droite */}
      <div className="flex justify-center mt-10 gap-4">
        <button
          onClick={prev}
          className="w-10 h-10 flex justify-center items-center rounded-full bg-[#EAB676] text-white hover:bg-[#d99b52] transition"
        >
          ‹
        </button>
        <button
          onClick={next}
          className="w-10 h-10 flex justify-center items-center rounded-full bg-[#EAB676] text-white hover:bg-[#d99b52] transition"
        >
          ›
        </button>
      </div>

      {/* Points indicateurs */}
      <div className="flex justify-center mt-6 gap-2">
        {testimonials.map((_, i) => (
          <motion.span
            key={i}
            className={`w-3 h-3 rounded-full ${
              i === index ? "bg-[#EAB676]" : "bg-gray-400 dark:bg-gray-600"
            }`}
            animate={{ scale: i === index ? 1.3 : 1 }}
          />
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
