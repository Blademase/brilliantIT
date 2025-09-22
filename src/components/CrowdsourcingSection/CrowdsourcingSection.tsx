"use client";

import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import styles from "./CrowdsourcingSection.module.scss";

const bgUrl = "/hero-2.png";

export default function CrowdsourcingSection() {
  return (
    <section className={styles.section}>
      <img
        src="/images/crowdBlur.png"
        className={styles.crowdBlur}
        alt="blur"
      />
      <img src="/images/crowPlanet.png" className={styles.crowdPlanet} />

      <div
        className={styles.bg}
        style={{ backgroundImage: `url(${bgUrl})` }}
        aria-hidden
      />
      <div className={styles.overlay} aria-hidden />
      <div className={styles.container}>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7 }}
          className={styles.title}
        >
          Crowdsourcing our collective intelligence to build the best AI
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className={styles.lead}
        >
          Open source AI has been lagging behind the likes of Google and OpenAI
          by billions of dollars.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className={styles.text}
        >
          Salt aims to solve that by rewarding open source developers who
          contribute to the democratization of AI. We run competitions between
          AI models to find and reward the best AI models. As a result, our
          users will be able to access the latest cutting edge AI models.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className={styles.ctaWrap}
        >
          <Button className={styles.cta} variant="secondary">
            Use The Cutting Edge AI
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
