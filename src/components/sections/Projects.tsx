"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import styles from "./Projects.module.css";
import { ArrowUpRight } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "ERP Logística Pro",
      category: "Sistema Customizado",
      description: "Sistema completo de gestão logística com rastreamento em tempo real e relatórios inteligentes.",
      tech: ["React", "Node.js", "PostgreSQL", "Google Maps API"],
      result: "Aumento de 40% na eficiência operacional.",
      image: "https://images.unsplash.com/photo-1586769852044-692d6e3703f0?auto=format&fit=crop&q=80&w=800",
    },
    {
      title: "FinTech Dashboard",
      category: "Aplicação Web",
      description: "Plataforma financeira de alto desempenho para análise de investimentos e gestão de riscos.",
      tech: ["Next.js", "TypeScript", "Chart.js", "Firebase"],
      result: "Redução de 25% no tempo de análise financeira.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
    },
    {
      title: "AutoSync API",
      category: "Integração / API",
      description: "Camada de abstração e sincronização entre CRMs e plataformas de e-commerce legadas.",
      tech: ["Node.js", "Express", "Redis", "Webhooks"],
      result: "Sincronização de dados em milissegundos.",
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc51?auto=format&fit=crop&q=80&w=800",
    },
  ];

  return (
    <section id="projects" className="section-padding">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={styles.header}
        >
          <h2 className={styles.sectionTitle}>Portfólio de <span>Sucesso</span></h2>
          <p className={styles.sectionSubtitle}>
            Alguns dos projetos que entregamos e que geraram impacto real nos negócios de nossos clientes.
          </p>
        </motion.div>

        <div className={styles.grid}>
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={styles.projectCard}
            >
              <div className={styles.imageContainer}>
                <Image 
                  src={project.image} 
                  alt={project.title} 
                  fill
                  className={styles.projectImage} 
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className={styles.overlay}>
                  <div className={styles.overlayTech}>
                    {project.tech.map((t) => (
                      <span key={t} className={styles.techBadge}>{t}</span>
                    ))}
                  </div>
                </div>
              </div>
              <div className={styles.projectContent}>
                <div className={styles.projectHeader}>
                  <span className={styles.category}>{project.category}</span>
                  <h3>{project.title}</h3>
                </div>
                <p className={styles.description}>{project.description}</p>
                <div className={styles.result}>
                  <strong>Resultado:</strong> {project.result}
                </div>
                <button className={styles.viewBtn}>
                  Ver Detalhes <ArrowUpRight size={18} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
