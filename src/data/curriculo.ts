import { STACK_CATEGORIES } from "./stacks";

/*
 * Conteúdo do currículo. A janela "Ver meu CV" e o PDF são montados a partir daqui:
 * basta alterar este arquivo para atualizar os dois.
 */
interface Item {
    titulo: string;
    local: string;
    periodo?: string;
    detalhe?: string;
    descricao?: string;
    stacks?: string;
}

export const PESSOA = {
    nome: "Kauan Henrique Silva de Lima",
    cargo: "Desenvolvedor ServiceNow",
};

export const CONTATOS = [
    { nome: "Site", texto: "dev.kauanbrpe.com.br", href: "https://dev.kauanbrpe.com.br/" },
    { nome: "Telefone", texto: "81 98431-3288", href: "tel:+5581984313288" },
    { nome: "E-mail", texto: "dev@kauanbrpe.com.br", href: "mailto:dev@kauanbrpe.com.br" },
    { nome: "LinkedIn", texto: "/in/kauanbrpe", href: "https://www.linkedin.com/in/kauanbrpe/" },
    { nome: "GitHub", texto: "/kauanbrpe", href: "https://github.com/kauanbrpe" },
];

export const OBJETIVO =
    "Atuar na área de tecnologia com foco em desenvolvimento de software, contribuindo com soluções robustas, escaláveis e alinhadas às metas estratégicas da empresa. Busco aplicar minha experiência em projetos com arquitetura moderna, boas práticas de engenharia e metodologias ágeis, sempre com atenção à qualidade do código, performance e experiência do usuário. Tenho como prioridade o aprendizado contínuo, a colaboração em equipe e a entrega de valor real por meio da tecnologia.";

/* As mesmas da seção Stacks do portfólio */
export const TECNOLOGIAS = STACK_CATEGORIES.map(({ title, items }) => ({
    nome: title,
    lista: items.map(({ name }) => name).join(", "),
}));

export const SECOES: { titulo: string; itens: Item[] }[] = [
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
];
