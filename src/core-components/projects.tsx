import { useId, useRef, type ReactNode } from "react";
import logoControlDesk from "../assets/images/Imagem do WhatsApp de 2025-11-26 à(s) 13.47.51_b063add1-depositphotos-bgremover (1).png";
import imgPadreRomeu from "../assets/images/486772425_2180222339102982_6590822658095949303_n.jpg";
import logoLis from "../assets/images/LIS LOGO SEM FUNDO.png";
import logoNossaVoz from "../assets/images/nossa-voz-logo.webp";
import logoObrasSociais from "../assets/images/romeuconnect-logo.webp";
import Button from "../components/button";
import LogosParceiros from "../components/logos-parceiros";
import Modal from "../components/modal";
import Resumo from "../components/resumo";
import Section from "../components/section";
import Text from "../components/text";
import { useLanguage } from "../hooks/use-language";

const TEXTOS = {
    pt: {
        titulo: "Projetos",
        confira: "Confira o projeto",
        lerMais: "Ler mais",
        lerMaisSobre: "Ler mais sobre",
        citacao: "A Torre é minha vida; se eu sair daqui um dia, que eu saia sem falar mais",
        foto: "Kauan, ainda criança, abraçado com Padre Romeu",
        legenda: "Eu e Padre Romeu na minha primeira comunhão. 19 de novembro de 2016. Paróquia da Torre.",
        lis: {
            subtitle: "Saúde da Mulher",
            logoAlt: "Logo LÍS",
            result: "7ª colocação no Demoday do Kickoff 2025.1",
            paragraphs: [
                "A LÍS é um aplicativo focado no bem-estar da mulher. Ele oferece calendários detalhados para monitorar os ciclos menstrual, folicular, de ovulação e lúteo. Além disso, inclui um modo parceiro, permitindo que um amigo, um familiar ou o próprio parceiro acompanhe e compreenda o estado de sua companheira, promovendo o apoio mútuo.",
                "Fui o responsável pelo design do projeto, fazendo o Figma, o slide e os posts da rede social.",
                "Esse projeto foi finalista do Demoday do Kickoff 2025.1, representando, com mais dois projetos, o Centro Universitário Tiradentes - Recife. No segundo semestre de 2025, a LÍS foi uma das selecionadas para apresentar na Arena Educação no REC'n'Play 2025, o maior evento gratuito de tecnologia do Brasil.",
            ],
        },
        controldesk: {
            subtitle: "Requisição de equipamentos de TI",
            logoAlt: "Logo ControlDesk",
            result: "4ª colocação no SkillUp da EDX 2025.2",
            paragraphs: [
                "O ControlDesk é uma aplicação voltada para requisição de equipamentos de TI, feita na ServiceNow. Em vez de pedidos espalhados e sem retorno, tudo fica centralizado em um só lugar, e as automações informam ao usuário final em qual etapa está a sua solicitação, do pedido à conclusão.",
                "Fui o responsável por toda a programação do projeto: as tabelas, que guardam e organizam os dados; os Record Producers, formulários por onde o usuário faz o pedido; e os fluxos no Flow Designer, que automatizam o andamento de cada solicitação.",
                "Esse projeto foi um desafio proposto pela Extreme Digital Experience, pela Residência Tecnológica do Porto Digital, e me permitiu aplicar a ServiceNow na prática, da modelagem dos dados à automação do processo.",
            ],
        },
        techvoz: {
            subtitle: "Lógica de programação para crianças",
            logoAlt: "Logo da Associação Nossa Voz em Ação",
            result: "Experiência Extensionista I - Centro Universitário Tiradentes de Pernambuco",
            paragraphs: [
                "O Tech Voz consiste no ensino de lógica de programação para crianças de 8 a 10 anos, residentes no bairro de Sítio Novo, em Olinda, e atendidas pela ONG Nossa Voz, situada no mesmo bairro.",
                "Fiquei responsável pela documentação e pelos arquivos do projeto, colocando no papel tudo o que foi feito nos dias em que fomos à ONG.",
                "A lógica é a base de qualquer programa: organizar as ideias, dividir um problema em partes menores e definir, passo a passo, como chegar à solução. Aprendida ainda na infância, ela estimula o raciocínio, a criatividade e a autonomia, habilidades que servem para a escola e para a vida, dentro e fora da tecnologia.",
                "Ao levar esse ensino às crianças da comunidade, o projeto une a universidade ao trabalho social da ONG, aproxima os pequenos da computação desde cedo e usa a tecnologia como ferramenta de inclusão.",
            ],
        },
        romeuconnect: {
            subtitle: "Sistema das Obras Sociais Padre Romeu da Fonte",
            logoAlt: "Logo das Obras Sociais Padre Romeu da Fonte",
            result: "Experiência Extensionista II - Centro Universitário Tiradentes de Pernambuco",
            paragraphs: [
                "O projeto consiste no desenvolvimento do Sistema das Obras Sociais Padre Romeu da Fonte, uma ONG sem fins lucrativos localizada no bairro da Torre, Zona Oeste do Recife.",
                "Fui o responsável por toda a estrutura do projeto, pela escolha das tecnologias e pela programação do back-end, além de fazer a ponte entre os integrantes do projeto e a organização. O sistema usa Next.js, React, TypeScript e Tailwind CSS, com PostgreSQL e MongoDB como bancos de dados. Também desenvolvi o chatbot com inteligência artificial da organização, que apresenta tudo o que ela faz e proporciona aos seus assistidos.",
                "O sistema foi desenvolvido para modernizar e fortalecer o impacto social da instituição que orgulhosamente carrega o nome do Padre Romeu da Fonte. Reconhecido por sua profunda dedicação às causas sociais e pelo olhar atento aos mais vulneráveis, Padre Romeu deixou um legado eterno de solidariedade, fé e transformação comunitária.",
                "Este sistema nasce com o propósito de honrar essa memória, utilizando a tecnologia como ferramenta para otimizar os processos da ONG, ampliar o alcance de suas ações e garantir que o amor ao próximo, que sempre guiou a vida do Padre Romeu, continue gerando frutos e transformando realidades.",
            ],
        },
    },
    en: {
        titulo: "Projects",
        confira: "View project",
        lerMais: "Read more",
        lerMaisSobre: "Read more about",
        citacao: "Torre is my life; if I leave here one day, may I leave no longer speaking",
        foto: "Kauan as a child, hugging Father Romeu",
        legenda: "Father Romeu and me at my First Communion. November 19, 2016. Paróquia da Torre.",
        lis: {
            subtitle: "Women's Health",
            logoAlt: "LÍS logo",
            result: "7th place at the Kickoff Demoday 2025.1",
            paragraphs: [
                "LÍS is an app focused on women's well-being. It offers detailed calendars to track the menstrual, follicular, ovulation and luteal phases. It also includes a partner mode, so a friend, a relative or the partner can follow and understand how she is doing, encouraging mutual support.",
                "I was responsible for the project's design, creating the Figma prototype, the slide deck and the social media posts.",
                "The project was a finalist at the Kickoff Demoday 2025.1, representing Centro Universitário Tiradentes - Recife along with two other projects. In the second half of 2025, LÍS was one of the projects selected to present at the Education Arena at REC'n'Play 2025, the largest free technology event in Brazil.",
            ],
        },
        controldesk: {
            subtitle: "IT equipment requests",
            logoAlt: "ControlDesk logo",
            result: "4th place at EDX SkillUp 2025.2",
            paragraphs: [
                "ControlDesk is an application for requesting IT equipment, built on ServiceNow. Instead of scattered requests with no follow-up, everything is centralized in one place, and automations tell the end user which stage their request is at, from submission to completion.",
                "I was responsible for all of the project's development: the tables, which store and organize the data; the Record Producers, the forms users fill in to make a request; and the Flow Designer flows, which automate the progress of each request.",
                "The project was a challenge set by Extreme Digital Experience through the Porto Digital Technology Residency, and it let me apply ServiceNow in practice, from data modeling to process automation.",
            ],
        },
        techvoz: {
            subtitle: "Programming logic for children",
            logoAlt: "Associação Nossa Voz em Ação logo",
            result: "Community Outreach Project I - Centro Universitário Tiradentes de Pernambuco",
            paragraphs: [
                "Tech Voz teaches programming logic to children aged 8 to 10 who live in the Sítio Novo neighborhood, in Olinda, and are supported by the NGO Nossa Voz, located in the same neighborhood.",
                "I was responsible for the project's documentation and files, recording everything that was done on the days we visited the NGO.",
                "Logic is the foundation of any program: organizing ideas, breaking a problem into smaller parts and defining, step by step, how to reach the solution. Learned in childhood, it encourages reasoning, creativity and independence, skills that are useful at school and in life, inside and outside technology.",
                "By bringing these lessons to the children of the community, the project connects the university with the NGO's social work, introduces the kids to computing early on and uses technology as a tool for inclusion.",
            ],
        },
        romeuconnect: {
            subtitle: "System for Obras Sociais Padre Romeu da Fonte",
            logoAlt: "Obras Sociais Padre Romeu da Fonte logo",
            result: "Community Outreach Project II - Centro Universitário Tiradentes de Pernambuco",
            paragraphs: [
                "The project is the development of a system for Obras Sociais Padre Romeu da Fonte, a nonprofit organization located in the Torre neighborhood, in the West Zone of Recife.",
                "I was responsible for the entire project structure, the choice of tech stack and the back-end development, and I also served as the liaison between the project team and the organization. The system uses Next.js, React, TypeScript and Tailwind CSS, with PostgreSQL and MongoDB as databases. I also built the organization's AI chatbot, which presents everything it does and provides for the people it serves.",
                "The system was developed to modernize and strengthen the social impact of the institution that proudly bears the name of Father Romeu da Fonte. Known for his deep dedication to social causes and his care for the most vulnerable, Father Romeu left a lasting legacy of solidarity, faith and community transformation.",
                "This system was created to honor that memory, using technology to streamline the NGO's processes, extend the reach of its work and ensure that the love for others that always guided Father Romeu's life keeps bearing fruit and transforming lives.",
            ],
        },
    },
    es: {
        titulo: "Proyectos",
        confira: "Ver proyecto",
        lerMais: "Leer más",
        lerMaisSobre: "Leer más sobre",
        citacao: "Torre es mi vida; si un día salgo de aquí, que salga sin hablar más",
        foto: "Kauan, de niño, abrazado al Padre Romeu",
        legenda: "El Padre Romeu y yo en mi primera comunión. 19 de noviembre de 2016. Paróquia da Torre.",
        lis: {
            subtitle: "Salud de la mujer",
            logoAlt: "Logo de LÍS",
            result: "7.º lugar en el Demoday del Kickoff 2025.1",
            paragraphs: [
                "LÍS es una aplicación enfocada en el bienestar de la mujer. Ofrece calendarios detallados para monitorear las fases menstrual, folicular, de ovulación y lútea. Además, incluye un modo pareja, que permite que un amigo, un familiar o la propia pareja acompañe y comprenda cómo está ella, promoviendo el apoyo mutuo.",
                "Fui responsable del diseño del proyecto: el prototipo en Figma, la presentación y las publicaciones en redes sociales.",
                "El proyecto fue finalista del Demoday del Kickoff 2025.1, en representación del Centro Universitário Tiradentes - Recife junto con otros dos proyectos. En el segundo semestre de 2025, LÍS fue uno de los proyectos seleccionados para presentarse en la Arena Educação de REC'n'Play 2025, el mayor evento gratuito de tecnología de Brasil.",
            ],
        },
        controldesk: {
            subtitle: "Solicitud de equipos de TI",
            logoAlt: "Logo de ControlDesk",
            result: "4.º lugar en el SkillUp de EDX 2025.2",
            paragraphs: [
                "ControlDesk es una aplicación para solicitar equipos de TI, desarrollada en ServiceNow. En lugar de pedidos dispersos y sin seguimiento, todo queda centralizado en un solo lugar, y las automatizaciones informan al usuario final en qué etapa está su solicitud, desde el pedido hasta la conclusión.",
                "Fui responsable de toda la programación del proyecto: las tablas, que guardan y organizan los datos; los Record Producers, formularios donde el usuario hace el pedido; y los flujos en Flow Designer, que automatizan el avance de cada solicitud.",
                "El proyecto fue un desafío propuesto por Extreme Digital Experience a través de la Residencia Tecnológica de Porto Digital, y me permitió aplicar ServiceNow en la práctica, desde el modelado de datos hasta la automatización del proceso.",
            ],
        },
        techvoz: {
            subtitle: "Lógica de programación para niños",
            logoAlt: "Logo de la Associação Nossa Voz em Ação",
            result: "Experiencia de Extensión Universitaria I - Centro Universitário Tiradentes de Pernambuco",
            paragraphs: [
                "Tech Voz consiste en la enseñanza de lógica de programación a niños de 8 a 10 años que viven en el barrio de Sítio Novo, en Olinda, y son atendidos por la ONG Nossa Voz, ubicada en el mismo barrio.",
                "Fui responsable de la documentación y de los archivos del proyecto, registrando todo lo que se hizo en los días en que visitamos la ONG.",
                "La lógica es la base de cualquier programa: organizar las ideas, dividir un problema en partes más pequeñas y definir, paso a paso, cómo llegar a la solución. Aprendida desde la infancia, estimula el razonamiento, la creatividad y la autonomía, habilidades que sirven para la escuela y para la vida, dentro y fuera de la tecnología.",
                "Al llevar esta enseñanza a los niños de la comunidad, el proyecto une a la universidad con el trabajo social de la ONG, acerca a los pequeños a la computación desde temprano y usa la tecnología como herramienta de inclusión.",
            ],
        },
        romeuconnect: {
            subtitle: "Sistema de gestión para una ONG",
            logoAlt: "Logo de las Obras Sociais Padre Romeu da Fonte",
            result: "Experiencia de Extensión Universitaria II - Centro Universitário Tiradentes de Pernambuco",
            paragraphs: [
                "El proyecto consiste en el desarrollo del sistema de las Obras Sociais Padre Romeu da Fonte, una ONG sin fines de lucro ubicada en el barrio de Torre, en la zona oeste de Recife.",
                "Fui responsable de toda la estructura del proyecto, de la elección de las tecnologías y de la programación del back-end, además de ser el enlace entre los integrantes del proyecto y la organización. El sistema usa Next.js, React, TypeScript y Tailwind CSS, con PostgreSQL y MongoDB como bases de datos. También desarrollé el chatbot con inteligencia artificial de la organización, que presenta todo lo que hace y ofrece a las personas que atiende.",
                "El sistema fue desarrollado para modernizar y fortalecer el impacto social de la institución que lleva con orgullo el nombre del Padre Romeu da Fonte. Reconocido por su profunda dedicación a las causas sociales y por su atención a los más vulnerables, el Padre Romeu dejó un legado eterno de solidaridad, fe y transformación comunitaria.",
                "Este sistema nace con el propósito de honrar esa memoria, utilizando la tecnología para optimizar los procesos de la ONG, ampliar el alcance de sus acciones y garantizar que el amor al prójimo, que siempre guio la vida del Padre Romeu, siga dando frutos y transformando realidades.",
            ],
        },
    },
};

