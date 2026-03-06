"use client";

import { useState, useCallback, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import IntroScreen from "@/components/IntroScreen";
import GenderScreen from "@/components/screens/GenderScreen";
import QuestionStep from "@/components/QuestionStep";
import ValidationScreen from "@/components/screens/ValidationScreen";
import LeadForm from "@/components/LeadForm";
import PhotoCaptureScreen from "@/components/screens/PhotoCaptureScreen";
import LoadingScreen from "@/components/screens/LoadingScreen";
import FacialMapScreen from "@/components/screens/FacialMapScreen";
import EvolutionScreen from "@/components/screens/EvolutionScreen";
import SocialProofScreen from "@/components/screens/SocialProofScreen";
import PlanScreen from "@/components/screens/PlanScreen";
import OfferScreen from "@/components/screens/OfferScreen";
import { SCREENS } from "@/lib/screens";
import { QUESTIONS, VALIDATION_SCREENS } from "@/lib/quiz-data";
import { resolveQuestion } from "@/lib/gender-utils";
import type { GlobalQuizState, Gender, QuizOption, LeadData, FaceAnalysisResult } from "@/lib/types";
import styles from "./page.module.css";

const INITIAL_STATE: GlobalQuizState = {
    started: false,
    screenIndex: 0,
    direction: 1,
    gender: null,
    answers: {},
    selectedOption: null,
    photoUrl: null,
    faceAnalysis: null,
    leadData: null,
    leadName: "",
    atmInlineShowing: false,
};

const slideVariants = {
    enter: (d: number) => ({ x: d > 0 ? 60 : -60, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: d > 0 ? -60 : 60, opacity: 0 }),
};

export default function QuizPage() {
    const [state, setState] = useState<GlobalQuizState>(INITIAL_STATE);
    const advanceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

    const clearTimer = () => {
        if (advanceTimer.current) {
            clearTimeout(advanceTimer.current);
            advanceTimer.current = null;
        }
    };

    const advance = useCallback(() => {
        setState((prev) => ({
            ...prev,
            screenIndex: prev.screenIndex + 1,
            direction: 1,
            selectedOption: null,
            atmInlineShowing: false,
        }));
    }, []);

    // ── Handlers ────────────────────────────────────────────────────

    const handleStart = useCallback(() => {
        setState((prev) => ({ ...prev, started: true }));
    }, []);

    const handleGender = useCallback((gender: Gender) => {
        setState((prev) => ({ ...prev, gender, screenIndex: prev.screenIndex + 1, direction: 1 }));
    }, []);

    const handleAnswer = useCallback(
        (option: QuizOption) => {
            clearTimer();
            const screen = SCREENS[state.screenIndex];

            if (screen.isAtm) {
                // Tela 10: mostrar validação inline, depois avançar
                setState((prev) => ({
                    ...prev,
                    selectedOption: option,
                    atmInlineShowing: true,
                    answers: { ...prev.answers, [screen.questionId!]: option },
                }));
                advanceTimer.current = setTimeout(() => {
                    setState((prev) => ({
                        ...prev,
                        screenIndex: prev.screenIndex + 1,
                        direction: 1,
                        selectedOption: null,
                        atmInlineShowing: false,
                    }));
                }, 2500);
                return;
            }

            setState((prev) => ({ ...prev, selectedOption: option }));
            advanceTimer.current = setTimeout(() => {
                setState((prev) => ({
                    ...prev,
                    screenIndex: prev.screenIndex + 1,
                    direction: 1,
                    selectedOption: null,
                    answers: { ...prev.answers, [screen.questionId!]: option },
                }));
            }, 420);
        },
        [state.screenIndex]
    );

    const handleBack = useCallback(() => {
        clearTimer();
        let idx = state.screenIndex - 1;
        // Pular telas que não permitem voltar
        while (idx >= 0 && !SCREENS[idx].allowBack) {
            idx--;
        }
        if (idx < 0) return;
        const prevScreen = SCREENS[idx];
        const prevAnswer = prevScreen.questionId ? state.answers[prevScreen.questionId] ?? null : null;
        setState((prev) => ({
            ...prev,
            screenIndex: idx,
            direction: -1,
            selectedOption: prevAnswer,
            atmInlineShowing: false,
        }));
    }, [state.screenIndex, state.answers]);

    const handleLeadSubmit = useCallback((data: LeadData) => {
        setState((prev) => ({
            ...prev,
            leadData: data,
            leadName: data.name,
            screenIndex: prev.screenIndex + 1,
            direction: 1,
        }));
    }, []);

    const handlePhotoCapture = useCallback((dataUrl: string) => {
        setState((prev) => ({
            ...prev,
            photoUrl: dataUrl || null,
            screenIndex: prev.screenIndex + 1,
            direction: 1,
        }));
    }, []);

    const handleLoadingComplete = useCallback((result: FaceAnalysisResult) => {
        setState((prev) => ({
            ...prev,
            faceAnalysis: result,
            screenIndex: prev.screenIndex + 1,
            direction: 1,
        }));
    }, []);

    // ── Render ───────────────────────────────────────────────────────

    if (!state.started) {
        return (
            <main className={styles.main}>
                <Header />
                <div className={styles.container}>
                    <IntroScreen onStart={handleStart} />
                </div>
                <Footer />
            </main>
        );
    }

    const screen = SCREENS[state.screenIndex];

    const renderScreen = () => {
        switch (screen.type) {
            case 'gender':
                return <GenderScreen onSelect={handleGender} />;

            case 'question':
            case 'question-image':
            case 'question-list': {
                const raw = QUESTIONS.find((q) => q.id === screen.questionId)!;
                const question = resolveQuestion(raw, state.gender);
                return (
                    <QuestionStep
                        question={question}
                        questionNumber={screen.questionNumber!}
                        totalQuestions={12}
                        selectedOption={state.selectedOption}
                        onAnswer={handleAnswer}
                        onBack={handleBack}
                        direction={state.direction}
                        gender={state.gender}
                        variant={screen.type}
                        isAtm={screen.isAtm}
                        atmInlineShowing={state.atmInlineShowing}
                    />
                );
            }

            case 'validation': {
                const raw = VALIDATION_SCREENS[screen.validationKey!];
                return (
                    <ValidationScreen
                        data={raw}
                        gender={state.gender}
                        autoAdvanceMs={screen.autoAdvanceMs ?? 3500}
                        onComplete={advance}
                    />
                );
            }

            case 'lead':
                return <LeadForm onSubmit={handleLeadSubmit} />;

            case 'photo':
                return (
                    <PhotoCaptureScreen
                        onCapture={handlePhotoCapture}
                        onSkip={() => handlePhotoCapture('')}
                    />
                );

            case 'loading':
                return (
                    <LoadingScreen
                        gender={state.gender}
                        photoUrl={state.photoUrl}
                        onComplete={handleLoadingComplete}
                    />
                );

            case 'facial-map':
                return (
                    <FacialMapScreen
                        gender={state.gender}
                        photoUrl={state.photoUrl}
                        faceAnalysis={state.faceAnalysis}
                        onContinue={advance}
                    />
                );

            case 'evolution':
                return (
                    <EvolutionScreen
                        gender={state.gender}
                        photoUrl={state.photoUrl}
                        faceAnalysis={state.faceAnalysis}
                        onContinue={advance}
                    />
                );

            case 'social-proof':
                return <SocialProofScreen gender={state.gender} onContinue={advance} />;

            case 'plan':
                return <PlanScreen gender={state.gender} onContinue={advance} />;

            case 'offer':
                return <OfferScreen gender={state.gender} leadName={state.leadName} />;

            default:
                return null;
        }
    };

    const showProgress = screen.showProgress;

    return (
        <main className={styles.main}>
            <Header />
            <div className={styles.container}>
                <AnimatePresence mode="wait" custom={state.direction}>
                    <motion.div
                        key={state.screenIndex}
                        custom={state.direction}
                        variants={slideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ duration: 0.28, ease: "easeInOut" }}
                        style={showProgress ? undefined : { width: '100%' }}
                    >
                        {renderScreen()}
                    </motion.div>
                </AnimatePresence>
            </div>
            <Footer />
        </main>
    );
}

function Header() {
    return (
        <header className={styles.header}>
            <div className={styles.logo}>
                <span className={styles.logoText}>Protocolo</span>
                <span className={styles.logoAccent}>TSR</span>
                <img src="/logo.png" alt="Logo TSR" className={styles.logoImg} />
            </div>
        </header>
    );
}

function Footer() {
    return (
        <footer className={styles.footer}>
            <p>© 2025 Protocolo TSR. Todos os direitos reservados.</p>
        </footer>
    );
}
