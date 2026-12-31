import type { Language, Translated } from "../hooks/use-language";
import { STACK_CATEGORIES } from "./stacks";

/*
 * Conteúdo do currículo. A janela do currículo e o PDF são montados a partir daqui:
 * basta alterar este arquivo para atualizar os dois. O inglês segue o modelo
 * americano: resumo, tópicos com verbos de ação, datas à direita e papel carta.
 * O espanhol segue o modelo do México: perfil, habilidades, experiência, formação,
 * projetos, reconhecimentos e idiomas, sem foto, idade ou estado civil, em papel carta.
 */
interface Item {
    titulo: string;
    local: string;
    periodo?: string;
    detalhe?: string;
    descricao?: string;
    topicos?: string[];
    stacks?: string;
    /** Página do projeto neste site: "/projetos/lis". */
    pagina?: string;
}

export interface Secao {
    titulo: string;
    texto?: string;
    /** Linhas "Nome: valores". */
    lista?: { nome: string; valores: string }[];
    itens?: Item[];
}

interface Curriculo {
    cargo: string;
    contatos: { nome: string; texto: string; href?: string }[];
    secoes: Secao[];
    papel: "A4" | "LETTER";
    /** Datas alinhadas à direita do título, como nos currículos americanos e mexicanos. */
    datasADireita: boolean;
    arquivo: string;
}

/** Avisa a página do projeto que a pessoa veio do currículo, para o "Voltar" trazer de volta para cá. */
export const linkDoProjeto = (pagina: string) => `${pagina}?de=curriculo`;

export const NOME = "Kauan Henrique Silva de Lima";

/* As mesmas da seção Stacks do portfólio */
const tecnologias = (language: Language) =>
    STACK_CATEGORIES.map(({ title, items }) => ({
        nome: title[language],
        valores: items.map(({ name }) => name).join(", "),
    }));

export const SITE = { texto: "dev.kauanbrpe.com.br", href: "https://dev.kauanbrpe.com.br/" };
const EMAIL = { texto: "dev@kauanbrpe.com.br", href: "mailto:dev@kauanbrpe.com.br" };
const LINKEDIN = { nome: "LinkedIn", texto: "/in/kauanbrpe", href: "https://www.linkedin.com/in/kauanbrpe/" };
const GITHUB = { nome: "GitHub", texto: "/kauanbrpe", href: "https://github.com/kauanbrpe" };
const STACKS_ROMEUCONNECT = "Next.js, React, TypeScript, Tailwind CSS, PostgreSQL, Prisma, MongoDB, Mongoose, JWT, Zod, Vercel AI SDK";
const TELEFONE = "tel:+5581984313288";

