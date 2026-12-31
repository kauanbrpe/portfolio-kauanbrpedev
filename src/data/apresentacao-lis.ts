import logo from "../assets/images/LIS LOGO SEM FUNDO.png";
import assistente from "../assets/images/lis-assistente.webp";
import calendarios from "../assets/images/lis-calendarios.webp";
import forum from "../assets/images/lis-forum.webp";
import parceiro from "../assets/images/lis-parceiro.webp";
import ana from "../assets/images/lis-persona-ana.webp";
import vania from "../assets/images/lis-persona-vania.webp";
import recomendacoes from "../assets/images/lis-recomendacoes.webp";
import squad from "../assets/images/lis-squad.webp";
import type { Apresentacao } from "./apresentacoes";

const EQUIPE = "Aniele Rodrigues da Silva, Kauan Henrique Silva de Lima, Letícia Guedes Felix, Rafael Demetrio Nicandido, Samuel Souza da Silva, Silas Jose Gomes, Thaís Karol Lima dos Santos, Vitória Celeste da Silva";

const PROTOTIPO = "https://www.figma.com/proto/toQzfLh2ksor9fki07mFX9/LÍS---Kickoff-2025.1?node-id=0-1";

const FOTOS = {
    calendarios: { src: calendarios, largura: 900, altura: 840 },
    recomendacoes: { src: recomendacoes, largura: 900, altura: 840 },
    forum: { src: forum, largura: 700, altura: 1053 },
    parceiro: { src: parceiro, largura: 700, altura: 1118 },
    assistente: { src: assistente, largura: 1000, altura: 722 },
    squad: { src: squad, largura: 1600, altura: 753 },
};

/** De onde vem cada dado do slide "Problema". */
const FONTES = {
    consulta: { nome: "Febrasgo/Datafolha, 2019", url: "https://medicinasa.com.br/estudo-da-febrasgo/" },
    desconforto: { nome: "Ipec/Gino-Canesten", url: "https://www.ginocanesten.com.br/ppksemtabu/estatisticas-sobre-saude-intima-feminina" },
    fertil: { nome: "Trocando Fraldas, 2021", url: "https://jornaldecampinas.com.br/55-das-brasileiras-nao-sabem-identificar-seu-periodo-fertil-aponta-estudo/" },
};

/** Recursos na ordem do slide; a coluna LÍS vem primeiro. */
const comparativo = (recursos: string[]) => {
    const tem = [
        [true, true, false, false],
        [true, false, false, true],
        [true, true, true, true],
        [true, false, false, false],
        [true, false, false, false],
        [true, true, true, true],
    ];
    return recursos.map((nome, i) => ({ nome, celulas: tem[i] }));
};

const planos = (t: { calendario: string; forum: string; assistente: string; plus: string; parceiro: string; mensal: string; anual: string; gratis: string }) => [
    { nome: t.calendario, celulas: [true, true, true] },
    { nome: t.forum, celulas: [true, true, true] },
    { nome: t.assistente, celulas: [true, true, true] },
    { nome: t.plus, celulas: [false, true, true] },
    { nome: t.parceiro, celulas: [false, false, true] },
    { nome: t.mensal, celulas: [t.gratis, "R$ 7,99", "R$ 9,99"] },
    { nome: t.anual, celulas: [t.gratis, "R$ 34,99", "R$ 39,99"] },
];

