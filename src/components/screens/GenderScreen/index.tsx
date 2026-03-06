"use client";

import { motion } from "framer-motion";
import type { Gender } from "@/lib/types";
import styles from "./GenderScreen.module.css";

interface GenderScreenProps {
    onSelect: (gender: Gender) => void;
}

const OPTIONS: { gender: Gender; label: string; sub: string; icon: string }[] = [
    { gender: "male", label: "Masculino", sub: "Protocolo para homens", icon: "♂" },
    { gender: "female", label: "Feminino", sub: "Protocolo para mulheres", icon: "♀" },
];

export default function GenderScreen({ onSelect }: GenderScreenProps) {
    return (
        <div className={styles.wrapper}>
            <motion.div
                className={styles.header}
                initial={{ opacity: 0, y: -16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <h1 className={styles.title}>Diagnóstico Facial</h1>
                <p className={styles.subtitle}>
                    Vamos personalizar seu protocolo. Primeiro, nos diga com qual gênero você se identifica.
                </p>
            </motion.div>

            <div className={styles.cards}>
                {OPTIONS.map((opt, idx) => (
                    <motion.button
                        key={opt.gender}
                        className={styles.card}
                        onClick={() => onSelect(opt.gender)}
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 + idx * 0.1, duration: 0.4 }}
                        whileHover={{ scale: 1.02, borderColor: "var(--color-sage)" }}
                        whileTap={{ scale: 0.97 }}
                    >
                        <span className={styles.icon}>{opt.icon}</span>
                        <span className={styles.label}>{opt.label}</span>
                        <span className={styles.sub}>{opt.sub}</span>
                    </motion.button>
                ))}
            </div>

            <motion.p
                className={styles.legal}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
            >
                Suas respostas são usadas apenas para personalizar o diagnóstico.
            </motion.p>
        </div>
    );
}