export const CURRICULO: Translated<Curriculo> = {
    pt: {
        cargo: "Desenvolvedor ServiceNow",
        arquivo: "Curriculo-Kauan-Lima.pdf",
        papel: "A4",
        datasADireita: false,
        contatos: [
            { nome: "Site", ...SITE },
            { nome: "Telefone", texto: "81 98431-3288", href: TELEFONE },
            { nome: "E-mail", ...EMAIL },
            LINKEDIN,
            GITHUB,
        ],
        secoes: [
            {
                titulo: "Objetivo Profissional",
                texto: "Atuar na área de tecnologia com foco em desenvolvimento de software, contribuindo com soluções robustas, escaláveis e alinhadas às metas estratégicas da empresa. Busco aplicar minha experiência em projetos com arquitetura moderna, boas práticas de engenharia e metodologias ágeis, sempre com atenção à qualidade do código, performance e experiência do usuário. Tenho como prioridade o aprendizado contínuo, a colaboração em equipe e a entrega de valor real por meio da tecnologia.",
            },
            { titulo: "Tecnologias", lista: tecnologias("pt") },
            {
                titulo: "Experiência Profissional",
                itens: [
                    {
                        titulo: "Desenvolvedor ServiceNow",
                        local: "Extreme Digital Experience",
                        periodo: "Jan de 2027 - Presente",
                        descricao: 
                            "Efetivado após o período de estágio. Faço parte do time de sustentação, atuando em três projetos nas áreas de Supplier Lifecycle Operations (SLO), Customer Service Management (CSM) e IT Service Management (ITSM), na resolução de incidentes e itens de requisição.",
                        stacks: "ServiceNow, JavaScript, AngularJS, Bootstrap",
                    },
                    {
                        titulo: "Estagiário ServiceNow",
                        local: "Extreme Digital Experience",
                        periodo: "Fev de 2026 - Dez de 2026",
                        descricao:
                            "Atuei no desenvolvimento e suporte na plataforma ServiceNow, configurando Business Rules, Client Scripts e Flow Designer. Auxiliei na automação de processos de ITSM, na criação de itens de catálogo e na sustentação de fluxos, garantindo soluções ágeis e alinhadas às melhores práticas. Resolvi mais de 50 incidentes e itens de requisição no time de sustentação.",
                        stacks: "ServiceNow, JavaScript, AngularJS, Bootstrap",
                    },
                ],
            },
            {
                titulo: "Projetos Acadêmicos",
                itens: [
                    {
                        titulo: "LÍS",
                        local: "Residência Tecnológica do Porto Digital",
                        detalhe: "Kickoff 2025.1",
                        periodo: "Mai de 2025 - Jun de 2025",
                        descricao:
                            "Fui o responsável pelo design de um aplicativo focado no bem-estar da mulher. Ele oferece calendários detalhados para monitorar os ciclos menstrual, folicular, de ovulação e lúteo, além de um modo parceiro, para que um amigo, um familiar ou o próprio parceiro acompanhe e compreenda o estado de sua companheira.",
                        stacks: "Figma, Design Thinking",
                        pagina: "/projetos/lis",
                    },
                    {
                        titulo: "ControlDesk",
                        local: "Residência Tecnológica do Porto Digital, Extreme Digital Experience",
                        detalhe: "RiseUp 2025.2",
                        periodo: "Ago de 2025 - Dez de 2025",
                        descricao:
                            "Fui o responsável por toda a programação de um sistema de requisição de equipamentos de TI na plataforma ServiceNow: tabelas, Record Producers e fluxos no Flow Designer. As automações informam ao usuário final em qual etapa está a sua solicitação.",
                        stacks: "ServiceNow, JavaScript",
                        pagina: "/projetos/controldesk",
                    },
                    {
                        titulo: "Tech Voz",
                        pagina: "/projetos/techvoz",
                        local: "Centro Universitário Tiradentes de Pernambuco",
                        detalhe: "Experiência Extensionista I",
                        periodo: "Mar de 2026 - Jun de 2026",
                        descricao:
                            "Ensino de lógica de programação para crianças de 8 a 10 anos, residentes no bairro de Sítio Novo, em Olinda, e atendidas pela ONG Nossa Voz. Fiquei responsável pela documentação e pelos arquivos do projeto, registrando as atividades de cada visita à ONG.",
                    },
                    {
                        titulo: "RomeuConnect",
                        local: "Centro Universitário Tiradentes de Pernambuco",
                        detalhe: "Experiência Extensionista II",
                        periodo: "Ago de 2026 - Dez de 2026",
                        descricao:
                            "Sistema de gestão das Obras Sociais Padre Romeu da Fonte, ONG sem fins lucrativos do Recife. Fui o responsável pela estrutura do projeto, pela escolha das tecnologias e pela programação do back-end, além de fazer a ponte entre a equipe e a organização. Também desenvolvi um chatbot com IA que apresenta as ações e os serviços da ONG aos assistidos.",
                        stacks: STACKS_ROMEUCONNECT,
                        pagina: "/projetos/romeuconnect",
                    },
                ],
            },
            {
                titulo: "Formação Acadêmica",
                itens: [
                    {
                        titulo: "Análise e Desenvolvimento de Sistemas",
                        local: "Centro Universitário Tiradentes - Tecnólogo",
                        detalhe: "Embarque Digital",
                        periodo: "Mar de 2025 - 2027 (Em andamento)",
                    },
                    {
                        titulo: "AWS re/Start",
                        local: "Instituto Aliança",
                        detalhe: "Curso de Extensão - Universidade Estadual do Ceará",
                        periodo: "Ago de 2025 - Dez de 2025",
                    },
                ],
            },
            { titulo: "Idiomas", texto: "Português (nativo), Inglês (básico a intermediário), Espanhol (básico)." },
        ],
    },
    en: {
        cargo: "ServiceNow Developer",
        arquivo: "Resume-Kauan-Lima.pdf",
        papel: "LETTER",
        datasADireita: true,
        contatos: [
            { nome: "Location", texto: "Recife, PE, Brazil" },
            { nome: "Phone", texto: "+55 81 98431-3288", href: TELEFONE },
            { nome: "Email", ...EMAIL },
            { nome: "Website", ...SITE },
            LINKEDIN,
            GITHUB,
        ],
        secoes: [
            {
                titulo: "Summary",
                texto: "ServiceNow Developer with hands-on experience supporting Supplier Lifecycle Operations (SLO), Customer Service Management (CSM) and IT Service Management (ITSM) projects, working with Business Rules, Client Scripts and Flow Designer. Background in back-end development and UI design through academic projects. Focused on code quality, performance and user experience, with an emphasis on teamwork, continuous learning and delivering real value through technology.",
            },
            {
                titulo: "Professional Experience",
                itens: [
                    {
                        titulo: "ServiceNow Developer",
                        local: "Extreme Digital Experience, Recife, Brazil",
                        periodo: "Jan 2027 – Present",
                        topicos: [
                            "Hired as a permanent employee after completing the internship.",
                            "Support three projects across Supplier Lifecycle Operations, Customer Service Management and ITSM.",
                            "Troubleshoot and resolve incidents and requested items as part of the support team.",
                        ],
                        stacks: "ServiceNow, JavaScript, AngularJS, Bootstrap",
                    },
                    {
                        titulo: "ServiceNow Intern",
                        local: "Extreme Digital Experience, Recife, Brazil",
                        periodo: "Feb 2026 – Dec 2026",
                        topicos: [
                            "Developed and supported applications on the ServiceNow platform, configuring Business Rules, Client Scripts and Flow Designer.",
                            "Resolved more than 50 incidents and requested items as part of the support team.",
                            "Helped automate ITSM processes and create service catalog items.",
                            "Supported and maintained existing flows in line with platform best practices.",
                        ],
                        stacks: "ServiceNow, JavaScript, AngularJS, Bootstrap",
                    },
                ],
            },
            {
                titulo: "Academic Projects",
                itens: [
                    {
                        titulo: "RomeuConnect",
                        local: "Centro Universitário Tiradentes de Pernambuco",
                        periodo: "Aug 2026 – Dec 2026",
                        topicos: [
                            "Designed the project structure, selected the tech stack and developed the back end of a management system for Obras Sociais Padre Romeu da Fonte, a nonprofit in Recife.",
                            "Built an AI chatbot that presents the organization's work and services to the people it serves.",
                            "Served as the liaison between the project team and the organization.",
                        ],
                        stacks: STACKS_ROMEUCONNECT,
                        pagina: "/projetos/romeuconnect",
                    },
                    {
                        titulo: "Tech Voz",
                        pagina: "/projetos/techvoz",
                        local: "Centro Universitário Tiradentes de Pernambuco",
                        periodo: "Mar 2026 – Jun 2026",
                        topicos: [
                            "Documented every on-site session and managed project files for an initiative teaching programming logic to children aged 8 to 10 at the NGO Nossa Voz in Olinda, Brazil.",
                        ],
                    },
                    {
                        titulo: "ControlDesk",
                        local: "Porto Digital Technology Residency, Extreme Digital Experience",
                        detalhe: "RiseUp 2025.2",
                        periodo: "Aug 2025 – Dec 2025",
                        topicos: [
                            "Developed the entire IT equipment request system on ServiceNow, including tables, Record Producers and Flow Designer flows.",
                            "Automated status updates so end users know which stage their request is at.",
                        ],
                        stacks: "ServiceNow, JavaScript",
                        pagina: "/projetos/controldesk",
                    },
                    {
                        titulo: "LÍS",
                        local: "Porto Digital Technology Residency",
                        detalhe: "Kickoff 2025.1",
                        periodo: "May 2025 – Jun 2025",
                        topicos: [
                            "Designed a women's health app with detailed menstrual cycle calendars and a partner mode for friends, relatives and partners.",
                        ],
                        stacks: "Figma, Design Thinking",
                        pagina: "/projetos/lis",
                    },
                ],
            },
            {
                titulo: "Education",
                itens: [
                    {
                        titulo: "Associate Degree (Tecnólogo) in Systems Analysis and Development",
                        local: "Centro Universitário Tiradentes",
                        detalhe: "Embarque Digital program",
                        periodo: "Mar 2025 – 2027 (Expected)",
                    },
                    {
                        titulo: "AWS re/Start",
                        local: "Instituto Aliança",
                        detalhe: "Extension course, Universidade Estadual do Ceará",
                        periodo: "Aug 2025 – Dec 2025",
                    },
                ],
            },
            {
                titulo: "Awards",
                lista: [
                    { nome: "Outstanding Student", valores: "Porto Digital Technology Residency, second half of 2025" },
                    { nome: "4th Place, EDX SkillUp", valores: "ControlDesk, second half of 2025" },
                    { nome: "7th Place, Kickoff Demoday", valores: "LÍS, first half of 2025" },
                ],
            },
            { titulo: "Technical Skills", lista: tecnologias("en") },
            { titulo: "Languages", texto: "Portuguese (Native), English (Basic to Intermediate), Spanish (Basic)" },
        ],
    },
    es: {
        cargo: "Desarrollador ServiceNow",
        arquivo: "CV-Kauan-Lima.pdf",
        papel: "LETTER",
        datasADireita: true,
        contatos: [
            { nome: "Ubicación", texto: "Recife, Brasil" },
            { nome: "Celular", texto: "+55 81 98431-3288", href: TELEFONE },
            { nome: "Correo", ...EMAIL },
            { nome: "Sitio web", ...SITE },
            LINKEDIN,
            GITHUB,
        ],
        secoes: [
            {
                titulo: "Perfil profesional",
                texto: "Desarrollador ServiceNow con experiencia práctica en proyectos de Supplier Lifecycle Operations (SLO), Customer Service Management (CSM) e IT Service Management (ITSM), trabajando con Business Rules, Client Scripts y Flow Designer. Cuento con experiencia en desarrollo back-end y diseño de interfaces en proyectos académicos, con enfoque en calidad de código, trabajo en equipo y aprendizaje continuo.",
            },
            {
                titulo: "Habilidades técnicas",
                lista: tecnologias("es"),
            },
            {
                titulo: "Experiencia laboral",
                itens: [
                    {
                        titulo: "Desarrollador ServiceNow",
                        local: "Extreme Digital Experience, Recife, Brasil",
                        periodo: "Ene 2027 – Actualidad",
                        topicos: [
                            "Contratado de forma permanente al concluir las prácticas profesionales.",
                            "Doy soporte a tres proyectos en las áreas de Supplier Lifecycle Operations, Customer Service Management e ITSM.",
                            "Analizo y resuelvo incidentes y solicitudes (RITM) como parte del equipo de soporte.",
                        ],
                        stacks: "ServiceNow, JavaScript, AngularJS, Bootstrap",
                    },
                    {
                        titulo: "Practicante ServiceNow",
                        local: "Extreme Digital Experience, Recife, Brasil",
                        periodo: "Feb 2026 – Dic 2026",
                        topicos: [
                            "Desarrollé y di soporte a aplicaciones en ServiceNow, configurando Business Rules, Client Scripts y Flow Designer.",
                            "Resolví más de 50 incidentes y solicitudes (RITM) como parte del equipo de soporte.",
                            "Apoyé la automatización de procesos de ITSM y la creación de artículos del catálogo de servicios.",
                            "Di mantenimiento a flujos existentes conforme a las mejores prácticas de la plataforma.",
                        ],
                        stacks: "ServiceNow, JavaScript, AngularJS, Bootstrap",
                    },
                ],
            },
            {
                titulo: "Formación académica",
                itens: [
                    {
                        titulo: "Tecnólogo (similar al TSU) en Análisis y Desarrollo de Sistemas",
                        local: "Centro Universitário Tiradentes",
                        detalhe: "Programa Embarque Digital",
                        periodo: "Mar 2025 – 2027 (En curso)",
                    },
                    {
                        titulo: "AWS re/Start",
                        local: "Instituto Aliança",
                        detalhe: "Curso de extensión, Universidade Estadual do Ceará",
                        periodo: "Ago 2025 – Dic 2025",
                    },
                ],
            },
            {
                titulo: "Proyectos académicos",
                itens: [
                    {
                        titulo: "RomeuConnect",
                        local: "Centro Universitário Tiradentes de Pernambuco",
                        periodo: "Ago 2026 – Dic 2026",
                        topicos: [
                            "Definí la estructura del proyecto, elegí las tecnologías y desarrollé el back-end del sistema de gestión de una ONG de Recife.",
                            "Desarrollé un chatbot con IA que presenta las acciones y los servicios de la organización a las personas que atiende.",
                            "Fui el enlace entre el equipo del proyecto y la organización.",
                        ],
                        stacks: STACKS_ROMEUCONNECT,
                        pagina: "/projetos/romeuconnect",
                    },
                    {
                        titulo: "Tech Voz",
                        pagina: "/projetos/techvoz",
                        local: "Centro Universitário Tiradentes de Pernambuco",
                        periodo: "Mar 2026 – Jun 2026",
                        topicos: [
                            "Documenté cada visita y administré los archivos de un proyecto de enseñanza de lógica de programación para niños de 8 a 10 años atendidos por la ONG Nossa Voz, en Olinda, Brasil.",
                        ],
                    },
                    {
                        titulo: "ControlDesk",
                        local: "Residencia Tecnológica de Porto Digital, Extreme Digital Experience",
                        detalhe: "RiseUp 2025.2",
                        periodo: "Ago 2025 – Dic 2025",
                        topicos: [
                            "Desarrollé todo el sistema de solicitud de equipos de TI en ServiceNow: tablas, Record Producers y flujos en Flow Designer.",
                            "Automaticé los avisos de estado para que el usuario final sepa en qué etapa está su solicitud.",
                        ],
                        stacks: "ServiceNow, JavaScript",
                        pagina: "/projetos/controldesk",
                    },
                    {
                        titulo: "LÍS",
                        local: "Residencia Tecnológica de Porto Digital",
                        detalhe: "Kickoff 2025.1",
                        periodo: "May 2025 – Jun 2025",
                        topicos: [
                            "Diseñé una aplicación de salud de la mujer con calendarios detallados del ciclo menstrual y un modo pareja.",
                        ],
                        stacks: "Figma, Design Thinking",
                        pagina: "/projetos/lis",
                    },
                ],
            },
            {
                titulo: "Reconocimientos",
                lista: [
                    { nome: "Alumno Destacado", valores: "Residencia Tecnológica de Porto Digital, segundo semestre de 2025" },
                    { nome: "4.º lugar, SkillUp de EDX", valores: "ControlDesk, segundo semestre de 2025" },
                    { nome: "7.º lugar, Demoday del Kickoff", valores: "LÍS, primer semestre de 2025" },
                ],
            },
            {
                titulo: "Idiomas",
                texto: "Portugués (nativo), Inglés (básico a intermedio), Español (básico)",
            },
        ],
    },
};
