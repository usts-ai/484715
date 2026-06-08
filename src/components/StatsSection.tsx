import React, { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { stats, sectors } from "../data/mockData";

const AnimatedNumber: React.FC<{
  value: number;
  suffix: string;
  decimals?: number;
  isInView: boolean;
}> = ({ value, suffix, decimals = 0, isInView }) => {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000;
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      start = value * eased;
      setDisplay(start);
      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [isInView, value]);

  const formatted =
    decimals > 0 ? display.toFixed(decimals) : Math.floor(display).toLocaleString("fr-FR");

  return (
    <span>
      {formatted}
      {suffix}
    </span>
  );
};

const StatsSection: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section ref={ref} className="py-20 sm:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#002244] via-[#004466] to-[#006688]" />
      <div className="absolute inset-0 opacity-30">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 50%, #40E0D0 0%, transparent 50%), radial-gradient(circle at 80% 50%, #FFA500 0%, transparent 50%)",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4">
            Des chiffres qui parlent
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            La confiance de milliers de professionnels à travers la Méditerranée
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-16">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="text-center p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10"
            >
              <p className="text-3xl sm:text-4xl lg:text-5xl font-extrabold bg-gradient-to-r from-[#40E0D0] to-[#FFA500] bg-clip-text text-transparent mb-2">
                <AnimatedNumber
                  value={stat.value}
                  suffix={stat.suffix}
                  decimals={stat.decimals}
                  isInView={isInView}
                />
              </p>
              <p className="text-white/70 text-sm sm:text-base font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {sectors.map((sector, i) => (
            <motion.div
              key={sector.name}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.4 + i * 0.1 }}
              className="relative group"
            >
              <div
                className="p-5 sm:p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 text-center transition-all group-hover:bg-white/10"
              >
                <div
                  className="w-3 h-3 rounded-full mx-auto mb-3"
                  style={{ backgroundColor: sector.color }}
                />
                <p className="text-white font-bold text-lg sm:text-xl mb-1">{sector.name}</p>
                <p className="text-white/60 text-sm">{sector.count} missions</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
