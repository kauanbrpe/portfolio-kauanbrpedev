import type { ComponentProps, FC } from "react";
import { FaAws, FaNodeJs, FaReact } from "react-icons/fa6";
import { SiGooglegemini, SiJavascript, SiMongodb, SiNextdotjs, SiPostgresql, SiTailwindcss, SiTypescript } from "react-icons/si";
import chatbot from "../assets/images/romeuconnect-chatbot.webp";
import fotoPadre from "../assets/images/romeuconnect-foto-padre.webp";
import fotoServir from "../assets/images/romeuconnect-foto-servir.webp";
import ilustracaoPadre from "../assets/images/romeuconnect-padre.webp";
import painel from "../assets/images/romeuconnect-painel.webp";
import siteObras from "../assets/images/romeuconnect-site.webp";
import voluntarios from "../assets/images/romeuconnect-voluntarios.webp";
import type { Translated } from "../hooks/use-language";
import { CONTROLDESK } from "./apresentacao-controldesk";
import { LIS } from "./apresentacao-lis";
import { TECHVOZ } from "./apresentacao-techvoz";

/*
 * Apresentações dos projetos, abertas em /projetos/<slug>. Todas usam a mesma
 * tela (core-components/apresentacao.tsx); as cores de cada uma ficam no
 * index.css, em [data-apresentacao="<slug>"].
 */
interface Imagem {
    src: string;
    largura: number;
    altura: number;
    alt: string;
    credito: string;
    /** Quem aparece na foto, embaixo dela. */
    legenda?: { nome: string; texto: string }[];
}

interface Tecnologia {
    grupo: string;
    itens: { nome: string; icone: FC<ComponentProps<"svg">> }[];
}

export interface Slide {
    titulo: string;
    frase?: { texto: string; autor: string };
    imagem?: Imagem;
    texto?: string[];
    /** Vários cartões lado a lado, cada um com o seu título. */
    blocos?: { titulo: string; texto?: string; itens?: string[]; foto?: string; fonte?: { nome: string; url: string } }[];
    /** Lista com um nome em destaque, logo abaixo do texto. */
    itens?: { nome: string; texto: string }[];
    /** Cartões numerados, na ordem. */
    passos?: string[];
    /** Fotos da equipe, com o nome embaixo. */
    pessoas?: { nome: string; foto: string }[];
    /** Barras com a porcentagem de cada resposta. */
    graficos?: { pergunta: string; respostas: { nome: string; valor: number }[] }[];
    tabela?: { colunas: string[]; linhas: { nome: string; celulas: (string | boolean)[] }[]; nota?: string };
    tecnologias?: Tecnologia[];
}

interface Conteudo {
    subtitulo: string;
    ficha: { nome: string; texto: string }[];
    links?: { nome: string; url: string }[];
    slides: Slide[];
    fim: { titulo: string; texto: string };
}

export interface Apresentacao {
    nome: string;
    /** Famílias no formato do Google Fonts; o nome de cada uma fica no index.css. */
    fonte: string;
    /** Com `painel`, a imagem é um logo e fica no centro de um painel colorido. */
    ilustracao: { src: string; largura: number; altura: number; painel?: boolean };
    conteudo: Translated<Conteudo>;
}

const CODIGO = "https://github.com/breno-nlima/projeto-extensionista-ll";
const EQUIPE = "Breno Nascimento Lima, Dayanne Thaís da Silva e Souza, Fábio Pereira de Sousa, Gustavo Rufino Barros, Kauan Henrique Silva de Lima, Nicholas Bradlay Nery Galvão";

/** As fotos são as mesmas nos três idiomas; só a descrição e o crédito mudam. */
const FOTOS = {
    padre: { src: fotoPadre, largura: 533, altura: 800 },
    servir: { src: fotoServir, largura: 365, altura: 547 },
    voluntarios: { src: voluntarios, largura: 600, altura: 800 },
    site: { src: siteObras, largura: 1600, altura: 689 },
    painel: { src: painel, largura: 1600, altura: 956 },
    chatbot: { src: chatbot, largura: 680, altura: 960 },
};

