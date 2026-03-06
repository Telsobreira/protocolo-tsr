"use client";

import { motion } from "framer-motion";
import styles from "./IntroScreen.module.css";

interface IntroScreenProps {
    onStart: () => void;
}

export default function IntroScreen({ onStart }: IntroScreenProps) {
    return (
        <motion.div
            className={styles.wrapper}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
        >
            {/* Badge */}
            <motion.div
                className={styles.badge}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.4 }}
            >
                <span className={styles.badgeDot} />
                DIAGNÓSTICO GRATUITO
            </motion.div>

            {/* Headline */}
            <motion.h1
                className={styles.headline}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
            >
                Descubra o que está travando a definição{" "}
                <span className={styles.highlight}>do seu rosto</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
                className={styles.subtitle}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.5 }}
            >
                Faça o diagnóstico gratuito e receba um plano personalizado para
                transformar sua estrutura facial.
            </motion.p>

            {/* CTA */}
            <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.5 }}
            >
                <button
                    id="quiz-start-btn"
                    className={`btn btn-primary ${styles.ctaBtn}`}
                    onClick={onStart}
                >
                    Começar meu diagnóstico
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                </button>
            </motion.div>

            {/* Social Proof */}
            <motion.div
                className={styles.socialProof}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.85, duration: 0.5 }}
            >
                <div className={styles.avatars}>
                    {["H", "M", "R", "G", "L"].map((letter, i) => (
                        <div key={i} className={styles.avatar} style={{ zIndex: 5 - i }}>
                            {letter}
                        </div>
                    ))}
                </div>
                <p className={styles.socialProofText}>
                    <strong>+5.000 pessoas</strong> já fizeram esse diagnóstico
                </p>
            </motion.div>
        </motion.div>
    );
}
