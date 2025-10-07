import { motion } from "framer-motion";

const destinations = [
  {
    name: "Istanbul",
    img: "https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba?auto=format&fit=crop&w=800&q=80",
    desc: "Ville magique entre Orient et Occident.",
  },
  {
    name: "Paris",
    img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80",
    desc: "Capitale de l’amour et de la beauté.",
  },
  {
    name: "Barcelone",
    img: "https://images.unsplash.com/photo-1736269550161-fc6952cfa40f?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Y291cGxlJTIwdHJhdmVsaW5nJTIwYmFyY2Vsb25hfGVufDB8fDB8fHww",
    desc: "Vibrante, artistique et pleine de passion.",
  },
  {
    name: "Venise",
    img: "https://plus.unsplash.com/premium_photo-1661953180092-94e620a0d1ba?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8dmVuaXNlfGVufDB8fDB8fHww",
    desc: "La ville qui murmure aux amoureux.",
  },
];

const Destinations: React.FC = () => {
  return (
    <section id="destinations" className="py-20 px-6 bg-transparent">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-3xl font-bold text-center mb-12"
      >
        🌍 Nos Destinations Romantiques
      </motion.h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {destinations.map((d, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.2 }}
            className="rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
          >
            <img
              src={d.img}
              alt={d.name}
              className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="p-5  text-center">
              <h3 className="text-lg font-semibold text-[#EAB676] dark:text-[#E3B23C] mb-2">
                {d.name}
              </h3>
              <p className="text-sm  ">{d.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Destinations;
