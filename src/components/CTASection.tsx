import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

const CTASection: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-20 sm:py-28 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl sm:rounded-[2.5rem] overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#40E0D0] via-[#00BFFF] to-[#FFA500]" />
          <div className="absolute inset-0 opacity-20">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `url("https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200&h=600&fit=crop")`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
          </div>

          <div className="absolute inset-0 overflow-hidden">
            {[...Array(4)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-32 h-32 border border-white/20 rounded-full"
                style={{
                  left: `${20 + i * 20}%`,
                  top: `${10 + (i % 2) * 40}%`,
                }}
                animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.1, 0.3] }}
                transition={{ duration: 4 + i, repeat: Infinity }}
              />
            ))}
          </div>

          <div className="relative z-10 px-6 sm:px-12 lg:px-20 py-16 sm:py-20 text-center">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-6"
            >
              Prêt à transformer votre façon de travailler ?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="text-white/90 text-lg sm:text-xl max-w-2xl mx-auto mb-10"
            >
              Rejoignez des milliers de professionnels qui ont déjà choisi AzulStaff pour
              leurs missions temporaires dans le tourisme et l&apos;hôtellerie.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(0,0,0,0.2)" }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white text-[#00BFFF] font-bold rounded-2xl text-lg shadow-xl"
              >
                Créer un compte employeur
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.3)" }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white/20 backdrop-blur-md border-2 border-white text-white font-bold rounded-2xl text-lg"
              >
                Devenir travailleur
              </motion.button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
