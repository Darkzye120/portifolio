"use client";

import { motion } from "framer-motion";
import styles from "./Contact.module.css";
import { Mail, MessageSquare, Send, Phone } from "lucide-react";

const Contact = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Mensagem enviada com sucesso! Entraremos em contato em breve.");
  };

  return (
    <section id="contact" className="section-padding" style={{ backgroundColor: "var(--color-surface)" }}>
      <div className="container">
        <div className={styles.grid}>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className={styles.infoSide}
          >
            <h2 className={styles.sectionTitle}>Vamos Iniciar seu <span>Projeto?</span></h2>
            <p className={styles.sectionSubtitle}>
              Entre em contato agora para uma consultoria técnica gratuita. Transformamos suas ideias em soluções de alta performance.
            </p>

            <div className={styles.contactMethods}>
              <div className={styles.method}>
                <div className={styles.iconCircle}><Mail size={24} /></div>
                <div>
                  <h4>Email Profissional</h4>
                  <p>contato@devnexus.com.br</p>
                </div>
              </div>
              <div className={styles.method}>
                <div className={styles.iconCircle}><Phone size={24} /></div>
                <div>
                  <h4>Telefone / WhatsApp</h4>
                  <p>+55 (11) 99999-9999</p>
                </div>
              </div>
              <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer" className={styles.whatsappBtn}>
                <MessageSquare size={20} /> Conversar no WhatsApp
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className={styles.formSide}
          >
            <form onSubmit={handleSubmit} className={styles.formText}>
              <div className={styles.inputGroup}>
                <label>Nome Completo</label>
                <input type="text" placeholder="Ex: João Silva" required />
              </div>
              <div className={styles.inputGroup}>
                <label>Email Corporativo</label>
                <input type="email" placeholder="email@empresa.com" required />
              </div>
              <div className={styles.inputGroup}>
                <label>Sua Mensagem</label>
                <textarea rows={5} placeholder="Conte-nos brevemente sobre seu projeto..." required></textarea>
              </div>
              <button type="submit" className={styles.submitBtn}>
                Enviar Mensagem <Send size={18} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
