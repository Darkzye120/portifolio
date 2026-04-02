"use client";

import { motion } from "framer-motion";
import styles from "./About.module.css";
import { Target, Eye, ShieldCheck, Zap, Layers, BarChart3 } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: <Target size={32} />,
      title: "Missão",
      description: "Transformar desafios de negócios em vantagens competitivas através de tecnologia de ponta.",
    },
    {
      icon: <Eye size={32} />,
      title: "Visão",
      description: "Ser a maior referência em desenvolvimento de sistemas personalizados e inovação digital.",
    },
    {
      icon: <ShieldCheck size={32} />,
      title: "Valores",
      description: "Ética, transparência, excelência técnica e compromisso total com o sucesso do cliente.",
    },
  ];

  const differentials = [
    {
      icon: <Zap size={24} />,
      title: "Alta Performance",
      description: "Sistemas leves, rápidos e otimizados para máxima produtividade.",
    },
    {
      icon: <Layers size={24} />,
      title: "Escalabilidade",
      description: "Código preparado para crescer junto com seu negócio, sem gargalos.",
    },
    {
      icon: <BarChart3 size={24} />,
      title: "Foco em Resultado",
      description: "Nosso objetivo é gerar lucro e eficiência para sua empresa.",
    },
  ];

  return (
    <section id="about" className="section-padding">
      <div className="container">
        <div className={styles.grid}>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className={styles.textSide}
          >
            <h2 className={styles.sectionTitle}>
              Compromisso com a <span>Excelência Digital</span>
            </h2>
            <p className={styles.description}>
              Na <strong>DevNexus</strong>, não apenas escrevemos código. Nós construímos ferramentas estratégicas
              que permitem que empresas alcancem novos patamares de eficiência e rentabilidade. 
              Nossa equipe é composta por especialistas focados em entregar valor real através de soluções tecnológicas robustas.
            </p>
            
            <div className={styles.diffGrid}>
              {differentials.map((diff, index) => (
                <div key={index} className={styles.diffItem}>
                  <div className={styles.diffIcon}>{diff.icon}</div>
                  <div>
                    <h3>{diff.title}</h3>
                    <p>{diff.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className={styles.missionCards}
          >
            {values.map((item, index) => (
              <div key={index} className={styles.missionCard}>
                <div className={styles.cardIcon}>{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
