import React, { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { steps } from "../data/mockData";

const HowItWorks: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="comment-ca-marche" ref={ref} className="py-20 sm:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#FFA500]/10 text-[#FFA500] text-sm font-semibold mb-4">
            Comment ça marche
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4">
            Trois étapes, zéro friction
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Du profil à la mission rémunérée, AzulStaff simplifie chaque interaction
            entre employeurs et travailleurs.
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center">
          <div className="w-full lg:w-1/2 space-y-4">
            {steps.map((step, i) => (
              <motion.button
                key={step.step}
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.15 }}
                onClick={() => setActiveStep(i)}
                className={`w-full text-left p-5 sm:p-6 rounded-2xl transition-all duration-300 ${
                  activeStep === i
                    ? "bg-gradient-to-r from-[#40E0D0]/10 to-[#00BFFF]/10 border-2 border-[#40E0D0]/30 shadow-lg"
                    : "bg-gray-50 border-2 border-transparent hover:border-gray-200"
                }`}
              >
                <div className="flex items-start gap-4">
                  <span
                    className={`text-2xl sm:text-3xl font-black ${
                      activeStep === i
                        ? "bg-gradient-to-r from-[#40E0D0] to-[#00BFFF] bg-clip-text text-transparent"
                        : "text-gray-300"
                    }`}
                  >
                    {step.step}
                  </span>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-1">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 text-sm sm:text-base">{step.description}</p>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>

          <div className="w-full lg:w-1/2 relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, scale: 0.9, rotateY: 10 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                exit={{ opacity: 0, scale: 0.9, rotateY: -10 }}
                transition={{ duration: 0.5 }}
                className="relative rounded-3xl overflow-hidden shadow-2xl shadow-[#40E0D0]/20 aspect-[4/3]"
              >
                <img
                  src={steps[activeStep].image}
                  alt={steps[activeStep].title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#002244]/60 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="inline-block px-3 py-1 bg-[#40E0D0] text-white text-xs font-bold rounded-full mb-2">
                    Étape {steps[activeStep].step}
                  </span>
                  <h4 className="text-white text-xl sm:text-2xl font-bold">
                    {steps[activeStep].title}
                  </h4>
                </div>
              </motion.div>
            </AnimatePresence>

            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -top-6 -right-6 w-24 h-24 border-2 border-dashed border-[#40E0D0]/30 rounded-full hidden sm:block"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
