import type { FaceAnalysisResult } from './face-analysis';
export type { FaceAnalysisResult };

export type Gender = 'male' | 'female';

export type ScreenType =
    | 'gender'
    | 'question'
    | 'question-image'
    | 'question-list'
    | 'validation'
    | 'lead'
    | 'photo'
    | 'loading'
    | 'facial-map'
    | 'evolution'
    | 'social-proof'
    | 'plan'
    | 'offer';

export interface QuizOption {
    id: string;
    text: string;
    score: number;
    flags?: string[];
    image?: string;
}

export interface BeforeAfterPair {
    before: string;
    after: string;
    label?: string;
}

export interface QuizQuestion {
    id: number;
    text: string;
    subtitle?: string;
    options: QuizOption[];
    carouselPairs?: BeforeAfterPair[];
}

export interface ScreenConfig {
    id: number;
    type: ScreenType;
    questionNumber?: number;
    questionId?: number;
    validationKey?: string;
    showProgress: boolean;
    allowBack: boolean;
    autoAdvanceMs?: number;
    isAtm?: boolean;
}

export interface GlobalQuizState {
    started: boolean;
    screenIndex: number;
    direction: number;
    gender: Gender | null;
    answers: Record<number, QuizOption>;
    selectedOption: QuizOption | null;
    photoUrl: string | null;
    faceAnalysis: FaceAnalysisResult | null;
    leadData: LeadData | null;
    leadName: string;
    atmInlineShowing: boolean;
}

export interface LeadData {
    name: string;
    email: string;
    whatsapp: string;
}

export interface ValidationScreenData {
    icon: 'scan' | 'check' | 'camera' | 'lung' | 'tongue' | 'muscle';
    title: string;
    body: string;
    stat?: string;
    buttonLabel?: string;
}

export interface ResultProfile {
    id: 'A' | 'B' | 'C' | 'D';
    title: string;
    body: string;
    ctaText: string;
    ctaUrl: string;
}