interface ProjectText {
    subtitle: string;
    logoAlt: string;
    result: string;
    paragraphs: string[];
}

interface ProjectProps {
    title: string;
    logo: ReactNode;
    /** Cor de fundo do logo: é a mesma nos dois temas, para o logo sempre aparecer. */
    logoBackground: string;
    /** Nome do projeto no endereço da página dele. */
    slug: string;
    /** Conteúdo extra no fim da janela de "Ler mais". */
    footer?: ReactNode;
    /** O cartão mostra o começo do texto; completo, ele abre na janela de "Ler mais". */
    text: ProjectText;
}

function Project({ title, logo, logoBackground, slug, footer, text }: ProjectProps) {
    const url = `/projetos/${slug}`;
    const t = TEXTOS[useLanguage().language];
    const { subtitle, result, paragraphs } = text;
    const modal = useRef<HTMLDialogElement>(null);
    const titleId = useId();

    const subtitleLine = (
        <Text as="p" variant="body-sm-bold" className="mt-1 text-accent">{subtitle}</Text>
    );
    const highlight = (
        <Text as="p" variant="body-sm-bold" className="mb-5 mt-4 border-l-4 border-accent pl-3">{result}</Text>
    );

    return (
        <>
            <article className="reveal flex flex-col overflow-hidden rounded-2xl border border-line bg-surface sm:flex-row">
                <div className={`flex h-52 shrink-0 items-center justify-center p-4 sm:h-auto sm:w-44 lg:w-56 xl:w-44 ${logoBackground}`}>{logo}</div>

                <div className="flex min-w-0 grow flex-col p-5 sm:p-6">
                    <Text as="h3" variant="body-bold-title-pages">{title}</Text>
                    {subtitleLine}
                    <Resumo texto={paragraphs.join(" ")} />
                    {highlight}
                    <LogosParceiros projeto={slug} className="mb-5" />
                    <div className="flex flex-wrap gap-2.5">
                        <Button href={url} data-transicao size="small">{t.confira}</Button>
                        <Button
                            variant="secondary"
                            size="small"
                            aria-haspopup="dialog"
                            aria-label={`${t.lerMaisSobre} ${title}`}
                            onClick={() => modal.current?.showModal()}
                        >
                            {t.lerMais}
                        </Button>
                    </div>
                </div>
            </article>

            <Modal ref={modal} labelledBy={titleId}>
                <div className={`flex h-44 items-center justify-center p-4 sm:h-52 [&>img]:h-full [&>img]:w-auto [&>img]:object-contain ${logoBackground}`}>{logo}</div>
                <div className="p-5 sm:p-8">
                    <h3 id={titleId} className="text-2xl font-bold tracking-tight md:text-3xl">{title}</h3>
                    {subtitleLine}
                    <div className="mt-5 space-y-4 leading-7">{paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
                    {highlight}
                    <LogosParceiros projeto={slug} className="mb-5" />
                    {footer}
                    <Button href={url} data-transicao className="w-full sm:w-auto">{t.confira}</Button>
                </div>
            </Modal>
        </>
    );
}

export default function Projects() {
    const t = TEXTOS[useLanguage().language];

    return (
        <Section id="projeto" title={t.titulo}>
            <div className="grid auto-rows-fr gap-6 xl:grid-cols-2">
                <Project
                    title="LÍS"
                    logo={<img src={logoLis} alt={t.lis.logoAlt} loading="lazy" className="h-full w-auto sm:h-auto sm:w-32" />}
                    logoBackground="bg-[#6b1f3d]"
                    slug="lis"
                    text={t.lis}
                />

                <Project
                    title="ControlDesk"
                    logo={<img src={logoControlDesk} alt={t.controldesk.logoAlt} loading="lazy" className="w-52 sm:w-full" />}
                    logoBackground="bg-[#e9eff4]"
                    slug="controldesk"
                    text={t.controldesk}
                />

                <Project
                    title="Tech Voz"
                    logo={<img src={logoNossaVoz} alt={t.techvoz.logoAlt} width={866} height={354} loading="lazy" className="w-64 sm:w-full" />}
                    logoBackground="bg-[#051d3f]"
                    slug="techvoz"
                    text={t.techvoz}
                />

                <Project
                    title="RomeuConnect"
                    logo={<img src={logoObrasSociais} alt={t.romeuconnect.logoAlt} width={880} height={980} loading="lazy" className="h-full w-auto sm:h-auto sm:w-full" />}
                    logoBackground="bg-[#f5f5f5]"
                    slug="romeuconnect"
                    footer={
                        <figure className="mb-5 border-t border-line pt-4">
                            <div className="flex items-center gap-4">
                                <img
                                    src={imgPadreRomeu}
                                    alt={t.foto}
                                    width={294}
                                    height={294}
                                    loading="lazy"
                                    className="h-20 w-20 shrink-0 rounded-xl"
                                />
                                <div>
                                    <blockquote className="text-sm italic leading-6 text-balance">
                                        {t.citacao}
                                    </blockquote>
                                    <p className="text-xs text-muted">Romeu da Fonte</p>
                                </div>
                            </div>
                            <figcaption className="mt-3 text-xs leading-5 text-muted">{t.legenda}</figcaption>
                        </figure>
                    }
                    text={t.romeuconnect}
                />
            </div>
        </Section>
    );
}
