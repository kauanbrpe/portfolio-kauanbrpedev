import type { Language, Translated } from "../hooks/use-language";
import { STACK_CATEGORIES } from "./stacks";

/*
 * Conteúdo do currículo. A janela do currículo e o PDF são montados a partir daqui:
 * basta alterar este arquivo para atualizar os dois. O inglês segue o modelo
 * americano: resumo, tópicos com verbos de ação, datas à direita e papel carta.
 */
interface Item {
    titulo: string;
    local: string;
    periodo?: string;
    detalhe?: string;
    descricao?: string;
    topicos?: string[];
    stacks?: string;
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
    /** Datas alinhadas à direita do título, como nos currículos americanos. */
    datasADireita: boolean;
    arquivo: string;
}

export const NOME = "Kauan Henrique Silva de Lima";

/* As mesmas da seção Stacks do portfólio */
const tecnologias = (language: Language) =>
    STACK_CATEGORIES.map(({ title, items }) => ({
        nome: title[language],
        valores: items.map(({ name }) => name).join(", "),
    }));

const SITE = { texto: "dev.kauanbrpe.com.br", href: "https://dev.kauanbrpe.com.br/" };
const EMAIL = { texto: "dev@kauanbrpe.com.br", href: "mailto:dev@kauanbrpe.com.br" };
const LINKEDIN = { nome: "LinkedIn", texto: "/in/kauanbrpe", href: "https://www.linkedin.com/in/kauanbrpe/" };
const GITHUB = { nome: "GitHub", texto: "/kauanbrpe", href: "https://github.com/kauanbrpe" };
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
                        descricao: "Efetivado como Desenvolvedor ServiceNow na mesma empresa, após o período de estágio.",
                        stacks: "ServiceNow, JavaScript, AngularJS, Bootstrap",
                    },
                    {
                        titulo: "Estagiário ServiceNow",
                        local: "Extreme Digital Experience",
                        periodo: "Fev de 2026 - Dez de 2026",
                        descricao:
                            "Atuei no desenvolvimento e suporte na plataforma ServiceNow, configurando Business Rules, Client Scripts e Flow Designer. Auxiliei na automação de processos de ITSM, na criação de itens de catálogo e na sustentação de fluxos, garantindo soluções ágeis e alinhadas às melhores práticas.",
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
                        periodo: "Mai de 2025 - Jun de 2025",
                        descricao:
                            "Fui o responsável pelo design de um aplicativo focado no bem-estar da mulher. Ele oferece calendários detalhados para monitorar os ciclos menstrual, folicular, de ovulação e lúteo, além de um modo parceiro, para que um amigo, um familiar ou o próprio parceiro acompanhe e compreenda o estado de sua companheira.",
                        stacks: "Figma, Design Thinking",
                    },
                    {
                        titulo: "ControlDesk",
                        local: "Residência Tecnológica do Porto Digital, Extreme Digital Experience",
                        periodo: "Ago de 2025 - Dez de 2025",
                        descricao:
                            "Fui o responsável por toda a programação de um sistema de requisição de equipamentos de TI na plataforma ServiceNow: tabelas, Record Producers e fluxos no Flow Designer. As automações informam ao usuário final em qual etapa está a sua solicitação.",
                        stacks: "ServiceNow, JavaScript",
                    },
                    {
                        titulo: "Tech Voz",
                        local: "Centro Universitário Tiradentes de Pernambuco",
                        detalhe: "Experiência Extensionista I",
                        periodo: "Mar de 2026 - Jun de 2026",
                        descricao:
                            "Ensino de lógica de programação para crianças de 8 a 10 anos, residentes no bairro de Sítio Novo, em Olinda, e atendidas pela ONG Nossa Voz.",
                    },
                    {
                        titulo: "RomeuConnect",
                        local: "Centro Universitário Tiradentes de Pernambuco",
                        detalhe: "Experiência Extensionista II",
                        periodo: "Ago de 2026 - Dez de 2026",
                        descricao:
                            "Desenvolvimento do sistema das Obras Sociais Padre Romeu da Fonte, ONG sem fins lucrativos do bairro da Torre, no Recife, para otimizar os processos da instituição e ampliar o alcance de suas ações.",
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
                texto: "ServiceNow Developer with hands-on experience in Business Rules, Client Scripts, Flow Designer and ITSM process automation, plus academic projects in software development and UI design. Focused on code quality, performance and user experience, with an emphasis on teamwork, continuous learning and delivering real value through technology.",
            },
            {
                titulo: "Professional Experience",
                itens: [
                    {
                        titulo: "ServiceNow Developer",
                        local: "Extreme Digital Experience, Recife, Brazil",
                        periodo: "Jan 2027 – Present",
                        topicos: ["Hired as a permanent ServiceNow Developer after completing the internship at the same company."],
                        stacks: "ServiceNow, JavaScript, AngularJS, Bootstrap",
                    },
                    {
                        titulo: "ServiceNow Intern",
                        local: "Extreme Digital Experience, Recife, Brazil",
                        periodo: "Feb 2026 – Dec 2026",
                        topicos: [
                            "Developed and supported applications on the ServiceNow platform, configuring Business Rules, Client Scripts and Flow Designer.",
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
                            "Contributed to a management system for Obras Sociais Padre Romeu da Fonte, a nonprofit in Recife, to streamline its processes and extend the reach of its work.",
                        ],
                    },
                    {
                        titulo: "Tech Voz",
                        local: "Centro Universitário Tiradentes de Pernambuco",
                        periodo: "Mar 2026 – Jun 2026",
                        topicos: [
                            "Contributed to a project teaching programming logic to children aged 8 to 10 supported by the NGO Nossa Voz in Olinda, Brazil.",
                        ],
                    },
                    {
                        titulo: "ControlDesk",
                        local: "Porto Digital Technology Residency, Extreme Digital Experience",
                        periodo: "Aug 2025 – Dec 2025",
                        topicos: [
                            "Developed the entire IT equipment request system on ServiceNow, including tables, Record Producers and Flow Designer flows.",
                            "Automated status updates so end users know which stage their request is at.",
                        ],
                        stacks: "ServiceNow, JavaScript",
                    },
                    {
                        titulo: "LÍS",
                        local: "Porto Digital Technology Residency",
                        periodo: "May 2025 – Jun 2025",
                        topicos: [
                            "Designed a women's health app with detailed menstrual cycle calendars and a partner mode for friends, relatives and partners.",
                        ],
                        stacks: "Figma, Design Thinking",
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
            { titulo: "Technical Skills", lista: tecnologias("en") },
        ],
    },
};
