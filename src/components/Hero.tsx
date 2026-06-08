import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const Hero: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const words = ["Connectez", "talents", "et", "opportunités"];

  return (
    <section
      id="accueil"
      ref={ref}
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      <motion.div style={{ y }} className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&h=1080&fit=crop"
          alt="Hôtel de luxe"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#002244]/90 via-[#00BFFF]/40 to-[#40E0D0]/60" />
      </motion.div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white/10 backdrop-blur-sm"
            style={{
              width: 60 + i * 30,
              height: 60 + i * 30,
              left: `${10 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, 15, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <motion.div style={{ opacity }} className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-[#40E0D0] animate-pulse" />
              <span className="text-white/90 text-sm font-medium">
                Application mobile de mise en relation
              </span>
            </motion.div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white leading-tight mb-6">
              {words.map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.6 }}
                  className={`inline-block mr-2 sm:mr-3 ${
                    i === 1 || i === 3
                      ? "bg-gradient-to-r from-[#40E0D0] via-[#FFA500] to-[#DEB887] bg-clip-text text-transparent"
                      : ""
                  }`}
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="text-lg sm:text-xl text-white/80 max-w-xl mb-8 leading-relaxed"
            >
              AzulStaff relie employeurs et travailleurs qualifiés dans le tourisme,
              l&apos;hôtellerie, la restauration et l&apos;événementiel. Missions
              temporaires, paiements sécurisés, tout en un.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 20px 60px rgba(64,224,208,0.5)" }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-[#40E0D0] to-[#00BFFF] text-white font-bold rounded-2xl shadow-2xl shadow-[#40E0D0]/40 text-base sm:text-lg"
              >
                Commencer gratuitement
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.2)" }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/30 text-white font-bold rounded-2xl text-base sm:text-lg"
              >
                Voir la démo
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1 }}
              className="flex items-center gap-6 mt-10"
            >
              <div className="flex -space-x-3">
                {[
                  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=80&h=80&fit=crop",
                  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop",
                  "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=80&h=80&fit=crop",
                  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop",
                ].map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt=""
                    className="w-10 h-10 rounded-full border-2 border-white object-cover"
                  />
                ))}
              </div>
              <div>
                <p className="text-white font-bold text-sm sm:text-base">12 500+ membres</p>
                <p className="text-white/60 text-xs sm:text-sm">Rejoignez la communauté</p>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 60, rotateY: -15 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="hidden lg:flex justify-center perspective-1000"
          >
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
            >
              <div className="w-72 h-[580px] bg-gray-900 rounded-[3rem] p-3 shadow-2xl shadow-black/50 border border-gray-700">
                <div className="w-full h-full bg-gradient-to-b from-[#0a1628] to-[#1a3a5c] rounded-[2.5rem] overflow-hidden relative">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-7 bg-gray-900 rounded-b-2xl z-10" />
                  <div className="p-5 pt-10">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <p className="text-white/60 text-xs">Bonjour,</p>
                        <p className="text-white font-bold">Sophie M.</p>
                      </div>
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#40E0D0] to-[#00BFFF] flex items-center justify-center text-white text-xs font-bold">
                        SM
                      </div>
                    </div>
                    <div className="bg-gradient-to-r from-[#40E0D0]/20 to-[#00BFFF]/20 rounded-2xl p-4 mb-4 border border-[#40E0D0]/30">
                      <p className="text-[#40E0D0] text-xs font-semibold mb-1">3 nouvelles missions</p>
                      <p className="text-white text-sm">Près de Nice</p>
                    </div>
                    {["Serveur événementiel", "Chef de rang", "Guide touristique"].map(
                      (mission, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 1.2 + i * 0.2 }}
                          className="bg-white/5 rounded-xl p-3 mb-3 border border-white/10"
                        >
                          <p className="text-white text-sm font-medium">{mission}</p>
                          <p className="text-[#FFA500] text-xs mt-1">
                            {16 + i * 2} €/h · {i + 1}j
                          </p>
                        </motion.div>
                      )
                    )}
                  </div>
                </div>
              </div>
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute -top-4 -right-4 w-16 h-16 bg-[#FFA500] rounded-2xl flex items-center justify-center shadow-lg shadow-[#FFA500]/40"
              >
                <span className="text-white font-bold text-lg">13%</span>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center pt-2"
          >
            <div className="w-1 h-2 bg-white/60 rounded-full" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
