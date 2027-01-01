import { FaAward } from "react-icons/fa";
import Section from "../components/section";
import Text from "../components/text";
import { useLanguage } from "../hooks/use-language";

/* Do maior peso para o menor: o primeiro ocupa a linha inteira */
const TEXTOS = {
    pt: {
        titulo: "Condecorações",
        itens: [
            { title: "7º lugar entre 56 competidores no Demoday do Kickoff", detail: "LÍS, 2025.1" },
            { title: "Aluno Destaque da Residência Tecnológica do Porto Digital", detail: "2025.2" },
            { title: "4º lugar no SkillUp da EDX", detail: "ControlDesk, 2025.2" },
        ],
    },
    en: {
        titulo: "Awards",
        itens: [
            { title: "7th place out of 56 competitors at the Kickoff Demoday", detail: "LÍS, 2025.1" },
            { title: "Outstanding Student, Porto Digital Technology Residency", detail: "2025.2" },
            { title: "4th place at EDX SkillUp", detail: "ControlDesk, 2025.2" },
        ],
    },
    es: {
        titulo: "Reconocimientos",
        itens: [
            { title: "7.º lugar entre 56 competidores en el Demoday del Kickoff", detail: "LÍS, 2025.1" },
            { title: "Alumno Destacado de la Residencia Tecnológica de Porto Digital", detail: "2025.2" },
            { title: "4.º lugar en el SkillUp de EDX", detail: "ControlDesk, 2025.2" },
        ],
    },
};

export default function Awards() {
    const t = TEXTOS[useLanguage().language];

    return (
        <Section id="awards" title={t.titulo}>
            <ul className="grid gap-4 md:grid-cols-2 md:gap-6">
                {t.itens.map(({ title, detail }) => (
                    <li key={title} className="reveal flex gap-4 rounded-2xl border border-line bg-surface p-5 first:border-accent sm:p-7 md:first:col-span-2">
                        <FaAward aria-hidden="true" className="h-8 w-8 shrink-0 text-accent" />
                        <div>
                            <Text as="h3" variant="body-md">{title}</Text>
                            <Text as="p" variant="body-base" className="mt-1 text-muted">{detail}</Text>
                        </div>
                    </li>
                ))}
            </ul>
        </Section>
    );
}
