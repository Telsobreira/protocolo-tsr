"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import type { ResultProfile } from "@/lib/types";
import styles from "./ResultScreen.module.css";

interface ResultScreenProps {
    result: ResultProfile;
    leadName: string;
}

const profileColors: Record<string, string> = {
    A: "#E02020",
    B: "#E06020",
    C: "#20A0E0",
    D: "#A020E0",
};

const profileLabels: Record<string, string> = {
    A: "Potencial Travado",
    B: "Esforço sem Direção",
    C: "Próximo Nível",
    D: "Cético mas Curioso",
};

declare global {
    interface Window {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        fbq?: (...args: any[]) => void;
    }
}

export default function ResultScreen({ result, leadName }: ResultScreenProps) {
    const accentColor = profileColors[result.id];

    useEffect(() => {
        // Fire Meta Pixel Lead event with result segmentation
        if (typeof window !== "undefined" && window.fbq) {
            window.fbq("track", "Lead", {
                content_name: "Diagnóstico TSR",
                content_category: `Perfil ${result.id} - ${profileLabels[result.id]}`,
            });
        }
    }, [result.id]);

    return (
        <motion.div
            className={styles.wrapper}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
        >
            {/* Profile Badge */}
            <div className={styles.profileBadge} style={{ color: accentColor, borderColor: `${accentColor}40`, background: `${accentColor}15` }}>
                <span className={styles.profileId}>PERFIL {result.id}</span>
                <span className={styles.profileDivider}>·</span>
                <span className={styles.profileLabel}>{profileLabels[result.id]}</span>
            </div>

            {/* Name Greeting */}
            {leadName && (
                <motion.p
                    className={styles.greeting}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                >
                    {leadName.split(" ")[0]}, aqui está seu diagnóstico:
                </motion.p>
            )}

            {/* Result Card */}
            <motion.div
                className={styles.resultCard}
                style={{ borderColor: `${accentColor}40` }}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.5 }}
            >
                {/* Accent line */}
                <div className={styles.cardAccent} style={{ background: accentColor }} />

                <h1 className={styles.resultTitle}>{result.title}</h1>

                <div className={styles.divider} />

                <p className={styles.resultBody}>{result.body}</p>
            </motion.div>

            {/* Guarantee badge — only for profile D */}
            {result.id === "D" && (
                <motion.div
                    className={styles.guarantee}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 }}
                >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    </svg>
                    <span>Garantia de 7 dias — sem riscos pra você</span>
                </motion.div>
            )}

            {/* CTA */}
            <motion.div
                className={styles.ctaSection}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.4 }}
            >
                <a
                    id="result-cta-btn"
                    href={result.ctaUrl}
                    className={`btn btn-primary ${styles.ctaBtn}`}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    {result.ctaText}
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                </a>

                <div className={styles.trustRow}>
                    <div className={styles.trustItem}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                        </svg>
                        <span>7 dias de garantia</span>
                    </div>
                    <div className={styles.trustItem}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                        </svg>
                        <span>7 etapas estruturadas</span>
                    </div>
                    <div className={styles.trustItem}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" />
                            <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                        </svg>
                        <span>+5.000 alunos</span>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
}
