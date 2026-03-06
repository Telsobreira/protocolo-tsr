import type { ScreenConfig } from './types';

/**
 * SCREENS registry — 24 entries:
 * Índices 0-23, mapeados a Telas 1-23 + LeadForm entre Tela 16 e 17.
 *
 * screenIndex 0  → Tela 1  → GenderScreen
 * screenIndex 1  → Tela 2  → Q1 (question-image)
 * screenIndex 2  → Tela 3  → Q2 (question-list)
 * screenIndex 3  → Tela 4  → Q3
 * screenIndex 4  → Tela 5  → Q4
 * screenIndex 5  → Tela 6  → Validation v1
 * screenIndex 6  → Tela 7  → Q5
 * screenIndex 7  → Tela 8  → Validation v2
 * screenIndex 8  → Tela 9  → Q6
 * screenIndex 9  → Tela 10 → Q7 (ATM / inline validation)
 * screenIndex 10 → Tela 11 → Q8
 * screenIndex 11 → Tela 12 → Q9
 * screenIndex 12 → Tela 13 → Q10
 * screenIndex 13 → Tela 14 → Validation v3
 * screenIndex 14 → Tela 15 → Q11 (question-list)
 * screenIndex 15 → Tela 16 → Q12
 * screenIndex 16 → LeadForm
 * screenIndex 17 → Tela 17 → PhotoCapture
 * screenIndex 18 → Tela 18 → Loading (30s)
 * screenIndex 19 → Tela 19 → FacialMap
 * screenIndex 20 → Tela 20 → Evolution
 * screenIndex 21 → Tela 21 → SocialProof
 * screenIndex 22 → Tela 22 → Plan
 * screenIndex 23 → Tela 23 → Offer
 */
export const SCREENS: ScreenConfig[] = [
    // Tela 1 — Seleção de gênero
    { id: 1, type: 'gender', showProgress: false, allowBack: false },

    // Tela 2 — Q1 (imagem do tipo de rosto)
    { id: 2, type: 'question-image', questionNumber: 1, questionId: 1, showProgress: true, allowBack: true },

    // Tela 3 — Q2 (lista com carrossel before/after)
    { id: 3, type: 'question-list', questionNumber: 2, questionId: 2, showProgress: true, allowBack: true },

    // Tela 4 — Q3
    { id: 4, type: 'question', questionNumber: 3, questionId: 3, showProgress: true, allowBack: true },

    // Tela 5 — Q4
    { id: 5, type: 'question', questionNumber: 4, questionId: 4, showProgress: true, allowBack: true },

    // Tela 6 — Validação 1 (auto-advance 3.5s)
    { id: 6, type: 'validation', validationKey: 'v1', showProgress: false, allowBack: false, autoAdvanceMs: 3500 },

    // Tela 7 — Q5
    { id: 7, type: 'question', questionNumber: 5, questionId: 5, showProgress: true, allowBack: true },

    // Tela 8 — Validação 2 (auto-advance 3.5s)
    { id: 8, type: 'validation', validationKey: 'v2', showProgress: false, allowBack: false, autoAdvanceMs: 3500 },

    // Tela 9 — Q6
    { id: 9, type: 'question', questionNumber: 6, questionId: 6, showProgress: true, allowBack: true },

    // Tela 10 — Q7 (ATM — inline validation após resposta)
    { id: 10, type: 'question', questionNumber: 7, questionId: 7, showProgress: true, allowBack: true, isAtm: true },

    // Tela 11 — Q8
    { id: 11, type: 'question', questionNumber: 8, questionId: 8, showProgress: true, allowBack: true },

    // Tela 12 — Q9
    { id: 12, type: 'question', questionNumber: 9, questionId: 9, showProgress: true, allowBack: true },

    // Tela 13 — Q10
    { id: 13, type: 'question', questionNumber: 10, questionId: 10, showProgress: true, allowBack: true },

    // Tela 14 — Validação 3 (auto-advance 3.5s)
    { id: 14, type: 'validation', validationKey: 'v3', showProgress: false, allowBack: false, autoAdvanceMs: 3500 },

    // Tela 15 — Q11 (lista com carrossel)
    { id: 15, type: 'question-list', questionNumber: 11, questionId: 11, showProgress: true, allowBack: true },

    // Tela 16 — Q12 (última pergunta)
    { id: 16, type: 'question', questionNumber: 12, questionId: 12, showProgress: true, allowBack: true },

    // Tela 17 — Captura de foto
    { id: 18, type: 'photo', showProgress: false, allowBack: false },

    // Tela 18 — Loading 30s
    { id: 19, type: 'loading', showProgress: false, allowBack: false },

    // Tela 19 — Mapa Facial
    { id: 20, type: 'facial-map', showProgress: false, allowBack: false },

    // Tela 20 — Evolução
    { id: 21, type: 'evolution', showProgress: false, allowBack: false },

    // Tela 21 — Prova Social
    { id: 22, type: 'social-proof', showProgress: false, allowBack: false },

    // Tela 22 — Plano
    { id: 23, type: 'plan', showProgress: false, allowBack: false },

    // Tela 23 — Oferta
    { id: 24, type: 'offer', showProgress: false, allowBack: false },
];

export const TOTAL_QUESTIONS = 12;
