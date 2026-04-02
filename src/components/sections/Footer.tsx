"use client";

import styles from "./Footer.module.css";
import { Users, Camera, MessageCircle, Code, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.brandSide}>
            <a href="#home" className={styles.logo}>
              Dev<span>Nexus</span>
            </a>
            <p className={styles.tagline}>
              Especialistas em transformar ideias complexas em sistemas digitais de alto impacto. 
              Sua parceira estratégica em tecnologia.
            </p>
            <div className={styles.socials}>
              <a href="#" aria-label="LinkedIn"><Users size={20} /></a>
              <a href="#" aria-label="Instagram"><Camera size={20} /></a>
              <a href="#" aria-label="Twitter"><MessageCircle size={20} /></a>
              <a href="#" aria-label="Github"><Code size={20} /></a>
            </div>
          </div>

          <div className={styles.linksSide}>
            <div className={styles.linkColumn}>
              <h4>Empresa</h4>
              <ul>
                <li><a href="#about">Quem Somos</a></li>
                <li><a href="#services">Serviços</a></li>
                <li><a href="#projects">Portfólio</a></li>
                <li><a href="#testimonials">Depoimentos</a></li>
              </ul>
            </div>
            <div className={styles.linkColumn}>
              <h4>Suporte</h4>
              <ul>
                <li><a href="#faq">FAQ</a></li>
                <li><a href="#contact">Contato</a></li>
                <li><a href="#">Privacidade</a></li>
                <li><a href="#">Termos de Uso</a></li>
              </ul>
            </div>
            <div className={styles.linkColumn}>
              <h4>Contato</h4>
              <ul className={styles.contactList}>
                <li><Mail size={16} /> <span>contato@devnexus.com.br</span></li>
                <li><Phone size={16} /> <span>+55 (11) 99999-9999</span></li>
                <li><MapPin size={16} /> <span>São Paulo, SP - Brasil</span></li>
              </ul>
            </div>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <p>© {currentYear} DevNexus Soluções Digitais. Todos os direitos reservados.</p>
          <p>Desenvolvido com <span className={styles.heart}>❤</span> por especialistas.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