export const LIS: Apresentacao = {
    nome: "LÍS",
    fonte: "Montserrat:ital,wght@0,400;0,500;0,600;0,700;1,600;1,700",
    ilustracao: { src: logo, largura: 520, altura: 693, painel: true },
    conteudo: {
        pt: {
            subtitulo: "Seu bem-estar em cada fase",
            ficha: [
                { nome: "Squad 26", texto: EQUIPE },
                { nome: "Programa", texto: "Kickoff 2025.1, Centro Universitário Tiradentes e Porto Digital" },
                { nome: "Tema", texto: "ODS 3: Saúde e Bem-Estar" },
                { nome: "Minha parte", texto: "design do projeto: Figma, slide e posts da rede social" },
            ],
            links: [{ nome: "Ver protótipo no Figma", url: PROTOTIPO }],
            slides: [
                {
                    titulo: "Problema",
                    blocos: [
                        { titulo: "4 milhões", texto: "de brasileiras com 16 anos ou mais nunca foram ao ginecologista.", fonte: FONTES.consulta },
                        { titulo: "45%", texto: "das brasileiras sentem desconforto ao falar sobre saúde íntima.", fonte: FONTES.desconforto },
                        { titulo: "55%", texto: "das brasileiras não sabem identificar o seu período fértil.", fonte: FONTES.fertil },
                    ],
                },
                {
                    titulo: "Pesquisa de campo",
                    graficos: [
                        { pergunta: "Quanto você acha que sabe sobre saúde feminina?", respostas: [{ nome: "Pouco", valor: 57.6 }, { nome: "Muito", valor: 23.2 }, { nome: "Não sei", valor: 19.2 }] },
                        { pergunta: "Você utiliza algum aplicativo para acompanhar seu ciclo menstrual?", respostas: [{ nome: "Não", valor: 59 }, { nome: "Sim", valor: 41 }] },
                    ],
                },
                {
                    titulo: "Personas",
                    blocos: [
                        { foto: ana, titulo: "Ana Júlia", texto: "12 anos, estudante", itens: ["Cólicas excessivas", "Não tem apoio familiar"] },
                        { foto: vania, titulo: "Vânia Albuquerque", texto: "35 anos, empresária", itens: ["Dificuldade para regular suas emoções", "Procura informações para entender o período fértil"] },
                    ],
                },
                {
                    titulo: "Comparativo",
                    tabela: {
                        colunas: ["Recurso", "LÍS", "Flo", "Meu Calendário", "Clue"],
                        linhas: comparativo(["Inteligência artificial", "Personalização", "Calendário", "Acompanhamento das 4 fases", "Fórum TPM", "Modo parceiro"]),
                        nota: "Levantamento feito pelo squad em 2025.",
                    },
                },
                {
                    titulo: "Solução: calendários",
                    imagem: { ...FOTOS.calendarios, alt: "Duas telas do aplicativo: o calendário do mês com as quatro fases coloridas e o calendário da fase menstrual", credito: "Protótipo" },
                    texto: [
                        "A LÍS é um aplicativo para auxiliar nas 4 fases do ciclo: menstrual, folicular, ovulação e lútea.",
                        "Cada fase tem o seu próprio calendário e um conhecimento prévio sobre o que esperar dela, com uma IA personalizada para tirar dúvidas.",
                    ],
                },
                {
                    titulo: "Recomendações",
                    imagem: { ...FOTOS.recomendacoes, alt: "Duas telas do aplicativo: o menu com saúde, alimentação e relacionamento, e as recomendações de saúde", credito: "Protótipo" },
                    texto: [
                        "Recomendações de saúde, alimentação e exercícios físicos.",
                        "Orientações sobre como lidar com os relacionamentos, pessoais e sociais, em cada fase.",
                        "Direcionamento para tomadas de decisão no local de trabalho.",
                    ],
                },
                {
                    titulo: "Solução: Fórum TPM",
                    imagem: { ...FOTOS.forum, alt: "Tela do fórum com publicações de quatro usuárias contando como estão se sentindo", credito: "Protótipo" },
                    texto: ["Um local interativo para expressar emoções, com entretenimento e diversão."],
                },
                {
                    titulo: "Solução: modo parceiro",
                    imagem: { ...FOTOS.parceiro, alt: "Tela do modo parceiro, em que a assistente explica como apoiar a usuária durante a menstruação", credito: "Protótipo" },
                    texto: [
                        "Conecta a usuária a um amigo, familiar ou namorado, que pode acompanhar os calendários dela.",
                        "Quem acompanha recebe notificações dos períodos e de possíveis ajudas, com uma IA personalizada.",
                    ],
                },
                {
                    titulo: "Assistente LÍS x LÍS+",
                    imagem: { ...FOTOS.assistente, alt: "A mesma pergunta sobre cólicas nas duas assistentes: a LÍS dá uma resposta curta e a LÍS+, uma resposta completa com vídeo", credito: "Protótipo" },
                    texto: ["As duas respondem à mesma pergunta. A Assistente LÍS dá uma resposta curta e direta; a LÍS+ explica melhor e complementa com vídeo."],
                },
                {
                    titulo: "Plano de monetização",
                    tabela: {
                        colunas: ["Recurso", "Free", "LÍS+", "LÍS+ Modo parceiro"],
                        linhas: planos({ calendario: "Calendário dos ciclos", forum: "Fórum TPM", assistente: "Assistente LÍS", plus: "Assistente LÍS+", parceiro: "Modo parceiro", mensal: "Mensal", anual: "Anual", gratis: "Grátis" }),
                        nota: "O modo parceiro inclui até 2 dependentes; cada dependente a mais tem taxa de R$ 1,99.",
                    },
                },
                {
                    titulo: "Squad 26",
                    imagem: { ...FOTOS.squad, alt: "Os oito integrantes do squad sentados em volta de uma mesa com notebooks, de camiseta do Embarque Digital", credito: "Acervo do squad", legenda: [
                        { nome: "À esquerda, do mais perto para o mais longe", texto: "Samuel Souza da Silva, Letícia Guedes Felix, Rafael Demetrio Nicandido e Kauan Henrique Silva de Lima" },
                        { nome: "À direita, do mais perto para o mais longe", texto: "Aniele Rodrigues da Silva, Thaís Karol Lima dos Santos, Vitória Celeste da Silva e Silas Jose Gomes" },
                    ] },
                },
            ],
            fim: { titulo: "Agradecemos!", texto: "Uma rede de apoio personalizável na palma da sua mão!" },
        },
        en: {
            subtitulo: "Your well-being in every phase",
            ficha: [
                { nome: "Squad 26", texto: EQUIPE },
                { nome: "Program", texto: "Kickoff 2025.1, Centro Universitário Tiradentes and Porto Digital" },
                { nome: "Theme", texto: "SDG 3: Good Health and Well-Being" },
                { nome: "My role", texto: "project design: Figma prototype, slide deck and social media posts" },
            ],
            links: [{ nome: "View Figma prototype", url: PROTOTIPO }],
            slides: [
                {
                    titulo: "Problem",
                    blocos: [
                        { titulo: "4 million", texto: "Brazilian women aged 16 or older have never been to a gynecologist.", fonte: FONTES.consulta },
                        { titulo: "45%", texto: "of Brazilian women feel uncomfortable talking about intimate health.", fonte: FONTES.desconforto },
                        { titulo: "55%", texto: "of Brazilian women cannot identify their fertile window.", fonte: FONTES.fertil },
                    ],
                },
                {
                    titulo: "Field research",
                    graficos: [
                        { pergunta: "How much do you think you know about women's health?", respostas: [{ nome: "A little", valor: 57.6 }, { nome: "A lot", valor: 23.2 }, { nome: "Not sure", valor: 19.2 }] },
                        { pergunta: "Do you use an app to track your menstrual cycle?", respostas: [{ nome: "No", valor: 59 }, { nome: "Yes", valor: 41 }] },
                    ],
                },
                {
                    titulo: "Personas",
                    blocos: [
                        { foto: ana, titulo: "Ana Júlia", texto: "12 years old, student", itens: ["Severe cramps", "No family support"] },
                        { foto: vania, titulo: "Vânia Albuquerque", texto: "35 years old, business owner", itens: ["Difficulty regulating her emotions", "Looking for information to understand her fertile window"] },
                    ],
                },
                {
                    titulo: "Comparison",
                    tabela: {
                        colunas: ["Feature", "LÍS", "Flo", "Meu Calendário", "Clue"],
                        linhas: comparativo(["Artificial intelligence", "Personalization", "Calendar", "Tracking of all 4 phases", "PMS Forum", "Partner mode"]),
                        nota: "Comparison made by the squad in 2025.",
                    },
                },
                {
                    titulo: "Solution: calendars",
                    imagem: { ...FOTOS.calendarios, alt: "Two app screens: the monthly calendar with the four phases in color and the menstrual phase calendar", credito: "Prototype (screen in Portuguese)" },
                    texto: [
                        "LÍS is an app that supports women through the 4 phases of the cycle: menstrual, follicular, ovulation and luteal.",
                        "Each phase has its own calendar and an introduction to what to expect, with a personalized AI to answer questions.",
                    ],
                },
                {
                    titulo: "Recommendations",
                    imagem: { ...FOTOS.recomendacoes, alt: "Two app screens: the menu with health, nutrition and relationships, and the health recommendations", credito: "Prototype (screen in Portuguese)" },
                    texto: [
                        "Recommendations on health, nutrition and physical exercise.",
                        "Guidance on how to handle personal and social relationships in each phase.",
                        "Support for decision-making in the workplace.",
                    ],
                },
                {
                    titulo: "Solution: PMS Forum",
                    imagem: { ...FOTOS.forum, alt: "Forum screen with posts from four users sharing how they feel", credito: "Prototype (screen in Portuguese)" },
                    texto: ["An interactive place to express emotions, with entertainment and fun."],
                },
                {
                    titulo: "Solution: partner mode",
                    imagem: { ...FOTOS.parceiro, alt: "Partner mode screen, where the assistant explains how to support the user during her period", credito: "Prototype (screen in Portuguese)" },
                    texto: [
                        "It connects the user with a friend, relative or partner, who can follow her calendars.",
                        "That person receives notifications about each phase and ways to help, with a personalized AI.",
                    ],
                },
                {
                    titulo: "LÍS Assistant vs. LÍS+",
                    imagem: { ...FOTOS.assistente, alt: "The same question about cramps in both assistants: LÍS gives a short answer and LÍS+ gives a full answer with a video", credito: "Prototype (screen in Portuguese)" },
                    texto: ["Both answer the same question. The LÍS Assistant gives a short, direct answer; LÍS+ explains more and adds a video."],
                },
                {
                    titulo: "Monetization plan",
                    tabela: {
                        colunas: ["Feature", "Free", "LÍS+", "LÍS+ Partner mode"],
                        linhas: planos({ calendario: "Cycle calendars", forum: "PMS Forum", assistente: "LÍS Assistant", plus: "LÍS+ Assistant", parceiro: "Partner mode", mensal: "Monthly", anual: "Yearly", gratis: "Free" }),
                        nota: "Prices in Brazilian reais. Partner mode includes up to 2 dependents; each additional one costs R$ 1,99.",
                    },
                },
                {
                    titulo: "Squad 26",
                    imagem: { ...FOTOS.squad, alt: "The eight squad members sitting around a table with laptops, wearing Embarque Digital T-shirts", credito: "Squad's collection", legenda: [
                        { nome: "On the left, from nearest to farthest", texto: "Samuel Souza da Silva, Letícia Guedes Felix, Rafael Demetrio Nicandido and Kauan Henrique Silva de Lima" },
                        { nome: "On the right, from nearest to farthest", texto: "Aniele Rodrigues da Silva, Thaís Karol Lima dos Santos, Vitória Celeste da Silva and Silas Jose Gomes" },
                    ] },
                },
            ],
            fim: { titulo: "Thank you!", texto: "A customizable support network in the palm of your hand!" },
        },
        es: {
            subtitulo: "Tu bienestar en cada fase",
            ficha: [
                { nome: "Squad 26", texto: EQUIPE },
                { nome: "Programa", texto: "Kickoff 2025.1, Centro Universitário Tiradentes y Porto Digital" },
                { nome: "Tema", texto: "ODS 3: Salud y Bienestar" },
                { nome: "Mi parte", texto: "diseño del proyecto: Figma, presentación y publicaciones en redes sociales" },
            ],
            links: [{ nome: "Ver prototipo en Figma", url: PROTOTIPO }],
            slides: [
                {
                    titulo: "Problema",
                    blocos: [
                        { titulo: "4 millones", texto: "de brasileñas de 16 años o más nunca han ido al ginecólogo.", fonte: FONTES.consulta },
                        { titulo: "45 %", texto: "de las brasileñas sienten incomodidad al hablar sobre salud íntima.", fonte: FONTES.desconforto },
                        { titulo: "55 %", texto: "de las brasileñas no saben identificar su período fértil.", fonte: FONTES.fertil },
                    ],
                },
                {
                    titulo: "Investigación de campo",
                    graficos: [
                        { pergunta: "¿Cuánto crees que sabes sobre salud femenina?", respostas: [{ nome: "Poco", valor: 57.6 }, { nome: "Mucho", valor: 23.2 }, { nome: "No sé", valor: 19.2 }] },
                        { pergunta: "¿Usas alguna aplicación para seguir tu ciclo menstrual?", respostas: [{ nome: "No", valor: 59 }, { nome: "Sí", valor: 41 }] },
                    ],
                },
                {
                    titulo: "Personas",
                    blocos: [
                        { foto: ana, titulo: "Ana Júlia", texto: "12 años, estudiante", itens: ["Cólicos muy fuertes", "No tiene apoyo familiar"] },
                        { foto: vania, titulo: "Vânia Albuquerque", texto: "35 años, empresaria", itens: ["Dificultad para regular sus emociones", "Busca información para entender el período fértil"] },
                    ],
                },
                {
                    titulo: "Comparativa",
                    tabela: {
                        colunas: ["Función", "LÍS", "Flo", "Meu Calendário", "Clue"],
                        linhas: comparativo(["Inteligencia artificial", "Personalización", "Calendario", "Seguimiento de las 4 fases", "Foro SPM", "Modo pareja"]),
                        nota: "Comparación hecha por el squad en 2025.",
                    },
                },
                {
                    titulo: "Solución: calendarios",
                    imagem: { ...FOTOS.calendarios, alt: "Dos pantallas de la aplicación: el calendario del mes con las cuatro fases en colores y el calendario de la fase menstrual", credito: "Prototipo (pantalla en portugués)" },
                    texto: [
                        "LÍS es una aplicación que acompaña las 4 fases del ciclo: menstrual, folicular, ovulación y lútea.",
                        "Cada fase tiene su propio calendario e información previa sobre qué esperar, con una IA personalizada para resolver dudas.",
                    ],
                },
                {
                    titulo: "Recomendaciones",
                    imagem: { ...FOTOS.recomendacoes, alt: "Dos pantallas de la aplicación: el menú con salud, alimentación y relaciones, y las recomendaciones de salud", credito: "Prototipo (pantalla en portugués)" },
                    texto: [
                        "Recomendaciones de salud, alimentación y ejercicio físico.",
                        "Orientación sobre cómo manejar las relaciones personales y sociales en cada fase.",
                        "Apoyo para tomar decisiones en el lugar de trabajo.",
                    ],
                },
                {
                    titulo: "Solución: Foro SPM",
                    imagem: { ...FOTOS.forum, alt: "Pantalla del foro con publicaciones de cuatro usuarias que cuentan cómo se sienten", credito: "Prototipo (pantalla en portugués)" },
                    texto: ["Un lugar interactivo para expresar emociones, con entretenimiento y diversión."],
                },
                {
                    titulo: "Solución: modo pareja",
                    imagem: { ...FOTOS.parceiro, alt: "Pantalla del modo pareja, en la que la asistente explica cómo apoyar a la usuaria durante la menstruación", credito: "Prototipo (pantalla en portugués)" },
                    texto: [
                        "Conecta a la usuaria con un amigo, un familiar o su pareja, que puede seguir sus calendarios.",
                        "Esa persona recibe notificaciones de los períodos y de cómo puede ayudar, con una IA personalizada.",
                    ],
                },
                {
                    titulo: "Asistente LÍS vs. LÍS+",
                    imagem: { ...FOTOS.assistente, alt: "La misma pregunta sobre cólicos en las dos asistentes: LÍS da una respuesta corta y LÍS+, una respuesta completa con video", credito: "Prototipo (pantalla en portugués)" },
                    texto: ["Las dos responden a la misma pregunta. La Asistente LÍS da una respuesta corta y directa; LÍS+ explica más y agrega un video."],
                },
                {
                    titulo: "Plan de monetización",
                    tabela: {
                        colunas: ["Función", "Free", "LÍS+", "LÍS+ Modo pareja"],
                        linhas: planos({ calendario: "Calendario de los ciclos", forum: "Foro SPM", assistente: "Asistente LÍS", plus: "Asistente LÍS+", parceiro: "Modo pareja", mensal: "Mensual", anual: "Anual", gratis: "Gratis" }),
                        nota: "Precios en reales brasileños. El modo pareja incluye hasta 2 dependientes; cada uno adicional cuesta R$ 1,99.",
                    },
                },
                {
                    titulo: "Squad 26",
                    imagem: { ...FOTOS.squad, alt: "Los ocho integrantes del squad sentados alrededor de una mesa con laptops, con camisetas de Embarque Digital", credito: "Archivo del squad", legenda: [
                        { nome: "A la izquierda, del más cercano al más lejano", texto: "Samuel Souza da Silva, Letícia Guedes Felix, Rafael Demetrio Nicandido y Kauan Henrique Silva de Lima" },
                        { nome: "A la derecha, del más cercano al más lejano", texto: "Aniele Rodrigues da Silva, Thaís Karol Lima dos Santos, Vitória Celeste da Silva y Silas Jose Gomes" },
                    ] },
                },
            ],
            fim: { titulo: "¡Gracias!", texto: "¡Una red de apoyo personalizable en la palma de tu mano!" },
        },
    },
};
