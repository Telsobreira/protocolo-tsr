import type { QuizQuestion, ResultProfile, QuizOption } from './types';

export const QUESTIONS: QuizQuestion[] = [
    {
        id: 1,
        text: 'De 1 a 10, como você avalia sua aparência facial hoje?',
        options: [
            { id: '1a', text: '1 a 3 — Não estou satisfeito, sinto que estou bem abaixo do meu potencial', score: 0 },
            { id: '1b', text: '4 a 5 — Sei que posso melhorar bastante, mas não sei por onde começar', score: 1 },
            { id: '1c', text: '6 a 7 — Estou ok, mas quero chegar no próximo nível', score: 2 },
            { id: '1d', text: '8 a 10 — Já me considero acima da média, quero otimizar os detalhes', score: 3 },
        ],
    },
    {
        id: 2,
        text: 'O que mais te incomoda no seu rosto hoje?',
        options: [
            { id: '2a', text: 'Pele (acne, oleosidade, manchas, textura ruim)', score: 1 },
            { id: '2b', text: 'Formato do rosto (muito redondo, sem definição, mandíbula fraca)', score: 1 },
            { id: '2c', text: 'Cabelo (não sei qual corte combina comigo, cabelo sem volume/forma)', score: 1 },
            { id: '2d', text: 'Olhar apagado (sobrancelha bagunçada, olheiras, expressão cansada)', score: 1 },
            { id: '2e', text: 'Tudo junto — sinto que preciso de uma reformulação completa', score: 0 },
        ],
    },
    {
        id: 3,
        text: 'Você já tentou melhorar sua aparência antes?',
        options: [
            { id: '3a', text: 'Nunca fiz nada além do básico (banho e corte genérico)', score: 0 },
            { id: '3b', text: 'Já tentei seguir dicas de vídeos/TikTok mas sem consistência', score: 1, flags: ['tried'] },
            { id: '3c', text: 'Já investi em produtos de skincare mas não vi resultado real', score: 2, flags: ['tried'] },
            { id: '3d', text: 'Já fiz algum procedimento estético (harmonização, peeling, etc.)', score: 3, flags: ['tried', 'advanced'] },
        ],
    },
    {
        id: 4,
        text: 'O que mais te trava de investir na sua aparência?',
        options: [
            { id: '4a', text: 'Não sei por onde começar — muita informação solta', score: 0 },
            { id: '4b', text: 'Acho que genética limita demais e não tem muito o que fazer', score: 0, flags: ['skeptic'] },
            { id: '4c', text: 'Tenho vergonha de me preocupar com aparência sendo homem', score: 0 },
            { id: '4d', text: 'Falta de dinheiro pra investir em produtos e procedimentos', score: 1 },
            { id: '4e', text: 'Falta de disciplina pra manter uma rotina', score: 1, flags: ['tried'] },
        ],
    },
    {
        id: 5,
        text: 'Como é sua rotina de cuidado com a pele hoje?',
        options: [
            { id: '5a', text: 'Não tenho rotina nenhuma, só lavo o rosto no banho', score: 0 },
            { id: '5b', text: 'Uso sabonete facial e hidratante às vezes', score: 1 },
            { id: '5c', text: 'Tenho uma rotina básica (limpeza + hidratante + protetor solar)', score: 2 },
            { id: '5d', text: 'Tenho rotina completa com ácidos, sérum, etc.', score: 3, flags: ['advanced'] },
        ],
    },
    {
        id: 6,
        text: 'Você sabe qual é o formato do seu rosto?',
        options: [
            { id: '6a', text: 'Não faço ideia', score: 0 },
            { id: '6b', text: 'Acho que sei, mas nunca fiz um diagnóstico real', score: 1 },
            { id: '6c', text: 'Sei o formato mas não sei o que fazer com essa informação', score: 2 },
            { id: '6d', text: 'Sei o formato e já adapto corte/barba com base nisso', score: 3, flags: ['advanced'] },
        ],
    },
    {
        id: 7,
        text: 'Se existisse um método passo a passo pra transformar seu rosto em semanas, você estaria disposto a seguir?',
        options: [
            { id: '7a', text: 'Com certeza, é exatamente o que eu preciso', score: 2 },
            { id: '7b', text: 'Sim, se fosse algo prático e sem enrolação', score: 2 },
            { id: '7c', text: 'Talvez, depende do investimento', score: 1 },
            { id: '7d', text: 'Duvido que funcione pra mim', score: 0, flags: ['skeptic'] },
        ],
    },
    {
        id: 8,
        text: 'Qual frase mais descreve sua situação agora?',
        options: [
            { id: '8a', text: 'Quero mudar o mais rápido possível, estou cansado de me sentir assim', score: 2 },
            { id: '8b', text: 'Quero melhorar, mas não tenho pressa', score: 1 },
            { id: '8c', text: 'Estou só curioso pra ver o que aparece', score: 0 },
            { id: '8d', text: 'Tenho um evento/situação específica chegando e quero estar no meu melhor', score: 2 },
        ],
    },
];