const tecnologias = (t: Record<"linguagens" | "ia" | "bancos" | "estilo" | "execucao" | "nuvem", string>): Tecnologia[] => [
    { grupo: t.linguagens, itens: [{ nome: "TypeScript", icone: SiTypescript }, { nome: "JavaScript", icone: SiJavascript }] },
    { grupo: "Front-end", itens: [{ nome: "React", icone: FaReact }] },
    { grupo: "Back-end", itens: [{ nome: "Next.js", icone: SiNextdotjs }] },
    { grupo: t.ia, itens: [{ nome: "Gemini", icone: SiGooglegemini }] },
    { grupo: t.bancos, itens: [{ nome: "PostgreSQL", icone: SiPostgresql }, { nome: "MongoDB", icone: SiMongodb }] },
    { grupo: t.estilo, itens: [{ nome: "Tailwind CSS", icone: SiTailwindcss }] },
    { grupo: t.execucao, itens: [{ nome: "Node.js", icone: FaNodeJs }] },
    { grupo: t.nuvem, itens: [{ nome: "AWS S3", icone: FaAws }] },
];

export const APRESENTACOES: Record<string, Apresentacao> = {
    lis: LIS,
    controldesk: CONTROLDESK,
    techvoz: TECHVOZ,
    romeuconnect: {
        nome: "RomeuConnect",
        fonte: "Poppins:ital,wght@0,400;0,500;0,600;0,700;1,600",
        ilustracao: { src: ilustracaoPadre, largura: 843, altura: 1086 },
        conteudo: {
            pt: {
                subtitulo: "Sistema de gestão das Obras Sociais Padre Romeu da Fonte",
                ficha: [
                    { nome: "Estudantes", texto: EQUIPE },
                    { nome: "Orientador", texto: "Jonathan da Silva Bandeira" },
                    { nome: "Disciplinas", texto: "Inglês para Computação IV, Inteligência Artificial e Experiência Extensionista II - Centro Universitário Tiradentes de Pernambuco" },
                    { nome: "Minha parte", texto: "estrutura do projeto, escolha das tecnologias, back-end, chatbot com IA e a ponte entre a equipe e a organização" },
                ],
                links: [{ nome: "Ver código no GitHub", url: CODIGO }],
                slides: [
                    {
                        titulo: "Quem foi Padre Romeu da Fonte?",
                        imagem: { ...FOTOS.padre, alt: "Padre Romeu sorrindo dentro da igreja, de batina preta e faixa magenta", credito: "Sacerdos Photo" },
                        texto: [
                            "Monsenhor Romeu José Gusmão da Fonte nasceu em 13 de maio de 1929, na Avenida Manoel Borba, 629, no bairro da Boa Vista. Desde cedo sentiu o chamado para o sacerdócio e, em 20 de junho de 1954, foi ordenado padre no Seminário de Olinda.",
                            "Atuou em paróquias no bairro de Afogados, no Recife, e na Igreja Matriz de Paudalho, no interior do estado, antes de chegar, em 1958, à Paróquia de Nossa Senhora do Rosário e Santa Luzia, no bairro da Torre, onde auxiliou o Padre Amaury. Em 1961, tornou-se o pároco.",
                            "Na Torre, aterrou um antigo lixão para construir moradias, a atual Vila Santa Luzia, e criou um centro comunitário, a Clínica Santa Luzia: o ponto de partida das Obras Sociais Padre Romeu da Fonte, que levam o seu nome, há 33 anos.",
                            "Permaneceu na Paróquia da Torre por mais de 60 anos, até 22 de março de 2026, dia do seu falecimento.",
                        ],
                    },
                    {
                        titulo: "O que são as Obras Sociais Padre Romeu da Fonte?",
                        frase: { texto: "Sou feliz porque posso servir", autor: "Padre Romeu" },
                        imagem: { ...FOTOS.servir, alt: "Padre Romeu, de camisa branca, lendo sobre uma mesa", credito: "Diário de Pernambuco" },
                        texto: [
                            "As Obras Sociais Padre Romeu da Fonte atendem cerca de 1.000 famílias em duas comunidades da Zona Oeste do Recife: a Comunidade do Cardoso, no bairro da Madalena, e a Vila Santa Luzia, no bairro da Torre.",
                            "A organização oferece atividades educacionais para crianças e adultos, atendimento médico na Clínica Santa Luzia e assistência alimentar na Casa do Pão, no bairro de Santo Antônio, no centro do Recife, e em áreas próximas à paróquia.",
                            "Uma vez por ano, em setembro, acontece a Ação Solidária, um grande mutirão em que a organização realiza, em um único dia, o mesmo número de atendimentos que costuma fazer em um ano inteiro. Além dos serviços de sempre, há corte de cabelo, cuidados de beleza, assistência jurídica e muito mais. Com médicos voluntários e centenas de pessoas inspiradas pelo Padre Romeu, a organização tem orgulho de dizer que é feliz por poder servir.",
                        ],
                    },
                    {
                        titulo: "Visão geral: o problema",
                        texto: [
                            "Um dos problemas da organização é o cadastro manual dos assistidos, feito em sua maior parte no papel ou em planilhas do Excel.",
                            "Isso gera retrabalho, e muitas vezes os registros se perdem em meio a tantos papéis e planilhas.",
                        ],
                    },
                    {
                        titulo: "Visão geral: a solução proposta",
                        imagem: { ...FOTOS.voluntarios, alt: "Equipe de voluntários de colete azul atrás de mesas cheias de cestas básicas", credito: "Acervo da organização" },
                        texto: [
                            "Como solução, criamos o RomeuConnect, o sistema de gestão da ONG Obras Sociais Padre Romeu da Fonte. Ele reúne em um só lugar o cadastro dos assistidos, das atividades, da equipe e de todos os serviços que a organização oferece a quem atende.",
                        ],
                    },
                    {
                        titulo: "Visão geral: como foi construído",
                        imagem: { ...FOTOS.site, alt: "Página inicial do site da organização, com menu e botão de doação", credito: "Aplicação" },
                        texto: [
                            "Desenvolvemos o projeto de ponta a ponta, do back-end ao front-end, com dois bancos de dados: um relacional, para dados estruturados como assistidos e atividades, e um não relacional, para os logs e as mensagens de WhatsApp.",
                            "Também criamos um chatbot para tirar dúvidas e informar sobre doações, endereços e muito mais.",
                        ],
                    },
                    {
                        titulo: "Solução: detalhes técnicos",
                        imagem: { ...FOTOS.painel, alt: "Painel de gestão com os totais de assistidos, famílias, pastorais e atendimentos do mês", credito: "Aplicação" },
                        tecnologias: tecnologias({ linguagens: "Linguagens", ia: "IA", bancos: "Bancos de dados", estilo: "Estilização", execucao: "Ambiente de execução", nuvem: "Nuvem" }),
                    },
                    {
                        titulo: "Integração com IA: detalhes técnicos",
                        imagem: { ...FOTOS.chatbot, alt: "Conversa com o assistente virtual, que responde a uma pessoa interessada em ser voluntária", credito: "Aplicação" },
                        texto: [
                            "O chatbot atende o público das Obras Sociais Padre Romeu da Fonte com rapidez e de forma acessível. Ele responde sobre como doar, os endereços da instituição, a vida e o legado do Padre Romeu e a Paróquia da Torre.",
                            "Com IA generativa (Gemini 3.5 Flash Lite), ele entende a linguagem natural e responde de forma clara e acolhedora.",
                        ],
                    },
                    {
                        titulo: "Considerações finais",
                        blocos: [
                            { titulo: "Impactos esperados", texto: "Uma redução significativa do tempo que os assistidos passam na fila de atendimento e uma melhora no cadastro de novos assistidos." },
                            { titulo: "Próximos passos", texto: "Treinar os setores que vão usar o sistema, fazer melhorias e gerenciar os chamados." },
                            { titulo: "Limitações e desafios", texto: "Como muitas pessoas trabalham na organização, foi muito difícil reunir um grande número de respostas nos formulários." },
                        ],
                    },
                ],
                fim: { titulo: "Agradecemos!", texto: "Em homenagem ao legado de Monsenhor Romeu, que agora também segue vivo na tecnologia." },
            },
            en: {
                subtitulo: "Management system for the Father Romeu da Fonte Social Works",
                ficha: [
                    { nome: "Students", texto: EQUIPE },
                    { nome: "Advisor", texto: "Jonathan da Silva Bandeira" },
                    { nome: "Courses", texto: "English for Computing IV, Artificial Intelligence and Community Outreach Project II - Centro Universitário Tiradentes de Pernambuco" },
                    { nome: "My role", texto: "project structure, choice of tech stack, back end, AI chatbot and liaison between the team and the organization" },
                ],
                links: [{ nome: "View code on GitHub", url: CODIGO }],
                slides: [
                    {
                        titulo: "Who was Father Romeu da Fonte?",
                        imagem: { ...FOTOS.padre, alt: "Father Romeu smiling inside the church, wearing a black cassock and a magenta sash", credito: "Sacerdos Photo" },
                        texto: [
                            "Monsignor Romeu José Gusmão da Fonte was born on May 13, 1929, at 629 Manoel Borba Avenue, in Recife's Boa Vista neighborhood. He felt called to the priesthood from an early age and was ordained at the Olinda Seminary on June 20, 1954.",
                            "He served in parishes in Recife's Afogados neighborhood and at the Mother Church of Paudalho, in the interior of the state, before arriving in 1958 at the Parish of Our Lady of the Rosary and Saint Lucy, in the Torre neighborhood, where he assisted Father Amaury. In 1961, he became the parish priest.",
                            "In Torre, he had an old garbage dump filled in to build housing, now known as Vila Santa Luzia, and established a community center, the Santa Luzia Clinic. It was the starting point, 33 years ago, for the Father Romeu da Fonte Social Works, which bears his name.",
                            "He remained at the Torre parish for more than 60 years, until March 22, 2026, the day he died.",
                        ],
                    },
                    {
                        titulo: "What are the Father Romeu da Fonte Social Works?",
                        frase: { texto: "I am happy because I can serve", autor: "Father Romeu" },
                        imagem: { ...FOTOS.servir, alt: "Father Romeu, in a white shirt, reading at a desk", credito: "Diário de Pernambuco" },
                        texto: [
                            "The Father Romeu da Fonte Social Works serve approximately 1,000 families in two communities in Recife's West Zone: the Cardoso community, in the Madalena neighborhood, and Vila Santa Luzia, in the Torre neighborhood.",
                            "The organization provides educational activities for children and adults, medical care at the Santa Luzia Clinic, and food assistance at Casa do Pão, in the Santo Antônio neighborhood in downtown Recife, as well as in areas near the parish.",
                            "Once a year, in September, it holds a large-scale outreach event called Ação Solidária (Solidarity Action), providing in a single day as many services as it normally does in an entire year. These range from its usual services to haircuts, beauty treatments, legal assistance and more. With volunteer doctors and hundreds of other volunteers inspired by Father Romeu, the organization is proud to say that it is happy to serve.",
                        ],
                    },
                    {
                        titulo: "Overview: the problem",
                        texto: [
                            "One of the organization's problems is that beneficiaries are registered manually, mostly on paper or in Excel spreadsheets.",
                            "This leads to rework, and records are often lost among so many papers and spreadsheets.",
                        ],
                    },
                    {
                        titulo: "Overview: the proposed solution",
                        imagem: { ...FOTOS.voluntarios, alt: "Volunteers in blue vests standing behind tables full of food baskets", credito: "Organization's collection" },
                        texto: [
                            "Our solution was RomeuConnect, the management system for the NGO Father Romeu da Fonte Social Works. It brings together in one place the registration of beneficiaries, activities, staff members and all the services the organization provides to the people it serves.",
                        ],
                    },
                    {
                        titulo: "Overview: how it was built",
                        imagem: { ...FOTOS.site, alt: "Home page of the organization's website, with a menu and a donation button", credito: "Application (screen in Portuguese)" },
                        texto: [
                            "We built the project full stack, covering both the back end and the front end, with two databases: a relational one for structured data, such as beneficiaries and activities, and a non-relational one for logs and WhatsApp messages.",
                            "We also created a chatbot to answer questions about donations, addresses and more.",
                        ],
                    },
                    {
                        titulo: "Solution: technical details",
                        imagem: { ...FOTOS.painel, alt: "Management dashboard showing totals for beneficiaries, families, pastoral groups and monthly services", credito: "Application (screen in Portuguese)" },
                        tecnologias: tecnologias({ linguagens: "Languages", ia: "AI", bancos: "Databases", estilo: "Styling", execucao: "Runtime", nuvem: "Cloud" }),
                    },
                    {
                        titulo: "AI integration: technical details",
                        imagem: { ...FOTOS.chatbot, alt: "Conversation with the virtual assistant, which is replying to someone who wants to volunteer", credito: "Application (screen in Portuguese)" },
                        texto: [
                            "The chatbot offers the public quick and accessible support on behalf of the Father Romeu da Fonte Social Works. It answers questions about how to donate, the institution's addresses, Father Romeu's life and legacy, and the Torre parish.",
                            "Powered by generative AI (Gemini 3.5 Flash Lite), it understands natural language and replies in a clear, welcoming tone.",
                        ],
                    },
                    {
                        titulo: "Final remarks",
                        blocos: [
                            { titulo: "Expected impact", texto: "A significant reduction in the time beneficiaries spend waiting in line, as well as a better registration process for new beneficiaries." },
                            { titulo: "Next steps", texto: "Training the departments that will use the system, making improvements and managing support requests." },
                            { titulo: "Limitations and challenges", texto: "Because so many people work for the organization, it was very difficult to collect a large number of form responses." },
                        ],
                    },
                ],
                fim: { titulo: "Thank you!", texto: "In honor of Monsignor Romeu's legacy, which now lives on in technology as well." },
            },
            es: {
                subtitulo: "Sistema de gestión de las Obras Sociais Padre Romeu da Fonte",
                ficha: [
                    { nome: "Estudiantes", texto: EQUIPE },
                    { nome: "Asesor", texto: "Jonathan da Silva Bandeira" },
                    { nome: "Asignaturas", texto: "Inglés para Computación IV, Inteligencia Artificial y Experiencia de Extensión Universitaria II - Centro Universitário Tiradentes de Pernambuco" },
                    { nome: "Mi parte", texto: "estructura del proyecto, elección de las tecnologías, back-end, chatbot con IA y enlace entre el equipo y la organización" },
                ],
                links: [{ nome: "Ver código en GitHub", url: CODIGO }],
                slides: [
                    {
                        titulo: "¿Quién fue el Padre Romeu da Fonte?",
                        imagem: { ...FOTOS.padre, alt: "El Padre Romeu sonriendo dentro de la iglesia, con sotana negra y faja magenta", credito: "Sacerdos Photo" },
                        texto: [
                            "Monseñor Romeu José Gusmão da Fonte nació el 13 de mayo de 1929, en la avenida Manoel Borba, 629, en el barrio de Boa Vista, en Recife. Desde muy joven sintió el llamado al sacerdocio y, el 20 de junio de 1954, fue ordenado sacerdote en el Seminario de Olinda.",
                            "Sirvió en parroquias del barrio de Afogados, en Recife, y en la Iglesia Matriz de Paudalho, en el interior del estado, antes de llegar, en 1958, a la Parroquia de Nuestra Señora del Rosario y Santa Lucía, en el barrio de Torre, donde ayudó al Padre Amaury. En 1961 se convirtió en el párroco.",
                            "En Torre rellenó un antiguo basurero para construir viviendas, la actual Vila Santa Luzia, y creó un centro comunitario, la Clínica Santa Luzia: el punto de partida, hace 33 años, de las Obras Sociais Padre Romeu da Fonte, que llevan su nombre.",
                            "Permaneció en la parroquia de Torre durante más de 60 años, hasta el 22 de marzo de 2026, día de su fallecimiento.",
                        ],
                    },
                    {
                        titulo: "¿Qué son las Obras Sociais Padre Romeu da Fonte?",
                        frase: { texto: "Soy feliz porque puedo servir", autor: "Padre Romeu" },
                        imagem: { ...FOTOS.servir, alt: "El Padre Romeu, con camisa blanca, leyendo sobre una mesa", credito: "Diário de Pernambuco" },
                        texto: [
                            "Las Obras Sociais Padre Romeu da Fonte atienden a cerca de 1.000 familias en dos comunidades de la zona oeste de Recife: la Comunidad del Cardoso, en el barrio de Madalena, y Vila Santa Luzia, en el barrio de Torre.",
                            "La organización ofrece actividades educativas para niños y adultos, atención médica en la Clínica Santa Luzia y asistencia alimentaria en la Casa do Pão, en el barrio de Santo Antônio, en el centro de Recife, y en zonas cercanas a la parroquia.",
                            "Una vez al año, en septiembre, se celebra la Ação Solidária (Acción Solidaria), una gran jornada en la que la organización realiza, en un solo día, la misma cantidad de atenciones que suele hacer en un año entero. Además de los servicios habituales, hay cortes de cabello, tratamientos de belleza, asistencia jurídica y mucho más. Con médicos voluntarios y cientos de personas inspiradas por el Padre Romeu, la organización se enorgullece de decir que es feliz de poder servir.",
                        ],
                    },
                    {
                        titulo: "Panorama general: el problema",
                        texto: [
                            "Uno de los problemas de la organización es el registro manual de los beneficiarios, que se hace en su mayor parte en papel o en hojas de cálculo de Excel.",
                            "Esto obliga a repetir el trabajo, y muchas veces los registros se pierden entre tantos papeles y hojas de cálculo.",
                        ],
                    },
                    {
                        titulo: "Panorama general: la solución propuesta",
                        imagem: { ...FOTOS.voluntarios, alt: "Equipo de voluntarios con chalecos azules detrás de mesas llenas de canastas de alimentos", credito: "Archivo de la organización" },
                        texto: [
                            "Como solución creamos RomeuConnect, el sistema de gestión de la ONG Obras Sociais Padre Romeu da Fonte. Reúne en un solo lugar el registro de los beneficiarios, las actividades, el equipo y todos los servicios que la organización ofrece a las personas que atiende.",
                        ],
                    },
                    {
                        titulo: "Panorama general: cómo se construyó",
                        imagem: { ...FOTOS.site, alt: "Página de inicio del sitio de la organización, con menú y botón para donar", credito: "Aplicación (pantalla en portugués)" },
                        texto: [
                            "Desarrollamos el proyecto de principio a fin, del back-end al front-end, con dos bases de datos: una relacional, para datos estructurados como beneficiarios y actividades, y una no relacional, para los logs y los mensajes de WhatsApp.",
                            "También creamos un chatbot para resolver dudas e informar sobre donaciones, direcciones y mucho más.",
                        ],
                    },
                    {
                        titulo: "Solución: detalles técnicos",
                        imagem: { ...FOTOS.painel, alt: "Panel de gestión con los totales de beneficiarios, familias, pastorales y atenciones del mes", credito: "Aplicación (pantalla en portugués)" },
                        tecnologias: tecnologias({ linguagens: "Lenguajes", ia: "IA", bancos: "Bases de datos", estilo: "Estilos", execucao: "Entorno de ejecución", nuvem: "Nube" }),
                    },
                    {
                        titulo: "Integración con IA: detalles técnicos",
                        imagem: { ...FOTOS.chatbot, alt: "Conversación con el asistente virtual, que responde a una persona interesada en ser voluntaria", credito: "Aplicación (pantalla en portugués)" },
                        texto: [
                            "El chatbot atiende al público de las Obras Sociais Padre Romeu da Fonte de forma rápida y accesible. Responde preguntas sobre cómo donar, las direcciones de la institución, la vida y el legado del Padre Romeu y la parroquia de Torre.",
                            "Con IA generativa (Gemini 3.5 Flash Lite), entiende el lenguaje natural y responde con un tono claro y acogedor.",
                        ],
                    },
                    {
                        titulo: "Consideraciones finales",
                        blocos: [
                            { titulo: "Impactos esperados", texto: "Una reducción significativa del tiempo que los beneficiarios pasan en la fila de atención y una mejora en el registro de nuevos beneficiarios." },
                            { titulo: "Próximos pasos", texto: "Capacitar a las áreas que usarán el sistema, hacer mejoras y gestionar las solicitudes de soporte." },
                            { titulo: "Limitaciones y desafíos", texto: "Como muchas personas trabajan en la organización, fue muy difícil reunir una gran cantidad de respuestas en los formularios." },
                        ],
                    },
                ],
                fim: { titulo: "¡Gracias!", texto: "En homenaje al legado de Monseñor Romeu, que ahora también sigue vivo en la tecnología." },
            },
        },
    },
};
