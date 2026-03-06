"use client";

import { motion } from "framer-motion";
import type { Gender, FaceAnalysisResult } from "@/lib/types";
import styles from "./EvolutionScreen.module.css";

interface EvolutionScreenProps {
    gender: Gender | null;
    photoUrl: string | null;
    faceAnalysis: FaceAnalysisResult | null;
    onContinue: () => void;
}

const TIMELINE = [
    {
        week: "Semana 1-2",
        title: "Correção Postural",
        desc: "Língua na posição correta. Respiração nasal estabelecida. Primeiras mudanças musculares.",
    },
    {
        week: "Semana 3-4",
        title: "Adaptação Muscular",
        desc: "Mandíbula começando a definir. Músculos faciais se fortalecendo. Postura natural melhorando.",
    },
    {
        week: "Semana 5-6",
        title: "Definição Visível",
        desc: "Jawline mais marcada. Simetria facial melhorada. Redução visível de papada.",
    },
    {
        week: "Semana 7-8",
        title: "Transformação Consolidada",
        desc: "Estrutura facial remodelada. Respiração nasal automática. Resultados consolidados.",
    },
];

function Silhouette() {
    return (
        <svg className={styles.silhouetteSvg} viewBox="0 0 120 160" fill="none">
            <ellipse cx="60" cy="75" rx="40" ry="55" stroke="rgba(0,0,0,0.12)" strokeWidth="1.5" />
            <ellipse cx="44" cy="58" rx="5" ry="3" stroke="rgba(0,0,0,0.12)" strokeWidth="1" />
            <ellipse cx="76" cy="58" rx="5" ry="3" stroke="rgba(0,0,0,0.12)" strokeWidth="1" />
            <path d="M50 90 Q60 97 70 90" stroke="rgba(0,0,0,0.12)" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
    );
}

function JawMarkers({ color, arrowChar }: { color: string; arrowChar: string }) {
    return (
        <div className={styles.jawMarkers}>
            {[65, 75, 85].map((y) => (
                <div
                    key={y}
                    className={styles.jawLine}
                    style={{ top: `${y}%`, background: color }}
                />
            ))}
            {[25, 75].map((x) => (
                <div
                    key={x}
                    className={styles.jawArrow}
                    style={{ left: `${x}%`, top: "70%", color }}
                >
                    {arrowChar}
                </div>
            ))}
        </div>
    );
}

export default function EvolutionScreen({ photoUrl, faceAnalysis, onContinue }: EvolutionScreenProps) {
    const harmony = faceAnalysis?.scores?.harmony ?? 52;
    const harmonyAfter = Math.min(95, harmony + 30);

    return (
        <div className={styles.wrapper}>
            <motion.div
                className={styles.header}
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <div className={styles.badge}>PROJEÇÃO PERSONALIZADA</div>
                <h2 className={styles.title}>Sua evolução com o Protocolo TSR</h2>
                <p className={styles.subtitle}>
                    Baseado no seu perfil e em resultados de praticantes semelhantes
                </p>
            </motion.div>

            {/* Before / After cards */}
            <motion.div
                className={styles.cardsRow}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
            >
                {/* AGORA */}
                <div className={styles.card}>
                    <span className={`${styles.cardLabel} ${styles.cardLabelBefore}`}>AGORA</span>
                    <div className={styles.cardImageWrapper}>
                        {photoUrl ? (
                            <>
                                <img src={photoUrl} alt="Antes" className={`${styles.cardPhoto} ${styles.cardPhotoBefore}`} />
                                <div className={styles.overlayBefore} />
                                <JawMarkers color="rgba(233, 69, 96, 0.5)" arrowChar="▼" />
                            </>
                        ) : (
                            <div className={styles.cardPlaceholder}><Silhouette /></div>
                        )}
                    </div>
                    <div className={styles.cardScore} style={{ color: "#E94560" }}>
                        Harmonia: {harmony}%
                    </div>
                </div>

                <div className={styles.arrow}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                </div>

                {/* 8 SEMANAS */}
                <div className={`${styles.card} ${styles.cardAfter}`}>
                    <span className={`${styles.cardLabel} ${styles.cardLabelAfter}`}>8 SEMANAS</span>
                    <div className={styles.cardImageWrapper}>
                        {photoUrl ? (
                            <>
                                <img src={photoUrl} alt="Depois" className={`${styles.cardPhoto} ${styles.cardPhotoAfter}`} />
                                <div className={styles.overlayAfter} />
                                <JawMarkers color="rgba(163, 177, 138, 0.5)" arrowChar="▲" />
                            </>
                        ) : (
                            <div className={styles.cardPlaceholder}><Silhouette /></div>
                        )}
                    </div>
                    <div className={styles.cardScore} style={{ color: "var(--color-sage)" }}>
                        Harmonia: {harmonyAfter}%
                    </div>
                </div>
            </motion.div>

            {/* Timeline */}
            <div className={styles.timeline}>
                {TIMELINE.map((item, idx) => (
                    <motion.div
                        key={idx}
                        className={styles.timelineItem}
                        initial={{ opacity: 0, x: -16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.35 + idx * 0.1 }}
                    >
                        <div className={styles.timelineDot} />
                        <div className={styles.timelineContent}>
                            <div className={styles.timelineWeek}>{item.week}</div>
                            <div className={styles.timelineTitle}>{item.title}</div>
                            <div className={styles.timelineDesc}>{item.desc}</div>
                        </div>
                    </motion.div>
                ))}
            </div>

            <p className={styles.disclaimer}>
                Resultados variam de pessoa para pessoa. Projeção baseada em dados agregados de praticantes.
            </p>

            <motion.button
                className="btn btn-advance"
                onClick={onContinue}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
                whileTap={{ scale: 0.98 }}
            >
                Quero começar minha transformação →
            </motion.button>
        </div>
    );
}
