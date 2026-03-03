"use client";

import { useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import IntroScreen from "@/components/IntroScreen";
import QuestionStep from "@/components/QuestionStep";
import LeadForm from "@/components/LeadForm";
import ResultScreen from "@/components/ResultScreen";
import { QUESTIONS, calculateResult } from "@/lib/quiz-data";
import type { QuizOption, LeadData, ResultProfile } from "@/lib/types";
import styles from "./page.module.css";

type Step = "intro" | "quiz" | "lead" | "result";

export default function QuizPage() {
    const [step, setStep] = useState<Step>("intro");
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [answers, setAnswers] = useState<Record<number, QuizOption>>({});
    const [selectedOption, setSelectedOption] = useState<QuizOption | null>(null);
    const [direction, setDirection] = useState(1);
    const [leadName, setLeadName] = useState("");
    const [result, setResult] = useState<ResultProfile | null>(null);

    const handleStart = useCallback(() => {
        setStep("quiz");
    }, []);

    const handleSelectOption = useCallback((option: QuizOption) => {
        setSelectedOption(option);
    }, []);

    const handleNext = useCallback(() => {
        if (!selectedOption) return;

        const questionId = QUESTIONS[currentQuestion].id;
        const newAnswers = { ...answers, [questionId]: selectedOption };
        setAnswers(newAnswers);
        setSelectedOption(null);
        setDirection(1);

        if (currentQuestion < QUESTIONS.length - 1) {
            setCurrentQuestion((prev) => prev + 1);
        } else {
            // All questions answered → go to lead form
            setStep("lead");
        }
    }, [selectedOption, answers, currentQuestion]);

    const handleLeadSubmit = useCallback(
        (data: LeadData) => {
            setLeadName(data.name);
            const profile = calculateResult(answers);
            setResult(profile);
            setStep("result");
        },
        [answers]
    );

    return (
        <main className={styles.main}>
            {/* Logo / Brand */}
            <header className={styles.header}>
                <div className={styles.logo}>
                    <span className={styles.logoText}>Protocolo</span>
                    <span className={styles.logoAccent}>TSR</span>
                </div>
            </header>

            <div className={styles.container}>
                <AnimatePresence mode="wait">
                    {step === "intro" && (
                        <motion.div
                            key="intro"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <IntroScreen onStart={handleStart} />
                        </motion.div>
                    )}

                    {step === "quiz" && (
                        <motion.div
                            key="quiz"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <QuestionStep
                                question={QUESTIONS[currentQuestion]}
                                questionNumber={currentQuestion + 1}
                                totalQuestions={QUESTIONS.length}
                                selectedOption={selectedOption}
                                onSelect={handleSelectOption}
                                onNext={handleNext}
                                direction={direction}
                            />
                        </motion.div>
                    )}

                    {step === "lead" && (
                        <motion.div
                            key="lead"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <LeadForm onSubmit={handleLeadSubmit} />
                        </motion.div>
                    )}

                    {step === "result" && result && (
                        <motion.div
                            key="result"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <ResultScreen result={result} leadName={leadName} />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Footer */}
            <footer className={styles.footer}>
                <p>© 2025 Protocolo TSR. Todos os direitos reservados.</p>
            </footer>
        </main>
    );
}
