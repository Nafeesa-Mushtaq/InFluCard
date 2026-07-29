"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

import { Icon } from "@/components/ui/Icon";
import { faqs } from "@/lib/content";

import styles from "./faqs.module.css";

export function FaqAccordion() {
  // One open row at a time, keyed "<section>-<question>" like the original.
  const [openIndex, setOpenIndex] = useState<string | null>(null);

  const toggle = (index: string) =>
    setOpenIndex(openIndex === index ? null : index);

  return (
    <div className={styles.faqs}>
      <div className={styles.header}>
        <h1 className={styles.title}>
          <span className={styles.titleAccent}>{faqs.hero.title}</span>
        </h1>
        <p className={styles.subtitle}>{faqs.hero.body}</p>
      </div>

      <div className={styles.accordionContainer}>
        {faqs.sections.map((section, sectionIndex) => (
          <div key={section.title} className={styles.accordionSection}>
            <h2 className={styles.sectionTitle}>
              <Icon name={section.icon} className={styles.sectionIcon} />
              {section.title}
            </h2>

            {section.faqs.map((faq, faqIndex) => {
              const combinedIndex = `${sectionIndex}-${faqIndex}`;
              const isOpen = openIndex === combinedIndex;
              const panelId = `faq-panel-${combinedIndex}`;
              const buttonId = `faq-button-${combinedIndex}`;

              return (
                <div
                  key={faq.question}
                  className={`${styles.faqItem} ${isOpen ? styles.open : ""}`}
                >
                  <button
                    type="button"
                    id={buttonId}
                    className={styles.faqQuestion}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(combinedIndex)}
                  >
                    {faq.question}
                    <ChevronDown
                      aria-hidden
                      className={`${styles.arrowIcon} ${isOpen ? styles.rotate : ""}`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        key="answer"
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className={styles.faqAnswerWrapper}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <div className={styles.faqAnswer}>
                          <p>{faq.answer}</p>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
