import type { QuizQuestion, ValidationScreenData } from './types';

/**
 * 12 perguntas do diagnóstico.
 * Tokens {m:...|f:...} são resolvidos em runtime via resolveQuestion().
 *
 * questionId ↔ índice na array (base-1) ↔ SCREENS[n].questionId
 */
export const QUESTIONS: QuizQuestion[] = [
    // Q1 — Tela 2 (question-image): Tipo de rosto
    {
        id: 1,
        text: 'Qual {m:tipo de rosto masculino|f:tipo de rosto feminino} mais se parece com o seu?',
        options: [
            { id: '1a', text: 'Redondo — bochechas cheias, queixo suave', score: 1, image: '/images/quiz/face-round.jpg' },
            { id: '1b', text: 'Quadrado — maxilar marcado, testa larga', score: 1, image: '/images/quiz/face-square.jpg' },
            { id: '1c', text: 'Oval — proporções equilibradas', score: 1, image: '/images/quiz/face-oval.jpg' },
            { id: '1d', text: 'Alongado — rosto comprido, queixo alongado', score: 1, image: '/images/quiz/face-long.jpg' },
        ],
    },

    // Q2 — Tela 3 (question-list): Objetivo principal com o rosto
    {
        id: 2,
        text: 'Qual seu principal objetivo com o rosto?',
        options: [
            { id: '2a', text: 'Definir a mandíbula', score: 1, image: '/images/quiz/obj-mandibula.jpg' },
            { id: '2b', text: 'Reduzir papada / gordura facial', score: 1, image: '/images/quiz/obj-papada.jpg' },
            { id: '2c', text: 'Melhorar a simetria do rosto', score: 1, image: '/images/quiz/obj-simetria.jpg' },
            { id: '2d', text: 'Corrigir postura e respiração', score: 1, image: '/images/quiz/obj-respiracao.jpg' },
            { id: '2e', text: 'Ter um rosto mais atraente no geral', score: 0, image: '/images/quiz/obj-geral.jpg' },
        ],
        carouselPairs: [
            { before: '/images/quiz/ba1-before.jpg', after: '/images/quiz/ba1-after.jpg', label: 'Pele + Definição' },
            { before: '/images/quiz/ba2-before.jpg', after: '/images/quiz/ba2-after.jpg', label: 'Olhar + Estrutura' },
            { before: '/images/quiz/ba3-before.jpg', after: '/images/quiz/ba3-after.jpg', label: 'Transformação completa' },
        ],
    },

    // Q3 — Tela 4: Auto-avaliação da estrutura facial
    {
        id: 3,
        text: 'De 1 a 10, como você avalia a estrutura do seu rosto hoje?',
        options: [
            { id: '3a', text: '1 a 3 — Muito {m:insatisfeito|f:insatisfeita}, sinto que tô abaixo do meu potencial', score: 0 },
            { id: '3b', text: '4 a 5 — Sei que posso melhorar, mas não sei como', score: 1 },
            { id: '3c', text: '6 a 7 — Tô ok, quero o próximo nível', score: 2 },
            { id: '3d', text: '8 a 10 — Já tô bem, quero otimizar detalhes', score: 3, flags: ['advanced'] },
        ],
    },

    // Q4 — Tela 5: Padrão respiratório
    {
        id: 4,
        text: 'Como você respira a maior parte do tempo?',
        options: [
            { id: '4a', text: 'Pela boca', score: 0 },
            { id: '4b', text: 'Pelo nariz', score: 2 },
            { id: '4c', text: 'Alterno entre os dois', score: 1 },
            { id: '4d', text: 'Nunca reparei', score: 0 },
        ],
    },

    // Q5 — Tela 7: Postura lingual
    {
        id: 5,
        text: 'Onde sua língua está descansando AGORA, neste momento?',
        subtitle: 'Pare e perceba antes de responder.',
        options: [
            { id: '5a', text: 'Colada no céu da boca inteira', score: 3 },
            { id: '5b', text: 'Só a ponta toca o céu da boca', score: 2 },
            { id: '5c', text: 'No meio da boca, sem tocar nada', score: 1 },
            { id: '5d', text: 'Na parte de baixo, atrás dos dentes', score: 0 },
            { id: '5e', text: 'Nunca reparei', score: 0 },
        ],
    },

    // Q6 — Tela 9: Postura no dia a dia
    {
        id: 6,
        text: 'Como está sua postura no dia a dia?',
        options: [
            { id: '6a', text: 'Boa — costas retas naturalmente', score: 3 },
            { id: '6b', text: 'Razoável — às vezes me pego {m:curvado|f:curvada}', score: 2 },
            { id: '6c', text: 'Ruim — fico {m:curvado|f:curvada} a maior parte do tempo', score: 1 },
            { id: '6d', text: 'Péssima — pescoço pra frente, ombros fechados', score: 0 },
        ],
    },

    // Q7 — Tela 10 (ATM / inline validation): Dor / tensão na mandíbula (DTM)
    {
        id: 7,
        text: 'Você sente dor, estalo ou tensão na mandíbula?',
        options: [
            { id: '7a', text: 'Sim, frequentemente', score: 0 },
            { id: '7b', text: 'Às vezes, principalmente de manhã', score: 1 },
            { id: '7c', text: 'Raramente', score: 2 },
            { id: '7d', text: 'Nunca', score: 3 },
        ],
    },

    // Q8 — Tela 11: O que incomoda em fotos/vídeos
    {
        id: 8,
        text: 'O que mais te incomoda quando você se vê em fotos ou vídeos?',
        options: [
            { id: '8a', text: 'Queixo fraco / recuado', score: 1 },
            { id: '8b', text: 'Papada mesmo sendo {m:magro|f:magra}', score: 1 },
            { id: '8c', text: 'Rosto assimétrico', score: 1 },
            { id: '8d', text: 'Perfil lateral sem definição', score: 1 },
            { id: '8e', text: 'Rosto inchado / sem ângulos', score: 1 },
        ],
    },

    // Q9 — Tela 12: Comparação social
    {
        id: 9,
        text: 'Você já se comparou com {m:outros homens|f:outras mulheres} e se sentiu em desvantagem por causa do rosto?',
        options: [
            { id: '9a', text: 'Sim, frequentemente', score: 0 },
            { id: '9b', text: 'Às vezes', score: 1 },
            { id: '9c', text: 'Raramente', score: 2 },
            { id: '9d', text: 'Nunca', score: 3 },
        ],
    },

    // Q10 — Tela 13: Evitar fotos / vídeos
    {
        id: 10,
        text: 'Você já evitou tirar fotos, gravar stories ou aparecer em vídeo por causa da aparência?',
        options: [
            { id: '10a', text: 'Sim, frequentemente evito', score: 0 },
            { id: '10b', text: 'Às vezes evito certos ângulos', score: 1 },
            { id: '10c', text: 'Raramente', score: 2 },
            { id: '10d', text: 'Nunca', score: 3 },
        ],
    },

    // Q11 — Tela 15 (question-list): O que impediu até agora
    {
        id: 11,
        text: 'O que te impediu até agora de resolver isso?',
        options: [
            { id: '11a', text: 'Achava que era genético e não tinha solução', score: 1 },
            { id: '11b', text: 'Não sabia que era possível sem cirurgia', score: 1 },
            { id: '11c', text: 'Tentei mas não funcionou', score: 1 },
            { id: '11d', text: 'Não sabia por onde começar', score: 1 },
            { id: '11e', text: '{m:Vergonha de me preocupar com isso sendo homem|f:Achava que só procedimentos estéticos resolviam}', score: 1 },
        ],
        carouselPairs: [
            { before: '/images/quiz/ba4-before.jpg', after: '/images/quiz/ba4-after.jpg', label: 'Pele transformada' },
            { before: '/images/quiz/ba5-before.jpg', after: '/images/quiz/ba5-after.jpg', label: 'Definição facial' },
            { before: '/images/quiz/ba6-before.jpg', after: '/images/quiz/ba6-after.jpg', label: 'Olhar marcante' },
        ],
    },

    // Q12 — Tela 16: Disposição / urgência
    {
        id: 12,
        text: 'Qual frase mais descreve sua situação agora?',
        options: [
            { id: '12a', text: 'Quero mudar o mais rápido possível, estou {m:cansado|f:cansada} de me sentir assim', score: 2 },
            { id: '12b', text: 'Quero melhorar, mas não tenho pressa', score: 1 },
            { id: '12c', text: 'Estou só {m:curioso|f:curiosa} pra ver o resultado', score: 0 },
            { id: '12d', text: 'Tenho um evento chegando e quero estar no meu melhor', score: 2 },
        ],
    },
];

