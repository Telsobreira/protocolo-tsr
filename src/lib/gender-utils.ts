import type { Gender, QuizOption, QuizQuestion } from './types';

/**
 * Replace {m:texto masculino|f:texto feminino} tokens based on gender.
 * Falls back to masculine when gender is null.
 */
export function resolveText(text: string, gender: Gender | null): string {
    return text.replace(/\{m:([^|]*)\|f:([^}]*)\}/g, (_, m, f) => {
        return gender === 'female' ? f : m;
    });
}

/**
 * Resolve text for all options.
 */
export function resolveOptions(options: QuizOption[], gender: Gender | null): QuizOption[] {
    return options.map((opt) => ({
        ...opt,
        text: resolveText(opt.text, gender),
    }));
}

/**
 * Resolve full question (text + options) for given gender.
 */
export function resolveQuestion(question: QuizQuestion, gender: Gender | null): QuizQuestion {
    return {
        ...question,
        text: resolveText(question.text, gender),
        options: resolveOptions(question.options, gender),
    };
}
