import { FaAward } from "react-icons/fa";
import Section from "../components/section";
import Text from "../components/text";
import { useLanguage } from "../hooks/use-language";

const TEXTOS = {
    pt: {
        titulo: "Condecorações",
        itens: [
            { title: "7º lugar no Demoday do Kickoff", period: "2025.1" },
            { title: "Aluno Destaque da Residência Tecnológica do Porto Digital", period: "2025.2" },
        ],
    },
    en: {
        titulo: "Awards",
        itens: [
            { title: "7th place at the Kickoff Demoday", period: "2025.1" },
            { title: "Outstanding Student, Porto Digital Technology Residency", period: "2025.2" },
        ],
    },
    es: {
        titulo: "Reconocimientos",
        itens: [
            {
                title: "7.º lugar en el Demoday del Kickoff",
                period: "2025.1",
            },
            {
                title: "Alumno Destacado de la Residencia Tecnológica de Porto Digital",
                period: "2025.2",
            },
        ],
    },
};

export default function Awards() {
    const t = TEXTOS[useLanguage().language];

    return (
        <Section id="awards" title={t.titulo}>
            <ul className="grid gap-4 md:grid-cols-2 md:gap-6">
                {t.itens.map(({ title, period }) => (
                    <li key={title} className="reveal flex gap-4 rounded-2xl border border-line bg-surface p-5 sm:p-7">
                        <FaAward aria-hidden="true" className="h-8 w-8 shrink-0 text-accent" />
                        <div>
                            <Text as="h3" variant="body-md">{title}</Text>
                            <Text as="p" variant="body-base" className="mt-1 text-muted">{period}</Text>
                        </div>
                    </li>
                ))}
            </ul>
        </Section>
    );
}