export const RESULTS: Record<string, ResultProfile> = {
    A: {
        id: 'A',
        title: 'Seu rosto tem potencial — mas está 100% travado.',
        body: 'Você está no ponto zero. Nunca teve um método, nunca fez um diagnóstico real, e está tomando decisões sobre sua aparência no escuro. A boa notícia? É exatamente aqui que a maior transformação acontece. Quem sai do zero pro método estruturado tem os resultados mais visíveis e mais rápidos. O Protocolo TSR foi feito pra te dar o mapa completo: diagnóstico facial, pele, corte, sobrancelha, definição do maxilar e estilo. 7 etapas, na ordem certa.',
        ctaText: 'Quero destravar meu potencial agora',
        ctaUrl: 'https://protocolo-tsr.com/checkout',
    },
    B: {
        id: 'B',
        title: 'Você já tentou. O problema nunca foi falta de esforço — foi falta de método.',
        body: 'Você não é preguiçoso. Já assistiu vídeos, já comprou produto, já tentou mudar. Mas sem um sistema estruturado, cada tentativa é um tiro no escuro. O Protocolo TSR organiza tudo que você já tentou fazer sozinho em 7 etapas com ordem, lógica e personalização pro SEU rosto. Não é mais informação — é o método certo.',
        ctaText: 'Quero parar de adivinhar e seguir o método',
        ctaUrl: 'https://protocolo-tsr.com/checkout',
    },
    C: {
        id: 'C',
        title: 'Você já está acima da média. Agora é hora de dominar os detalhes.',
        body: 'Você já tem uma base. Já cuida da pele, já pensa no corte, já se importa. Mas os detalhes que separam "bonito" de "impactante" exigem um nível de precisão que dicas soltas não entregam. O Protocolo TSR te dá as ferramentas avançadas: diagnóstico de proporções, enquadramento do olhar, definição do maxilar e estilo estratégico. É a diferença entre bom e memorável.',
        ctaText: 'Quero chegar no próximo nível',
        ctaUrl: 'https://protocolo-tsr.com/checkout',
    },
    D: {
        id: 'D',
        title: 'Você duvida que dá pra mudar. E tudo bem — os números falam por si.',
        body: 'Ceticismo é inteligente quando vem acompanhado de mente aberta. A verdade é que a maioria dos homens nem chegou perto de usar 30% do potencial que a própria genética já deu. Antes de decidir que "não tem jeito", você precisa ver o que acontece quando um método estruturado entra em ação. +5.000 caras já testaram. Os resultados estão na página. Veja por si mesmo — e tem garantia de 7 dias se não fizer sentido pra você.',
        ctaText: 'Quero ver se funciona pra mim',
        ctaUrl: 'https://protocolo-tsr.com/checkout',
    },
};

export function calculateResult(answers: Record<number, QuizOption>): ResultProfile {
    let totalScore = 0;
    let skepticFlags = 0;
    let triedFlags = 0;
    let advancedFlags = 0;

    Object.values(answers).forEach((option) => {
        totalScore += option.score;
        if (option.flags?.includes('skeptic')) skepticFlags++;
        if (option.flags?.includes('tried')) triedFlags++;
        if (option.flags?.includes('advanced')) advancedFlags++;
    });

    // Perfil D — cético
    if (skepticFlags >= 1) {
        return RESULTS['D'];
    }

    // Perfil C — já está avançado
    if (advancedFlags >= 2 || totalScore >= 12) {
        return RESULTS['C'];
    }

    // Perfil B — já tentou mas sem resultado
    if (triedFlags >= 1 || totalScore >= 6) {
        return RESULTS['B'];
    }

    // Perfil A — ponto zero
    return RESULTS['A'];
}
