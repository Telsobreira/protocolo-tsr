"use client";

import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import type { Gender, FaceAnalysisResult } from "@/lib/types";
import styles from "./FacialMapScreen.module.css";

interface FacialMapScreenProps {
    gender: Gender | null;
    photoUrl: string | null;
    faceAnalysis: FaceAnalysisResult | null;
    onContinue: () => void;
}

const FALLBACK_SCORES = { symmetry: 65, jawline: 48, chin: 42, proportion: 60, harmony: 52 };

const SCORE_BARS = [
    { label: "Mandíbula", key: "jawline" as const },
    { label: "Simetria facial", key: "symmetry" as const },
    { label: "Posição do queixo", key: "chin" as const },
    { label: "Proporção facial", key: "proportion" as const },
    { label: "Harmonia geral", key: "harmony" as const },
];

const SCORE_LABEL_MAP: Record<string, string> = {
    jawline: "Mandíbula",
    symmetry: "Simetria facial",
    chin: "Posição do queixo",
    proportion: "Proporção facial",
    harmony: "Harmonia geral",
};

function getBarColor(score: number): string {
    if (score < 50) return "#E94560";
    if (score < 70) return "#E9A845";
    return "var(--color-sage)";
}

function drawOverlay(canvas: HTMLCanvasElement, img: HTMLImageElement, analysis: FaceAnalysisResult) {
    // Use offsetWidth which is more reliable than clientWidth for layout dimensions
    const w = img.offsetWidth || img.clientWidth;
    const h = img.offsetHeight || img.clientHeight;
    if (!w || !h) return;

    canvas.width = w;
    canvas.height = h;
    const sx = w / 640;
    const sy = h / 640;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, w, h);

    const { symmetryLine, jawlinePoints, cheekPoints, chinPoint } = analysis;

    // Symmetry line — dashed blue
    if (symmetryLine) {
        ctx.beginPath();
        ctx.setLineDash([6, 4]);
        ctx.strokeStyle = "rgba(100, 200, 255, 0.6)";
        ctx.lineWidth = 1.5;
        ctx.moveTo(symmetryLine.top.x * sx, symmetryLine.top.y * sy);
        ctx.lineTo(symmetryLine.bottom.x * sx, symmetryLine.bottom.y * sy);
        ctx.stroke();
        ctx.setLineDash([]);
    }

    // Jawline path first, then staggered dots
    if (jawlinePoints && jawlinePoints.length > 0) {
        ctx.beginPath();
        ctx.strokeStyle = "rgba(233, 69, 96, 0.5)";
        ctx.lineWidth = 1.5;
        jawlinePoints.forEach((p, i) => {
            if (i === 0) ctx.moveTo(p.x * sx, p.y * sy);
            else ctx.lineTo(p.x * sx, p.y * sy);
        });
        ctx.stroke();

        // Staggered dot animation: draw each dot with a delay
        jawlinePoints.forEach((p, i) => {
            setTimeout(() => {
                const c = canvas.getContext("2d");
                if (!c) return;
                c.beginPath();
                c.fillStyle = "rgba(233, 69, 96, 0.8)";
                c.arc(p.x * sx, p.y * sy, 3, 0, Math.PI * 2);
                c.fill();
            }, 80 + i * 60);
        });
    }

    // Cheek points — yellow
    if (cheekPoints) {
        cheekPoints.forEach((p) => {
            ctx.beginPath();
            ctx.fillStyle = "rgba(255, 200, 50, 0.7)";
            ctx.arc(p.x * sx, p.y * sy, 5, 0, Math.PI * 2);
            ctx.fill();
        });
    }

    // Chin point — bright red
    if (chinPoint) {
        ctx.beginPath();
        ctx.fillStyle = "rgba(233, 69, 96, 0.9)";
        ctx.arc(chinPoint.x * sx, chinPoint.y * sy, 5, 0, Math.PI * 2);
        ctx.fill();
    }
}

