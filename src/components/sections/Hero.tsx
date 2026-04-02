"use client";

import { motion } from "framer-motion";
import styles from "./Hero.module.css";
import { ArrowRight, ChevronRight } from "lucide-react";

const Hero = () => {
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.backgroundGlow}></div>
      <div className="container">
        <div className={styles.content}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className={styles.badge}
          >
            Sistemas e Aplicações Web Profissionais
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className={styles.title}
          >
            Soluções Digitais <span>Sob Medida</span> para Impulsionar seu Negócio
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className={styles.subtitle}
          >
            Desenvolvemos sistemas, aplicações web e automações que transformam tecnologia em lucro.
            Foco em performance, escalabilidade e resultados reais.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className={styles.actions}
          >
            <a href="#contact" className={styles.primaryBtn}>
              Solicitar Orçamento <ArrowRight size={20} />
            </a>
            <a href="#projects" className={styles.secondaryBtn}>
              Ver Projetos <ChevronRight size={20} />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
