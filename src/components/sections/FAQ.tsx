"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./FAQ.module.css";
import { Plus, Minus } from "lucide-react";

const FAQItem = ({ question, answer }: { question: string; answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={styles.item} onClick={() => setIsOpen(!isOpen)}>
      <div className={styles.question}>
        <h3>{question}</h3>
        {isOpen ? <Minus size={20} /> : <Plus size={20} />}
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className={styles.answer}
          >
            <p>{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQ = () => {
  const faqs = [
    {
      question: "Qual é o tempo médio de entrega de um sistema?",
      answer: "O tempo varia de acordo com a complexidade, mas projetos típicos levam entre 4 a 12 semanas para a primeira versão estável (MVP).",
    },
    {
      question: "Vocês oferecem suporte após a entrega do projeto?",
      answer: "Sim, oferecemos suporte contínuo e planos de manutenção para garantir que seu sistema esteja sempre atualizado e performático.",
    },
    {
      question: "O código do sistema pertence a mim?",
      answer: "Sim, após a conclusão e quitação do projeto, todos os direitos do código-fonte são transferidos legalmente para sua empresa.",
    },
    {
      question: "Quais tecnologias vocês utilizam?",
      answer: "Trabalhamos com o que há de mais moderno: React, Next.js, Node.js, e tecnologias de nuvem como AWS e Google Cloud, garantindo escalabilidade.",
    },
    {
      question: "Como funciona o processo de orçamento?",
      answer: "Após o contato inicial, realizamos uma reunião de diagnóstico para entender suas dores e então enviamos uma proposta técnica detalhada sem custo.",
    },
  ];

  return (
    <section id="faq" className="section-padding">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={styles.header}
        >
          <h2 className={styles.sectionTitle}>Perguntas <span>Frequentes</span></h2>
          <p className={styles.sectionSubtitle}>
            Tire suas principais dúvidas sobre como trabalhamos para impulsionar seu negócio.
          </p>
        </motion.div>

        <div className={styles.grid}>
          {faqs.map((faq, index) => (
            <FAQItem key={index} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