export default function FacialMapScreen({ photoUrl, faceAnalysis, onContinue }: FacialMapScreenProps) {
    const imgRef = useRef<HTMLImageElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    // Keep stable ref to draw function so onLoad handler always calls latest version
    const drawTriggerRef = useRef<(() => void) | null>(null);

    const scores = faceAnalysis?.scores ?? FALLBACK_SCORES;
    const hasOverlay = Boolean(photoUrl && faceAnalysis?.success && faceAnalysis.jawlinePoints);

    useEffect(() => {
        if (!hasOverlay) return;
        const canvas = canvasRef.current;
        const img = imgRef.current;
        if (!canvas || !img) return;

        const runDraw = () => {
            // Use requestAnimationFrame to ensure browser layout has completed
            requestAnimationFrame(() => {
                const w = img.offsetWidth || img.clientWidth;
                if (w > 0) {
                    drawOverlay(canvas, img, faceAnalysis!);
                } else {
                    // Layout not ready — try again next frame
                    requestAnimationFrame(() => drawOverlay(canvas, img, faceAnalysis!));
                }
            });
        };

        drawTriggerRef.current = runDraw;

        if (img.complete && img.naturalWidth > 0) {
            runDraw();
        }
        // img.onLoad is wired via the onLoad prop on the element
    }, [faceAnalysis, hasOverlay]);

    const worstTwo = Object.entries(scores)
        .sort(([, a], [, b]) => a - b)
        .slice(0, 2)
        .map(([key]) => SCORE_LABEL_MAP[key]);

    return (
        <div className={styles.wrapper}>
            <motion.div
                className={styles.header}
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <div className={styles.badge}>DIAGNÓSTICO COMPLETO</div>
                <h2 className={styles.title}>Sua Análise Facial</h2>
                <p className={styles.subtitle}>
                    Com base na análise do seu rosto, identificamos seus principais pontos de transformação.
                </p>
            </motion.div>

            <motion.div
                className={styles.imageContainer}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
            >
                {photoUrl ? (
                    <div className={styles.photoWrapper}>
                        <img
                            ref={imgRef}
                            src={photoUrl}
                            alt="Sua foto"
                            className={styles.photo}
                            onLoad={() => drawTriggerRef.current?.()}
                        />
                        {hasOverlay && (
                            <canvas ref={canvasRef} className={styles.overlayCanvas} />
                        )}
                    </div>
                ) : (
                    <div className={styles.silhouetteWrapper}>
                        <svg className={styles.silhouetteSvg} viewBox="0 0 200 240" fill="none">
                            <ellipse cx="100" cy="110" rx="68" ry="85" stroke="rgba(0,0,0,0.15)" strokeWidth="2" />
                            <line x1="100" y1="30" x2="100" y2="205" stroke="rgba(100,200,255,0.5)" strokeWidth="1.5" strokeDasharray="6 4" />
                            <path d="M32 140 Q40 195 100 212 Q160 195 168 140" stroke="rgba(233,69,96,0.5)" strokeWidth="1.5" />
                            {([32, 55, 75, 100, 125, 145, 168] as number[]).map((x, i) => {
                                const ys = [140, 175, 194, 212, 194, 175, 140];
                                return <circle key={i} cx={x} cy={ys[i]} r="3.5" fill="rgba(233,69,96,0.8)" />;
                            })}
                            <circle cx="58" cy="136" r="5" fill="rgba(255,200,50,0.7)" />
                            <circle cx="142" cy="136" r="5" fill="rgba(255,200,50,0.7)" />
                            <circle cx="100" cy="212" r="5" fill="rgba(233,69,96,0.9)" />
                        </svg>
                    </div>
                )}
            </motion.div>

            <motion.div
                className={styles.scoresSection}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
            >
                {SCORE_BARS.map(({ label, key }, idx) => {
                    const score = scores[key];
                    const color = getBarColor(score);
                    return (
                        <div key={key} className={styles.scoreRow}>
                            <span className={styles.scoreLabel}>{label}</span>
                            <div className={styles.scoreTrack}>
                                <motion.div
                                    className={styles.scoreFill}
                                    style={{ background: color }}
                                    initial={{ width: "0%" }}
                                    animate={{ width: `${score}%` }}
                                    transition={{ delay: 0.5 + idx * 0.12, duration: 0.8, ease: "easeOut" }}
                                />
                            </div>
                            <span className={styles.scoreValue} style={{ color }}>
                                {score}%
                            </span>
                        </div>
                    );
                })}
            </motion.div>

            <motion.div
                className={styles.conclusion}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
            >
                <p className={styles.conclusionText}>
                    Áreas com maior potencial de melhoria:{" "}
                    {worstTwo.map((label, i) => (
                        <span key={i}>
                            <strong>{label}</strong>
                            {i < worstTwo.length - 1 ? " e " : ""}
                        </span>
                    ))}
                </p>
            </motion.div>

            <motion.button
                className="btn btn-advance"
                onClick={onContinue}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4 }}
                whileTap={{ scale: 0.98 }}
            >
                Ver minha projeção de resultado
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
            </motion.button>
        </div>
    );
}
