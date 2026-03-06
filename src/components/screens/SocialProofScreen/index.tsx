"use client";

import { motion } from "framer-motion";
import { resolveText } from "@/lib/gender-utils";
import type { Gender } from "@/lib/types";
import styles from "./SocialProofScreen.module.css";

interface SocialProofScreenProps {
    gender: Gender | null;
    onContinue: () => void;
}

const TESTIMONIALS = [
    {
        name: "Rafael M.",
        age: 28,
        result: "Em 5 semanas minha pele mudou completamente e aprendi a definir o maxilar.",
        stars: 5,
    },
    {
        name: "Caio S.",
        age: 32,
        result: "Nunca tinha me preocupado com aparência. Agora tenho uma rotina e os resultados são absurdos.",
        stars: 5,
    },
    {
        name: "Marcos T.",
        age: 24,
        result: "O protocolo de corte + sobrancelha mudou como as pessoas me veem em reuniões.",
        stars: 5,
    },
];

const STATS = [
    { value: "+5.200", label: "{m:homens|f:pessoas} transformados" },
    { value: "91%", label: "veem resultados em até 4 semanas" },
    { value: "4.9★", label: "avaliação média dos alunos" },
];

export default function SocialProofScreen({ gender, onContinue }: SocialProofScreenProps) {
    return (
        <div className={styles.wrapper}>
            <motion.div
                className={styles.header}
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <h2 className={styles.title}>Resultados reais.</h2>
                <p className={styles.subtitle}>
                    {resolveText(
                        "Mais de 5.200 {m:homens|f:pessoas} já seguiram o protocolo e viram sua aparência mudar.",
                        gender
                    )}
                </p>
            </motion.div>

            {/* Stats */}
            <motion.div
                className={styles.stats}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
            >
                {STATS.map((stat, idx) => (
                    <div key={idx} className={styles.statItem}>
                        <span className={styles.statValue}>{stat.value}</span>
                        <span className={styles.statLabel}>{resolveText(stat.label, gender)}</span>
                    </div>
                ))}
            </motion.div>

            {/* Testimonials */}
            <div className={styles.testimonials}>
                {TESTIMONIALS.map((t, idx) => (
                    <motion.div
                        key={idx}
                        className={styles.testimonialCard}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 + idx * 0.12 }}
                    >
                        <div className={styles.testimonialHeader}>
                            <div className={styles.avatar}>
                                {t.name.charAt(0)}
                            </div>
                            <div className={styles.testimonialMeta}>
                                <span className={styles.testimonialName}>{t.name}</span>
                                <span className={styles.testimonialAge}>{t.age} anos</span>
                            </div>
                            <div className={styles.stars}>
                                {"★".repeat(t.stars)}
                            </div>
                        </div>
                        <p className={styles.testimonialText}>&ldquo;{t.result}&rdquo;</p>
                    </motion.div>
                ))}
            </div>

            <motion.button
                className="btn btn-advance"
                onClick={onContinue}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                whileTap={{ scale: 0.98 }}
            >
                Ver meu protocolo personalizado
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
            </motion.button>
        </div>
    );
}
