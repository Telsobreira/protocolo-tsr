export interface QuizOption {
    id: string;
    text: string;
    score: number;
    flags?: string[];
}

export interface QuizQuestion {
    id: number;
    text: string;
    options: QuizOption[];
}

export interface ResultProfile {
    id: 'A' | 'B' | 'C' | 'D';
    title: string;
    body: string;
    ctaText: string;
    ctaUrl: string;
}

export interface LeadData {
    name: string;
    email: string;
    whatsapp: string;
}

export interface QuizState {
    currentStep: 'intro' | 'quiz' | 'lead' | 'result';
    currentQuestion: number;
    answers: Record<number, QuizOption>;
    leadData: LeadData | null;
    result: ResultProfile | null;
}
