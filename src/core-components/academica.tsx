import { CiLocationOn } from "react-icons/ci";
import logoUnit from "../assets/images/unit-logo.webp";
import logoUnitBranco from "../assets/images/unit-logo-branco.webp";
import LinhaDoTempo from "../components/linha-do-tempo";
import Section from "../components/section";
import Text from "../components/text";
import { useLanguage } from "../hooks/use-language";

const TEXTOS = {
    pt: {
        titulo: "Experiência Acadêmica",
        logo: "Logo da Unit",
        cidade: "Recife, Pernambuco",
        curso: {
            titulo: "Análise e Desenvolvimento de Sistemas",
            periodo: "Março 2025 - 2027 (em andamento)",
            descricao: "Curso superior de tecnologia, pelo Programa Embarque Digital. Indo para o quinto e último período.",
        },
    },
    en: {
        titulo: "Academic Experience",
        logo: "Unit logo",
        cidade: "Recife, Brazil",
        curso: {
            titulo: "Systems Analysis and Development",
            periodo: "March 2025 - 2027 (in progress)",
            descricao: "Associate degree, through the Embarque Digital program. Entering the fifth and final semester.",
        },
    },
    es: {
        titulo: "Experiencia académica",
        logo: "Logo de la Unit",
        cidade: "Recife, Brasil",
        curso: {
            titulo: "Análisis y Desarrollo de Sistemas",
            periodo: "Marzo 2025 - 2027 (en curso)",
            descricao: "Tecnólogo (similar al TSU), a través del programa Embarque Digital. Por comenzar el quinto y último semestre.",
        },
    },
};

export default function Academica() {
    const t = TEXTOS[useLanguage().language];

    return (
        <Section id="academica" title={t.titulo}>
            <article className="reveal grid gap-10 rounded-2xl border border-line bg-surface p-5 sm:p-8 md:grid-cols-2 md:items-center md:gap-12">
                <div>
                    {/* Versão colorida no tema claro, branca no escuro */}
                    <img src={logoUnit} alt={t.logo} width={404} height={175} loading="lazy" className="mb-5 h-12 w-auto [[data-theme=dark]_&]:hidden" />
                    <img src={logoUnitBranco} alt={t.logo} width={404} height={175} loading="lazy" className="mb-5 hidden h-12 w-auto [[data-theme=dark]_&]:block" />
                    <Text as="h3" variant="body-bold-title-pages">Centro Universitário Tiradentes</Text>
                    <p className="mt-4 flex items-center gap-3 text-muted">
                        <CiLocationOn aria-hidden="true" className="h-5 w-5 shrink-0 text-accent" />
                        {t.cidade}
                    </p>
                </div>

                <LinhaDoTempo etapas={[t.curso]} />
            </article>
        </Section>
    );
}
