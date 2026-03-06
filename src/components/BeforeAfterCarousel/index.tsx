"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { BeforeAfterPair } from "@/lib/types";
import styles from "./BeforeAfterCarousel.module.css";

interface BeforeAfterCarouselProps {
    pairs: BeforeAfterPair[];
}

export default function BeforeAfterCarousel({ pairs }: BeforeAfterCarouselProps) {
    const [current, setCurrent] = useState(0);
    const [dir, setDir] = useState(1);

    const go = (idx: number) => {
        setDir(idx > current ? 1 : -1);
        setCurrent(idx);
    };

    const pair = pairs[current];

    return (
        <div className={styles.wrapper}>
            <p className={styles.heading}>Transformações reais</p>

            <AnimatePresence mode="wait" custom={dir}>
                <motion.div
                    key={current}
                    custom={dir}
                    variants={{
                        enter: (d: number) => ({ x: d > 0 ? 40 : -40, opacity: 0 }),
                        center: { x: 0, opacity: 1 },
                        exit: (d: number) => ({ x: d > 0 ? -40 : 40, opacity: 0 }),
                    }}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.3 }}
                    className={styles.pair}
                >
                    <div className={styles.imageCol}>
                        <span className={styles.badge}>Antes</span>
                        <div className={styles.imageBox}>
                            <img
                                src={pair.before}
                                alt="Antes"
                                className={styles.img}
                                onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
                            />
                            <div className={styles.imgFallback} aria-hidden="true" />
                        </div>
                    </div>

                    <div className={styles.arrowCol}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </div>

                    <div className={styles.imageCol}>
                        <span className={`${styles.badge} ${styles.badgeAfter}`}>Depois</span>
                        <div className={styles.imageBox}>
                            <img
                                src={pair.after}
                                alt="Depois"
                                className={styles.img}
                                onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
                            />
                            <div className={styles.imgFallback} aria-hidden="true" />
                        </div>
                    </div>
                </motion.div>
            </AnimatePresence>

            {pair.label && <p className={styles.label}>{pair.label}</p>}

            {pairs.length > 1 && (
                <div className={styles.dots}>
                    {pairs.map((_, i) => (
                        <button
                            key={i}
                            className={`${styles.dot} ${i === current ? styles.dotActive : ""}`}
                            onClick={() => go(i)}
                            aria-label={`Transformação ${i + 1}`}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