/**
 * Conteúdo das telas de validação (Telas 6, 8, 14).
 * Textos podem conter tokens {m:|f:}.
 */
export const VALIDATION_SCREENS: Record<string, ValidationScreenData> = {
    v1: {
        icon: 'lung',
        title: 'Respirar pela boca muda o formato do seu rosto.',
        body: 'Quando você respira pela boca, a língua cai e para de exercer pressão no palato. Com o tempo, isso estreita o maxilar, alonga o rosto e enfraquece a mandíbula. A maioria das pessoas não sabe que esse hábito simples é o principal fator por trás de um rosto sem definição.',
        buttonLabel: 'Entendi, continuar →',
    },
    v2: {
        icon: 'tongue',
        title: '93% das pessoas têm postura lingual incorreta.',
        body: 'A posição da língua é o que molda seu maxilar ao longo dos anos. Língua na posição errada = rosto sem definição, queixo recuado e papada precoce. A técnica correta pode reverter isso em semanas.',
        buttonLabel: 'Continuar →',
    },
    v3: {
        icon: 'muscle',
        title: 'Você não está {m:sozinho|f:sozinha}.',
        body: '{m:A maioria dos homens nunca aprendeu que a estrutura facial pode ser transformada sem cirurgia.|f:A maioria das mulheres foca em maquiagem e procedimentos sem saber que a estrutura facial pode ser transformada naturalmente.} O que te incomoda não é genética permanente — é o resultado de hábitos que podem ser corrigidos.',
        buttonLabel: 'Continuar →',
    },
};

/**
 * Score total usado nos componentes de resultado (FacialMapScreen, OfferScreen).
 */
export function calculateScore(answers: Record<number, import('./types').QuizOption>): {
    total: number;
    skeptic: boolean;
    advanced: boolean;
    tried: boolean;
} {
    let total = 0;
    let skeptic = false;
    let advanced = false;
    let tried = false;

    Object.values(answers).forEach((opt) => {
        total += opt.score;
        if (opt.flags?.includes('skeptic')) skeptic = true;
        if (opt.flags?.includes('advanced')) advanced = true;
        if (opt.flags?.includes('tried')) tried = true;
    });

    return { total, skeptic, advanced, tried };
}
