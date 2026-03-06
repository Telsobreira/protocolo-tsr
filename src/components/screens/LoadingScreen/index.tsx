"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import type { Gender, FaceAnalysisResult } from "@/lib/types";
import { analyzeFace } from "@/lib/face-analysis";
import styles from "./LoadingScreen.module.css";

interface LoadingScreenProps {
    gender: Gender | null;
    photoUrl: string | null;
    onComplete: (result: FaceAnalysisResult) => void;
}

const MESSAGES = [
    { icon: "🔍", text: "Mapeando estrutura facial..." },
    { icon: "📐", text: "Analisando linha da mandíbula..." },
    { icon: "⚖️", text: "Verificando simetria facial..." },
    { icon: "📏", text: "Avaliando posição do queixo..." },
    { icon: "🎯", text: "Identificando áreas de melhoria..." },
    { icon: "✨", text: "Calculando potencial de transformação..." },
    { icon: "👥", text: "Comparando com perfis semelhantes..." },
    { icon: "📋", text: "Gerando suas recomendações..." },
    { icon: "✅", text: "Finalizando análise..." },
];

const FALLBACK: FaceAnalysisResult = {
    success: false,
    error: "no_photo",
    scores: { symmetry: 65, jawline: 48, chin: 42, proportion: 60, harmony: 52 },
};

const TOTAL_MS = 30000;
const STEP_MS = TOTAL_MS / MESSAGES.length;

export default function LoadingScreen({ photoUrl, onComplete }: LoadingScreenProps) {
    const [msgIndex, setMsgIndex] = useState(0);
    const [progress, setProgress] = useState(0);
    const [timerDone, setTimerDone] = useState(false);
    const [analysisDone, setAnalysisDone] = useState(false);
    const analysisRef = useRef<FaceAnalysisResult>(FALLBACK);
    const onCompleteRef = useRef(onComplete);
    onCompleteRef.current = onComplete;

    // Run face analysis in parallel
    useEffect(() => {
        if (!photoUrl) {
            setAnalysisDone(true);
            return;
        }
        analyzeFace(photoUrl)
            .then((result) => {
                analysisRef.current = result.success ? result : { ...FALLBACK, scores: FALLBACK.scores };
            })
            .catch(() => {
                analysisRef.current = FALLBACK;
            })
            .finally(() => setAnalysisDone(true));
    }, [photoUrl]);

    // 30s timer + progress + message cycling
    useEffect(() => {
        const msgInterval = setInterval(() => {
            setMsgIndex((prev) => Math.min(prev + 1, MESSAGES.length - 1));
        }, STEP_MS);

        const progressInterval = setInterval(() => {
            setProgress((prev) => Math.min(prev + 100 / (TOTAL_MS / 100), 100));
        }, 100);

        const completeTimer = setTimeout(() => setTimerDone(true), TOTAL_MS);

        return () => {
            clearInterval(msgInterval);
            clearInterval(progressInterval);
            clearTimeout(completeTimer);
        };
    }, []);

    // Advance when BOTH timer + analysis are done
    useEffect(() => {
        if (timerDone && analysisDone) {
            onCompleteRef.current(analysisRef.current);
        }
    }, [timerDone, analysisDone]);

    const headline = photoUrl ? "Analisando seu rosto..." : "Analisando seu perfil...";

    return (
        <div className={styles.wrapper}>
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
            >
                <div className={styles.spinnerRing}>
                    <div className={styles.photoCircle}>
                        {photoUrl ? (
                            <img src={photoUrl} alt="Seu rosto" className={styles.photoImg} />
                        ) : (
                            <span className={styles.searchIcon}>🔍</span>
                        )}
                    </div>
                </div>
            </motion.div>

            <motion.h2
                className={styles.headline}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
            >
                {headline}
            </motion.h2>

            {/* Message list */}
            <motion.div
                className={styles.msgList}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
            >
                {MESSAGES.map((msg, idx) => {
                    const isDone = idx < msgIndex;
                    const isActive = idx === msgIndex;
                    return (
                        <div
                            key={idx}
                            className={`${styles.msgItem} ${isDone ? styles.msgDone : isActive ? styles.msgActive : styles.msgPending}`}
                        >
                            <span className={styles.msgIcon}>{isDone ? "✅" : msg.icon}</span>
                            <span className={styles.msgText}>{msg.text}</span>
                        </div>
                    );
                })}
            </motion.div>

            {/* Progress */}
            <div className={styles.progressSection}>
                <div className={styles.progressTrack}>
                    <div className={styles.progressBar} style={{ width: `${progress}%` }} />
                </div>
                <span className={styles.progressLabel}>{Math.round(progress)}%</span>
            </div>
        </div>
    );
}
