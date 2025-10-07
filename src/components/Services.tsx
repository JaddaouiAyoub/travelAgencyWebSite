import { motion } from "framer-motion";
import { Hotel, Camera, Car, Gift } from "lucide-react";

const services = [
  {
    icon: Hotel,
    title: "Hébergement",
    text: "Séjournez dans des hôtels luxueux et romantiques.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
  },
  {
    icon: Car,
    title: "Transport privé",
    text: "Voyagez confortablement entre les villes avec chauffeur privé.",
    image:
      "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=800&q=80",
  },
  {
    icon: Camera,
    title: "Shooting photo",
    text: "Capturez vos plus beaux souvenirs dans des lieux magiques.",
    image:
      "https://images.unsplash.com/photo-1599231092077-570b3ae1cda7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Y291cGxlJTIwdHJhdmVsaW5nfGVufDB8fDB8fHww",
  },
  {
    icon: Gift,
    title: "Surprises romantiques",
    text: "Des attentions magiques tout au long du voyage.",
    image:
      "https://images.unsplash.com/photo-1728415249838-5366beaf8aab?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzZ8fGNvdXBsZSUyMHRyYXZlbGluZ3xlbnwwfHwwfHx8MA%3D%3D",
  },
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 px-6">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-3xl font-bold text-center mb-12"
      >
        💝 Nos Services
      </motion.h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {services.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.6, delay: i * 0.2 }}
            className="rounded-2xl overflow-hidden shadow-md  hover:shadow-xl transition relative"
          >
            {/* Image */}
            <div className="h-44 w-full overflow-hidden">
              <img
                src={s.image}
                alt={s.title}
                className="w-full h-full object-cover transform hover:scale-110 transition duration-200"
              />
            </div>

            {/* Contenu */}
            <div className="p-6 text-center">
              {/* <s.icon className="mx-auto text-[#EAB676] dark:text-[#E3B23C] w-10 h-10 mb-4" /> */}
              <h3 className="text-lg  font-semibold mb-2">{s.title}</h3>
              <p className="text-sm ">{s.text}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Services;
