import React from "react";
import { motion } from "framer-motion";
import { footerLinks, socialLinks } from "../data/mockData";

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#002244] text-white relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#40E0D0] to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 mb-12">
          <div className="sm:col-span-2 lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-6"
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#40E0D0] to-[#00BFFF] flex items-center justify-center">
                  <span className="text-white font-bold">AZ</span>
                </div>
                <span className="font-bold text-xl">
                  Azul<span className="text-[#40E0D0]">Staff</span>
                </span>
              </div>
              <p className="text-white/60 leading-relaxed max-w-sm">
                La plateforme de mise en relation qui connecte employeurs et travailleurs
                qualifiés dans le tourisme, l&apos;hôtellerie, la restauration et
                l&apos;événementiel.
              </p>
            </motion.div>

            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  whileHover={{ scale: 1.15, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-xs font-bold text-white/70 hover:bg-[#40E0D0]/20 hover:text-[#40E0D0] hover:border-[#40E0D0]/30 transition-colors"
                  aria-label={social.name}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h4 className="font-bold text-sm uppercase tracking-wider text-[#40E0D0] mb-4">
                {category === "produit"
                  ? "Produit"
                  : category === "entreprise"
                  ? "Entreprise"
                  : "Légal"}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <motion.a
                      href={link.href}
                      whileHover={{ x: 5, color: "#40E0D0" }}
                      className="text-white/60 text-sm hover:text-[#40E0D0] transition-colors inline-block"
                    >
                      {link.label}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            © 2026 AzulStaff. Tous droits réservés.
          </p>
          <div className="flex items-center gap-2 text-white/40 text-sm">
            <span className="w-2 h-2 rounded-full bg-[#40E0D0] animate-pulse" />
            Plateforme sécurisée SSL/TLS
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
