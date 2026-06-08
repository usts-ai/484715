import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

const appScreens = [
  {
    title: "Recherche de missions",
    description: "Filtrez par secteur, localisation et rémunération",
    color: "from-[#40E0D0] to-[#00BFFF]",
  },
  {
    title: "Profil complet",
    description: "Compétences, disponibilités et évaluations",
    color: "from-[#00BFFF] to-[#DEB887]",
  },
  {
    title: "Paiement instantané",
    description: "Recevez vos gains dès la fin de mission",
    color: "from-[#FFA500] to-[#40E0D0]",
  },
];

const AppShowcase: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-20 sm:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#F8FCFD] via-white to-[#F8FCFD]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#40E0D0]/10 text-[#00BFFF] text-sm font-semibold mb-4">
              Application mobile
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-6">
              Votre carrière dans{" "}
              <span className="bg-gradient-to-r from-[#40E0D0] to-[#FFA500] bg-clip-text text-transparent">
                votre poche
              </span>
            </h2>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Disponible sur iOS et Android, AzulStaff vous accompagne partout avec des
              notifications en temps réel, une messagerie intégrée et un suivi de paiement
              transparent.
            </p>

            <div className="space-y-4 mb-8">
              {appScreens.map((screen, i) => (
                <motion.div
                  key={screen.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.2 + i * 0.15 }}
                  whileHover={{ x: 10 }}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white shadow-md border border-gray-100"
                >
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${screen.color} flex items-center justify-center text-white font-bold shadow-lg`}
                  >
                    {i + 1}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">{screen.title}</p>
                    <p className="text-gray-500 text-sm">{screen.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center justify-center gap-3 px-6 py-3.5 bg-gray-900 text-white font-semibold rounded-xl"
              >
                <span className="text-xl">🍎</span>
                App Store
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center justify-center gap-3 px-6 py-3.5 bg-gray-900 text-white font-semibold rounded-xl"
              >
                <span className="text-xl">▶</span>
                Google Play
              </motion.button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative flex justify-center"
          >
            <div className="relative">
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="w-64 sm:w-72 h-[520px] sm:h-[580px] bg-gray-900 rounded-[3rem] p-3 shadow-2xl border border-gray-700 z-10 relative"
              >
                <div className="w-full h-full bg-gradient-to-b from-[#0a1628] to-[#1a3a5c] rounded-[2.5rem] overflow-hidden">
                  <div className="absolute top-3 left-1/2 -translate-x-1/2 w-24 h-6 bg-gray-900 rounded-b-xl z-10" />
                  <img
                    src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=400&h=800&fit=crop"
                    alt="Interface application"
                    className="w-full h-full object-cover opacity-60"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#002244] via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
                      <p className="text-[#40E0D0] text-xs font-semibold">Mission acceptée</p>
                      <p className="text-white font-bold text-lg mt-1">Serveur événementiel</p>
                      <p className="text-[#FFA500] text-sm mt-1">18 €/h · Nice</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 15, 0], x: [0, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute -left-8 sm:-left-16 top-20 w-48 sm:w-56 bg-white rounded-2xl p-4 shadow-xl border border-gray-100 hidden sm:block"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-full bg-[#40E0D0]/20 flex items-center justify-center text-sm">
                    🔔
                  </div>
                  <p className="text-xs font-semibold text-gray-900">Nouvelle mission</p>
                </div>
                <p className="text-gray-600 text-xs">Chef de rang à Marseille — 16 €/h</p>
              </motion.div>

              <motion.div
                animate={{ y: [0, -10, 0], x: [0, 5, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -right-4 sm:-right-12 bottom-32 w-44 sm:w-52 bg-white rounded-2xl p-4 shadow-xl border border-gray-100 hidden sm:block"
              >
                <p className="text-xs text-gray-500 mb-1">Paiement reçu</p>
                <p className="text-2xl font-extrabold text-[#40E0D0]">432 €</p>
                <p className="text-xs text-gray-400 mt-1">Mission terminée ✓</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AppShowcase;
