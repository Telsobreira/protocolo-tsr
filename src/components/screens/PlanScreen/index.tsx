"use client";

import { motion } from "framer-motion";
import { resolveText } from "@/lib/gender-utils";
import type { Gender } from "@/lib/types";
import styles from "./PlanScreen.module.css";

interface PlanScreenProps {
    gender: Gender | null;
    onContinue: () => void;
}

const STEPS = [
    {
        num: "01",
        title: "Diagnóstico Facial",
        desc: "Mapeamento completo do formato, proporções e pontos de melhoria do seu rosto.",
    },
    {
        num: "02",
        title: "Protocolo de Pele",
        desc: "Rotina anti-acne, controle de oleosidade e uniformização da textura.",
    },
    {
        num: "03",
        title: "{m:Definição do Maxilar|f:Contorno Facial}",
        desc: "{m:Técnicas para fortalecer e definir a linha do maxilar.|f:Técnicas para definir e contornar o rosto.}",
    },
    {
        num: "04",
        title: "{m:Corte Estratégico|f:Corte Estratégico}",
        desc: "Corte e estilo de cabelo calibrado ao formato do rosto.",
    },
    {
        num: "05",
        title: "Sobrancelha & Olhar",
        desc: "Design de sobrancelha e técnicas para potencializar o olhar.",
    },
    {
        num: "06",
        title: "Estilo & Presença",
        desc: "Alinhamento entre aparência e imagem pessoal.",
    },
    {
        num: "07",
        title: "Manutenção & Evolução",
        desc: "Protocolo de manutenção para resultados duradouros.",
    },
];

export default function PlanScreen({ gender, onContinue }: PlanScreenProps) {
    return (
        <div className={styles.wrapper}>
            <motion.div
                className={styles.header}
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <div className={styles.badge}>Protocolo TSR</div>
                <h2 className={styles.title}>Seu plano de transformação</h2>
                <p className={styles.subtitle}>
                    {resolveText(
                        "7 etapas estruturadas na ordem certa para {m:homens|f:mulheres} que querem resultado real.",
                        gender
                    )}
                </p>
            </motion.div>

            <div className={styles.steps}>
                {STEPS.map((step, idx) => (
                    <motion.div
                        key={step.num}
                        className={styles.step}
                        initial={{ opacity: 0, x: -16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 + idx * 0.07 }}
                    >
                        <div className={styles.stepNum}>{step.num}</div>
                        <div className={styles.stepContent}>
                            <div className={styles.stepTitle}>{resolveText(step.title, gender)}</div>
                            <div className={styles.stepDesc}>{resolveText(step.desc, gender)}</div>
                        </div>
                    </motion.div>
                ))}
            </div>

            <motion.div
                className={styles.cta}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
            >
                <p className={styles.ctaNote}>
                    Esse protocolo foi construído para o seu perfil específico.
                </p>
                <button className="btn btn-primary" onClick={onContinue}>
                    Quero começar minha transformação
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                </button>
            </motion.div>
        </div>
    );
}
