import imgKauanPequeno from "../assets/images/186141320_1210295672762325_3260778299289279910_n 1.png";
import Section from "../components/section";
import Text from "../components/text";
import { useLanguage } from "../hooks/use-language";
import { calcularIdade } from "../utils/calcular-idade";

const TEXTOS = {
    pt: {
        titulo: "Sobre Mim",
        paragrafos: [
            `Sou Kauan, tenho ${calcularIdade()} anos e sou do Recife. A computação me fascina desde pequeno e hoje é a minha profissão: sou Desenvolvedor ServiceNow na Extreme Digital Experience, onde comecei como estagiário. Atuo no time de sustentação, em projetos de SLO, CSM e ITSM.`,
            "Curso Análise e Desenvolvimento de Sistemas no Centro Universitário Tiradentes, pelo Programa Embarque Digital, uma parceria entre a Prefeitura do Recife e o Porto Digital.",
            "Durante o curso, participei de quatro projetos: fiz o design da LÍS, a programação do ControlDesk, a documentação do Tech Voz e a estrutura e o back-end do RomeuConnect, sistema de uma ONG do Recife.",
            "Fora do trabalho, sou padrinho da Ísis e da Maria Luiza, torcedor fanático do Náutico e fã de Linkin Park.",
        ],
        alt: "Kauan e o primo, crianças, ao lado do teclado do primeiro computador",
        legenda: "Quando é desde pequeno, eu tô falando sério.",
        detalhe: "Essa foto sou eu e meu primo, mexendo no meu primeiro computador, com 8 anos de idade, só usava para jogar.",
    },
    en: {
        titulo: "About Me",
        paragrafos: [
            `I'm Kauan, I'm ${calcularIdade()} years old and I'm from Recife, Brazil. Computers have fascinated me since I was little, and today they are my profession: I'm a ServiceNow Developer at Extreme Digital Experience, where I started as an intern. I work on the support team, on SLO, CSM and ITSM projects.`,
            "I study Systems Analysis and Development at Centro Universitário Tiradentes through Embarque Digital, a program run by the City of Recife in partnership with Porto Digital.",
            "Along the way, I have taken part in four projects: I did the design of LÍS, the programming of ControlDesk, the documentation of Tech Voz, and the structure and back end of RomeuConnect, a system for a nonprofit in Recife.",
            "Outside of work, I'm godfather to Ísis and Maria Luiza, a die-hard Náutico supporter and a Linkin Park fan.",
        ],
        alt: "Kauan and his cousin as children, next to the keyboard of his first computer",
        legenda: "When I say since I was little, I mean it.",
        detalhe: "That's me and my cousin on my first computer, when I was 8. I only used it to play games.",
    },
    es: {
        titulo: "Sobre mí",
        paragrafos: [
            `Soy Kauan, tengo ${calcularIdade()} años y soy de Recife, Brasil. La computación me fascina desde pequeño y hoy es mi profesión: soy Desarrollador ServiceNow en Extreme Digital Experience, donde empecé como practicante. Trabajo en el equipo de soporte, en proyectos de SLO, CSM e ITSM.`,
            "Estudio Análisis y Desarrollo de Sistemas en el Centro Universitário Tiradentes a través de Embarque Digital, un programa de la Alcaldía de Recife en alianza con Porto Digital.",
            "Durante la carrera participé en cuatro proyectos: hice el diseño de LÍS, la programación de ControlDesk, la documentación de Tech Voz y la estructura y el back-end de RomeuConnect, el sistema de una ONG de Recife.",
            "Fuera del trabajo, soy padrino de Ísis y de Maria Luiza, hincha apasionado del Náutico y fan de Linkin Park.",
        ],
        alt: "Kauan y su primo, de niños, junto al teclado de su primera computadora",
        legenda: "Cuando digo que desde pequeño, hablo en serio.",
        detalhe: "En esta foto estamos mi primo y yo en mi primera computadora, cuando tenía 8 años. Solo la usaba para jugar.",
    },
};

export default function About() {
    const t = TEXTOS[useLanguage().language];

    return (
        <Section id="sobremim" title={t.titulo}>
            {/* Lado a lado, o texto começa no topo da foto e termina no fim da descrição dela */}
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
                <div className="flex flex-col justify-between gap-5 text-base leading-relaxed md:text-lg lg:-mt-1.5">
                    {t.paragrafos.map((texto) => <p key={texto}>{texto}</p>)}
                </div>

                <figure className="reveal flex flex-col">
                    <img
                        src={imgKauanPequeno}
                        alt={t.alt}
                        width={593}
                        height={412}
                        loading="lazy"
                        className="h-auto w-full grow rounded-2xl object-cover object-left"
                    />
                    <figcaption className="mt-4">
                        <Text as="p" variant="body-md-bold">
                            {t.legenda}
                        </Text>
                        <Text as="p" variant="body-sm" className="mt-1 text-muted">
                            {t.detalhe}
                        </Text>
                    </figcaption>
                </figure>
            </div>
        </Section>
    );
}
