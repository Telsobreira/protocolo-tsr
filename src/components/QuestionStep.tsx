"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { QuizQuestion, QuizOption } from "@/lib/types";
import styles from "./QuestionStep.module.css";

interface QuestionStepProps {
    question: QuizQuestion;
    questionNumber: number;
    totalQuestions: number;
    selectedOption: QuizOption | null;
    onSelect: (option: QuizOption) => void;
    onNext: () => void;
    direction: number;
}

export default function QuestionStep({
    question,
    questionNumber,
    totalQuestions,
    selectedOption,
    onSelect,
    onNext,
    direction,
}: QuestionStepProps) {
    const progress = (questionNumber / totalQuestions) * 100;

    return (
        <div className={styles.wrapper}>
            {/* Progress */}
            <div className={styles.progressSection}>
                <div className={styles.progressHeader}>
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

            {/* Question */}
            <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                    key={question.id}
                    custom={direction}
                    variants={{
                        enter: (d: number) => ({
                            x: d > 0 ? 60 : -60,
                            opacity: 0,
                        }),
                        center: { x: 0, opacity: 1 },
                        exit: (d: number) => ({
                            x: d > 0 ? -60 : 60,
                            opacity: 0,
                        }),
                    }}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className={styles.questionBlock}
                >
                    <h2 className={styles.questionText}>{question.text}</h2>

                    <div className={styles.optionsGrid}>
                        {question.options.map((option, idx) => (
                            <motion.button
                                key={option.id}
                                id={`option-${option.id}`}
                                className={`${styles.optionCard} ${selectedOption?.id === option.id ? styles.selected : ""
                                    }`}
                                onClick={() => onSelect(option)}
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.06, duration: 0.3 }}
                                whileTap={{ scale: 0.98 }}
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
                </motion.div>
            </AnimatePresence>

            {/* Next Button */}
            <AnimatePresence>
                {selectedOption && (
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.25 }}
                    >
                        <button
                            id="quiz-next-btn"
                            className={`btn btn-advance ${styles.nextBtn}`}
                            onClick={onNext}
                        >
                            {questionNumber === totalQuestions ? "Ver meu resultado" : "Próxima pergunta"}
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
