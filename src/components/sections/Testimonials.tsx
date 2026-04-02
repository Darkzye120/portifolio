"use client";

import { motion } from "framer-motion";
import styles from "./Testimonials.module.css";
import { Quote, Star } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Mariana Silva",
      role: "Diretora de Operações",
      company: "Logix Entrega S.A.",
      text: "A DevNexus superou todas as nossas expectativas. O sistema de gestão que desenvolveram reduziu nossos custos operacionais em 30% no primeiro semestre.",
      rating: 5,
    },
    {
      name: "Ricardo Oliveira",
      role: "Fundador",
      company: "TechFlow Solutions",
      text: "Trabalhar com a equipe foi sensacional. Código limpo, entrega pontual e um entendimento profundo do nosso modelo de negócio.",
      rating: 5,
    },
    {
      name: "Ana Costa",
      role: "Gerente de T.I.",
      company: "Global Retail",
      text: "A integração de APIs que eles realizaram foi impecável. Hoje nossos sistemas conversam em tempo real sem falhas.",
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="section-padding" style={{ backgroundColor: "var(--color-surface)" }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={styles.header}
        >
          <h2 className={styles.sectionTitle}>O que dizem nossos <span>Clientes</span></h2>
          <p className={styles.sectionSubtitle}>
            A satisfação de quem já transformou seus processos com nossas soluções digitais.
          </p>
        </motion.div>

        <div className={styles.grid}>
          {testimonials.map((t, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={styles.testimonialCard}
            >
              <div className={styles.rating}>
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={16} fill="var(--color-accent)" color="var(--color-accent)" />
                ))}
              </div>
              <Quote className={styles.quoteIcon} size={40} />
              <p className={styles.text}>&quot;{t.text}&quot;</p>
              <div className={styles.footer}>
                <div className={styles.info}>
                  <strong>{t.name}</strong>
                  <span>{t.role}, {t.company}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
