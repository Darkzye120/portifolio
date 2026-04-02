"use client";

import { motion } from "framer-motion";
import styles from "./Services.module.css";
import { Monitor, Code2, Share2, Cog, Globe, Smartphone } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: <Monitor size={40} />,
      title: "Sistemas Personalizados",
      description: "Desenvolvimento de ERPs, CRMs e dashboards sob medida para a gestão do seu negócio.",
    },
    {
      icon: <Globe size={40} />,
      title: "Aplicações Web",
      description: "Plataformas web modernas, rápidas e responsivas para qualquer dispositivo.",
    },
    {
      icon: <Share2 size={40} />,
      title: "APIs e Integrações",
      description: "Conectamos seus sistemas com APIs externas e garantimos o fluxo de dados seguro.",
    },
    {
      icon: <Cog size={40} />,
      title: "Automação de Processos",
      description: "Elimine tarefas repetitivas e aumente a produtividade com automações inteligentes.",
    },
    {
      icon: <Code2 size={40} />,
      title: "Consultoria Técnica",
      description: "Arquitetura de software e escolha das melhores tecnologias para seu projeto.",
    },
    {
      icon: <Smartphone size={40} />,
      title: "Web Apps Progressivos",
      description: "Experiência de app nativo direto no navegador do celular.",
    },
  ];

  return (
    <section id="services" className="section-padding" style={{ backgroundColor: "var(--color-surface)" }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={styles.header}
        >
          <h2 className={styles.title}>Nossos <span>Serviços</span></h2>
          <p className={styles.subtitle}>
            Oferecemos soluções tecnológicas completas para transformar as necessidades da sua empresa em realidade digital.
          </p>
        </motion.div>

        <div className={styles.grid}>
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={styles.card}
            >
              <div className={styles.icon}>{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <div className={styles.cardGlow}></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
