"use client";

import { motion } from "framer-motion";
import { resolveText } from "@/lib/gender-utils";
import type { Gender } from "@/lib/types";
import styles from "./OfferScreen.module.css";

interface OfferScreenProps {
    gender: Gender | null;
    leadName: string;
}

const INCLUDES = [
    "7 módulos completos com método estruturado",
    "{m:Diagnóstico masculino|f:Diagnóstico feminino} de formato facial",
    "Protocolo de skincare com ativos recomendados",
    "{m:Guia de definição do maxilar|f:Guia de contorno facial}",
    "Corte estratégico por tipo de rosto",
    "Módulo de sobrancelha e olhar",
    "Comunidade exclusiva + suporte",
    "Garantia de 7 dias",
];

export default function OfferScreen({ gender, leadName }: OfferScreenProps) {
    const firstName = leadName ? leadName.split(" ")[0] : null;
    const cta = "https://protocolo-tsr.com/checkout";

    return (
        <div className={styles.wrapper}>
            <motion.div
                className={styles.urgencyBanner}
                initial={{ opacity: 0, scaleX: 0.9 }}
                animate={{ opacity: 1, scaleX: 1 }}
                transition={{ duration: 0.4 }}
            >
                ⚡ Oferta exclusiva para quem completou o diagnóstico
            </motion.div>

            <motion.div
                className={styles.header}
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.5 }}
            >
                {firstName && (
                    <p className={styles.greeting}>
                        {firstName}, seu protocolo está pronto.
                    </p>
                )}
                <h2 className={styles.title}>
                    Protocolo TSR{" "}
                    <span className={styles.titleAccent}>Completo</span>
                </h2>
                <p className={styles.subtitle}>
                    {resolveText(
                        "O método que já transformou mais de 5.200 {m:homens|f:pessoas}. Agora personalizado para o seu rosto.",
                        gender
                    )}
                </p>
            </motion.div>

            {/* Price */}
            <motion.div
                className={styles.priceBox}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
            >
                <div className={styles.priceOld}>De R$ 197</div>
                <div className={styles.priceMain}>
                    <span className={styles.priceCurrency}>R$</span>
                    <span className={styles.priceValue}>97</span>
                </div>
                <div className={styles.priceSub}>ou 12× de R$ 9,57 sem juros</div>
                <div className={styles.discountBadge}>51% OFF</div>
            </motion.div>

            {/* What's included */}
            <motion.div
                className={styles.includesSection}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
            >
                <p className={styles.includesTitle}>O que você recebe:</p>
                <ul className={styles.includesList}>
                    {INCLUDES.map((item, idx) => (
                        <li key={idx} className={styles.includesItem}>
                            <span className={styles.checkIcon}>✓</span>
                            {resolveText(item, gender)}
                        </li>
                    ))}
                </ul>
            </motion.div>

            {/* CTA */}
            <motion.div
                className={styles.ctaSection}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
            >
                <a href={cta} className={`btn btn-primary ${styles.ctaBtn}`}>
                    Quero começar agora — R$ 97
                </a>
                <p className={styles.guarantee}>
                    🔒 Garantia de 7 dias — se não ver resultado, devolvo 100%
                </p>
            </motion.div>

            {/* Trust */}
            <motion.div
                className={styles.trust}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
            >
                <div className={styles.trustItem}>
                    <span>🔐</span>
                    <span>Pagamento 100% seguro</span>
                </div>
                <div className={styles.trustItem}>
                    <span>⚡</span>
                    <span>Acesso imediato</span>
                </div>
                <div className={styles.trustItem}>
                    <span>♾️</span>
                    <span>Acesso vitalício</span>
                </div>
            </motion.div>
        </div>
    );
}
