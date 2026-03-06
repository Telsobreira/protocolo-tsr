"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { resolveText } from "@/lib/gender-utils";
import type { Gender, ValidationScreenData } from "@/lib/types";
import styles from "./ValidationScreen.module.css";

interface ValidationScreenProps {
    data: ValidationScreenData;
    gender: Gender | null;
    autoAdvanceMs: number;
    onComplete: () => void;
}

const ICONS = {
    scan: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2" />
            <rect x="7" y="7" width="10" height="10" rx="1" />
        </svg>
    ),
    check: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
    ),
    camera: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
            <circle cx="12" cy="13" r="4" />
        </svg>
    ),
    lung: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2 L12 8" />
            <path d="M12 8 C12 8 8 9 6 12 C4 15 4 18 5 20 C6 21.5 8 22 9 21 C10 20 10 18 10 16 L10 10" />
            <path d="M12 8 C12 8 16 9 18 12 C20 15 20 18 19 20 C18 21.5 16 22 15 21 C14 20 14 18 14 16 L14 10" />
        </svg>
    ),
    tongue: (
        <span style={{ fontSize: '2rem', lineHeight: 1 }}>👅</span>
    ),
    muscle: (
        <span style={{ fontSize: '2rem', lineHeight: 1 }}>💪</span>
    ),
};

export default function ValidationScreen({ data, gender, autoAdvanceMs, onComplete }: ValidationScreenProps) {
    const title = resolveText(data.title, gender);
    const body = resolveText(data.body, gender);
    const stat = data.stat ? resolveText(data.stat, gender) : null;
    const hasButton = Boolean(data.buttonLabel);

    // Auto-advance só quando não há botão manual
    useEffect(() => {
        if (hasButton) return;
        const t = setTimeout(onComplete, autoAdvanceMs);
        return () => clearTimeout(t);
    }, [autoAdvanceMs, onComplete, hasButton]);

    const progress = autoAdvanceMs / 1000;

    return (
        <div className={styles.wrapper}>
            <motion.div
                className={styles.iconWrapper}
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
            >
                {ICONS[data.icon]}
            </motion.div>

            <motion.div
                className={styles.content}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.4 }}
            >
                <h2 className={styles.title}>{title}</h2>
                <p className={styles.body}>{body}</p>

                {stat && (
                    <div className={styles.statBox}>
                        <span className={styles.statText}>{stat}</span>
                    </div>
                )}
            </motion.div>

            {hasButton ? (
                <motion.button
                    className={`btn btn-advance ${styles.continueBtn}`}
                    onClick={onComplete}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    whileTap={{ scale: 0.98 }}
                >
                    {data.buttonLabel}
                </motion.button>
            ) : (
                <div className={styles.progressTrack}>
                    <motion.div
                        className={styles.progressBar}
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: progress, ease: "linear" }}
                    />
                </div>
            )}
        </div>
    );
}
