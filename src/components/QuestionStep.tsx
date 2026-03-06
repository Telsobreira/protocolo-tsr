"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { QuizQuestion, QuizOption, Gender } from "@/lib/types";
import BeforeAfterCarousel from "@/components/BeforeAfterCarousel";
import styles from "./QuestionStep.module.css";

interface QuestionStepProps {
    question: QuizQuestion;
    questionNumber: number;
    totalQuestions: number;
    selectedOption: QuizOption | null;
    onAnswer: (option: QuizOption) => void;
    onBack: () => void;
    direction: number;
    gender?: Gender | null;
    variant?: "question" | "question-image" | "question-list";
    isAtm?: boolean;
    atmInlineShowing?: boolean;
}

const ATM_MESSAGE_DTM = "Dor na mandíbula, estalos e bruxismo são sinais de desequilíbrio muscular facial — frequentemente ligados à postura da língua e respiração. Em casos leves de DTM, a correção postural pode aliviar significativamente os sintomas junto com a melhora estética.";

const ATM_MESSAGES: Record<string, string> = {
    "7a": ATM_MESSAGE_DTM,
    "7b": ATM_MESSAGE_DTM,
    "7c": ATM_MESSAGE_DTM,
    "7d": ATM_MESSAGE_DTM,
};

export default function QuestionStep({
    question,
    questionNumber,
    totalQuestions,
    selectedOption,
    onAnswer,
    onBack,
    direction,
    variant = "question",
    isAtm = false,
    atmInlineShowing = false,
}: QuestionStepProps) {
    const [locked, setLocked] = useState(false);
    const progress = (questionNumber / totalQuestions) * 100;
    const wrapperRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        setLocked(false);
    }, [question.id]);

    const handleOptionClick = (option: QuizOption) => {
        if (locked) return;
        setLocked(true);
        onAnswer(option);
    };

    return (
        <div className={styles.wrapper} ref={wrapperRef}>
            {/* Progress */}
            <div className={styles.progressSection}>
                <div className={styles.progressHeader}>
                    {questionNumber > 1 ? (
                        <button className={styles.backBtn} onClick={onBack}>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M19 12H5M12 5l-7 7 7 7" />
                            </svg>
                            Anterior
                        </button>
                    ) : (
                        <div className={styles.backPlaceholder} />
                    )}
                    <span className={styles.progressLabel}>
                        Pergunta {questionNumber} de {totalQuestions}
                    </span>
                    <span className={styles.progressPercent}>{Math.round(progress)}%</span>
                </div>
                <div className={styles.progressTrack}>
                    <motion.div
                        className={styles.progressBar}
                        initial={{ width: `${((questionNumber - 1) / totalQuestions) * 100}%` }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                    />
                </div>
            </div>

            {/* Question block */}
            <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                    key={question.id}
                    custom={direction}
                    variants={{
                        enter: (d: number) => ({ x: d > 0 ? 60 : -60, opacity: 0 }),
                        center: { x: 0, opacity: 1 },
                        exit: (d: number) => ({ x: d > 0 ? -60 : 60, opacity: 0 }),
                    }}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className={styles.questionBlock}
                >
                    <h2 className={styles.questionText}>{question.text}</h2>
                    {question.subtitle && (
                        <p className={styles.questionSubtitle}>{question.subtitle}</p>
                    )}

                    {/* Options — layout varia por variant */}
                    {variant === "question-image" ? (
                        <div className={styles.optionsImageGrid}>
                            {question.options.map((option, idx) => (
                                <motion.button
                                    key={option.id}
                                    className={`${styles.optionImageCard} ${selectedOption?.id === option.id ? styles.selected : ""}`}
                                    onClick={() => handleOptionClick(option)}
                                    disabled={locked}
                                    initial={{ opacity: 0, y: 12 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: idx * 0.06, duration: 0.3 }}
                                    whileTap={{ scale: locked ? 1 : 0.97 }}
                                >
                                    <div className={styles.optionImageThumb}>
                                        {option.image ? (
                                            <img
                                                src={option.image}
                                                alt={option.text}
                                                className={styles.optionImg}
                                                onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
                                            />
                                        ) : (
                                            <div className={styles.optionImgFallback} />
                                        )}
                                    </div>
                                    <span className={styles.optionImageLabel}>{option.text}</span>
                                    {selectedOption?.id === option.id && (
                                        <motion.div
                                            className={styles.imageSelectedMark}
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            transition={{ type: "spring", stiffness: 400, damping: 20 }}
                                        />
                                    )}
                                </motion.button>
                            ))}
                        </div>
                    ) : variant === "question-list" ? (
                        <>
                            <div className={styles.optionsGrid}>
                                {question.options.map((option, idx) => (
                                    <motion.button
                                        key={option.id}
                                        className={`${styles.optionListCard} ${selectedOption?.id === option.id ? styles.selected : ""}`}
                                        onClick={() => handleOptionClick(option)}
                                        disabled={locked}
                                        initial={{ opacity: 0, y: 12 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: idx * 0.06, duration: 0.3 }}
                                        whileTap={{ scale: locked ? 1 : 0.98 }}
                                    >
                                        {option.image && (
                                            <div className={styles.optionListThumb}>
                                                <img
                                                    src={option.image}
                                                    alt=""
                                                    className={styles.optionListImg}
                                                    onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
                                                />
                                            </div>
                                        )}
                                        <span className={styles.optionText}>{option.text}</span>
                                        {selectedOption?.id === option.id && (
                                            <motion.span
                                                className={styles.checkmark}
                                                initial={{ scale: 0 }}
                                                animate={{ scale: 1 }}
                                                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                                            >
                                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                                    <polyline points="20 6 9 17 4 12" />
                                                </svg>
                                            </motion.span>
                                        )}
                                    </motion.button>
                                ))}
                            </div>
                            {question.carouselPairs && question.carouselPairs.length > 0 && (
                                <BeforeAfterCarousel pairs={question.carouselPairs} />
                            )}
                        </>
                    ) : (
                        /* variant === "question" — padrão */
                        <div className={styles.optionsGrid}>
                            {question.options.map((option, idx) => (
                                <motion.button
                                    key={option.id}
                                    id={`option-${option.id}`}
                                    className={`${styles.optionCard} ${selectedOption?.id === option.id ? styles.selected : ""}`}
                                    onClick={() => handleOptionClick(option)}
                                    disabled={locked}
                                    initial={{ opacity: 0, y: 12 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: idx * 0.06, duration: 0.3 }}
                                    whileTap={{ scale: locked ? 1 : 0.98 }}
                                >
                                    <span className={styles.optionLetter}>
                                        {String.fromCharCode(65 + idx)}
                                    </span>
                                    <span className={styles.optionText}>{option.text}</span>
                                    {selectedOption?.id === option.id && (
                                        <motion.span
                                            className={styles.checkmark}
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            transition={{ type: "spring", stiffness: 400, damping: 20 }}
                                        >
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                                <polyline points="20 6 9 17 4 12" />
                                            </svg>
                                        </motion.span>
                                    )}
                                </motion.button>
                            ))}
                        </div>
                    )}

                    {/* ATM inline validation (Tela 10) */}
                    {isAtm && selectedOption && (
                        <AnimatePresence>
                            {atmInlineShowing && (
                                <motion.div
                                    className={styles.atmBox}
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.35, ease: "easeOut" }}
                                >
                                    <div className={styles.atmInner}>
                                        <span className={styles.atmIcon}>✓</span>
                                        <p className={styles.atmText}>
                                            {ATM_MESSAGES[selectedOption.id] ?? "Resposta registrada."}
                                        </p>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    )}
                </motion.div>
            </AnimatePresence>
        </div>
    );
}
