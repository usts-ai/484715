import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { missions } from "../data/mockData";

const MissionsPreview: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="missions" ref={ref} className="py-20 sm:py-28 bg-[#F8FCFD] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12"
        >
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#00BFFF]/10 text-[#00BFFF] text-sm font-semibold mb-4">
              Missions disponibles
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900">
              Opportunités en direct
            </h2>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="self-start sm:self-auto px-6 py-3 bg-gradient-to-r from-[#40E0D0] to-[#00BFFF] text-white font-semibold rounded-xl shadow-lg shadow-[#40E0D0]/30"
          >
            Voir toutes les missions
          </motion.button>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {missions.map((mission, i) => (
            <motion.article
              key={mission.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="group bg-white rounded-3xl overflow-hidden shadow-lg shadow-gray-100 border border-gray-100"
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={mission.image}
                  alt={mission.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                {mission.urgent && (
                  <span className="absolute top-3 left-3 px-3 py-1 bg-[#FFA500] text-white text-xs font-bold rounded-full">
                    Urgent
                  </span>
                )}
                <span className="absolute top-3 right-3 px-3 py-1 bg-white/90 backdrop-blur-sm text-[#00BFFF] text-xs font-bold rounded-full">
                  {mission.sector}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-gray-900 text-lg mb-1 group-hover:text-[#00BFFF] transition-colors">
                  {mission.title}
                </h3>
                <p className="text-gray-500 text-sm mb-3">{mission.company}</p>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">📍 {mission.location}</span>
                </div>
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                  <div>
                    <p className="text-[#FFA500] font-bold text-lg">{mission.rate}</p>
                    <p className="text-gray-400 text-xs">{mission.duration}</p>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="px-4 py-2 bg-[#40E0D0]/10 text-[#00BFFF] font-semibold text-sm rounded-xl hover:bg-[#40E0D0]/20 transition-colors"
                  >
                    Postuler
                  </motion.button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MissionsPreview;
