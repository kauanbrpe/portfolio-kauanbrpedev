import { CiCalendar, CiLocationOn } from "react-icons/ci";
import logoUnit from "../assets/images/unit-logo.webp";
import logoUnitBranco from "../assets/images/unit-logo-branco.webp";
import LinhaDoTempo from "../components/linha-do-tempo";
import Section from "../components/section";
import Text from "../components/text";
import { useLanguage } from "../hooks/use-language";

/* Períodos do mais recente para o mais antigo: o primeiro é o atual */
const TEXTOS = {
    pt: {
        titulo: "Experiência Acadêmica",
        logo: "Logo da Unit",
        cidade: "Recife, Pernambuco",
        curso: "Análise e Desenvolvimento de Sistemas",
        programa: "Tecnólogo, pelo Programa Embarque Digital",
        duracao: "Março 2025 - 2027 (em andamento)",
        periodos: [
            { titulo: "5º e último período", periodo: "2027.1" },
            { titulo: "4º período", periodo: "2026.2" },
            { titulo: "3º período", periodo: "2026.1" },
            { titulo: "2º período", periodo: "2025.2" },
            { titulo: "1º período", periodo: "2025.1" },
        ],
    },
    en: {
        titulo: "Academic Experience",
        logo: "Unit logo",
        cidade: "Recife, Brazil",
        curso: "Systems Analysis and Development",
        programa: "Associate degree, through the Embarque Digital program",
        duracao: "March 2025 - 2027 (in progress)",
        periodos: [
            { titulo: "5th and final semester", periodo: "First half of 2027" },
            { titulo: "4th semester", periodo: "Second half of 2026" },
            { titulo: "3rd semester", periodo: "First half of 2026" },
            { titulo: "2nd semester", periodo: "Second half of 2025" },
            { titulo: "1st semester", periodo: "First half of 2025" },
        ],
    },
    es: {
        titulo: "Experiencia académica",
        logo: "Logo de la Unit",
        cidade: "Recife, Brasil",
        curso: "Análisis y Desarrollo de Sistemas",
        programa: "Tecnólogo (similar al TSU), a través del programa Embarque Digital",
        duracao: "Marzo 2025 - 2027 (en curso)",
        periodos: [
            { titulo: "5.º y último semestre", periodo: "Primer semestre de 2027" },
            { titulo: "4.º semestre", periodo: "Segundo semestre de 2026" },
            { titulo: "3.º semestre", periodo: "Primer semestre de 2026" },
            { titulo: "2.º semestre", periodo: "Segundo semestre de 2025" },
            { titulo: "1.º semestre", periodo: "Primer semestre de 2025" },
        ],
    },
};

export default function Academica() {
    const t = TEXTOS[useLanguage().language];

    return (
        <Section id="academica" title={t.titulo}>
            <article className="reveal grid gap-10 rounded-2xl border border-line bg-surface p-5 sm:p-8 md:grid-cols-2 md:gap-12">
                <div className="md:self-center">
                    {/* Versão colorida no tema claro, branca no escuro */}
                    <img src={logoUnit} alt={t.logo} width={820} height={175} loading="lazy" className="mb-5 h-12 w-auto [[data-theme=dark]_&]:hidden" />
                    <img src={logoUnitBranco} alt={t.logo} width={820} height={175} loading="lazy" className="mb-5 hidden h-12 w-auto [[data-theme=dark]_&]:block" />
                    <Text as="h3" variant="body-bold-title-pages">Centro Universitário Tiradentes</Text>
                    <Text as="p" variant="body-md" className="mt-4">{t.curso}</Text>
                    <p className="mt-1 text-muted">{t.programa}</p>
                    <ul className="mt-6 space-y-3 text-muted">
                        <li className="flex items-center gap-3">
                            <CiCalendar aria-hidden="true" className="h-5 w-5 shrink-0 text-accent" />
                            {t.duracao}
                        </li>
                        <li className="flex items-center gap-3">
                            <CiLocationOn aria-hidden="true" className="h-5 w-5 shrink-0 text-accent" />
                            {t.cidade}
                        </li>
                    </ul>
                </div>

                <LinhaDoTempo etapas={t.periodos} />
            </article>
        </Section>
    );
}
