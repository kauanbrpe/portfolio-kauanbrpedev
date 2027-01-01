import imgKauanPequeno from "../assets/images/186141320_1210295672762325_3260778299289279910_n 1.png";
import Section from "../components/section";
import Text from "../components/text";
import { useLanguage } from "../hooks/use-language";
import { calcularIdade } from "../utils/calcular-idade";

const TEXTOS = {
    pt: {
        titulo: "Sobre Mim",
        paragrafos: [
            `Sou Kauan, tenho ${calcularIdade()} anos e sou do Recife. A computação me fascina desde pequeno e hoje é a minha profissão: sou Desenvolvedor ServiceNow na Extreme Digital Experience, onde comecei como estagiário.`,
            "Curso Análise e Desenvolvimento de Sistemas no Centro Universitário Tiradentes, pelo Programa Embarque Digital, uma parceria entre a Prefeitura do Recife e o Porto Digital.",
            "Fora do trabalho, sou padrinho da Ísis e da Maria Luiza, torcedor fanático do Náutico e fã de Linkin Park.",
        ],
        alt: "Kauan e o primo, crianças, ao lado do teclado do primeiro computador",
        legenda: "Quando é desde pequeno, eu tô falando sério.",
        detalhe: "Essa foto sou eu e meu primo, mexendo no meu primeiro computador, com 8 anos de idade, só usava para jogar.",
    },
    en: {
        titulo: "About Me",
        paragrafos: [
            `I'm Kauan, I'm ${calcularIdade()} years old and I'm from Recife, Brazil. Computers have fascinated me since I was little, and today they are my profession: I'm a ServiceNow Developer at Extreme Digital Experience, where I started as an intern.`,
            "I study Systems Analysis and Development at Centro Universitário Tiradentes through Embarque Digital, a program run by the City of Recife in partnership with Porto Digital.",
            "Outside of work, I'm godfather to Ísis and Maria Luiza, a die-hard Náutico supporter and a Linkin Park fan.",
        ],
        alt: "Kauan and his cousin as children, next to the keyboard of his first computer",
        legenda: "When I say since I was little, I mean it.",
        detalhe: "That's me and my cousin on my first computer, when I was 8. I only used it to play games.",
    },
    es: {
        titulo: "Sobre mí",
        paragrafos: [
            `Soy Kauan, tengo ${calcularIdade()} años y soy de Recife, Brasil. La computación me fascina desde pequeño y hoy es mi profesión: soy Desarrollador ServiceNow en Extreme Digital Experience, donde empecé como practicante.`,
            "Estudio Análisis y Desarrollo de Sistemas en el Centro Universitário Tiradentes a través de Embarque Digital, un programa de la Alcaldía de Recife en alianza con Porto Digital.",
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
            <div className="grid items-start gap-10 md:grid-cols-2 md:gap-14">
                <div className="space-y-5 text-base leading-relaxed md:text-lg">
                    {t.paragrafos.map((texto) => <p key={texto}>{texto}</p>)}
                </div>

                <figure className="reveal">
                    <img
                        src={imgKauanPequeno}
                        alt={t.alt}
                        width={593}
                        height={412}
                        loading="lazy"
                        className="h-auto w-full rounded-2xl"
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
