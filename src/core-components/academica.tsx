import { CiLocationOn } from "react-icons/ci";
import logoEmbarque from "../assets/images/embarque-digital-logo.webp";
import logoEmbarqueBranco from "../assets/images/embarque-digital-logo-branco.webp";
import logoPorto from "../assets/images/porto-digital-logo.webp";
import logoPortoBranco from "../assets/images/porto-digital-logo-branco.webp";
import logoRecife from "../assets/images/recife-logo.webp";
import logoRecifeBranco from "../assets/images/recife-logo-branco.webp";
import logoUnit from "../assets/images/unit-logo.webp";
import logoUnitBranco from "../assets/images/unit-logo-branco.webp";
import Button from "../components/button";
import LinhaDoTempo from "../components/linha-do-tempo";
import Section from "../components/section";
import Text from "../components/text";
import { useLanguage } from "../hooks/use-language";

const SITE_DO_PROGRAMA = "https://educ.rec.br/embarquedigital/";

const TEXTOS = {
    pt: {
        titulo: "Experiência Acadêmica",
        logo: "Logo da Unit",
        prefeitura: "Prefeitura do Recife",
        secretaria: ["Secretaria de", "Educação"],
        oQueE: "O que é o Embarque Digital?",
        cidade: "Recife, Pernambuco",
        curso: {
            titulo: "Análise e Desenvolvimento de Sistemas",
            periodo: "Março 2025 - 2027 (em andamento)",
            descricao: "Tecnólogo, pelo Programa Embarque Digital.",
        },
    },
    en: {
        titulo: "Academic Experience",
        logo: "Unit logo",
        prefeitura: "Recife City Hall",
        secretaria: ["Education", "Department"],
        oQueE: "What is Embarque Digital?",
        cidade: "Recife, Brazil",
        curso: {
            titulo: "Systems Analysis and Development",
            periodo: "March 2025 - 2027 (in progress)",
            descricao: "Associate degree, through the Embarque Digital program.",
        },
    },
    es: {
        titulo: "Experiencia académica",
        logo: "Logo de la Unit",
        prefeitura: "Alcaldía de Recife",
        secretaria: ["Secretaría de", "Educación"],
        oQueE: "¿Qué es Embarque Digital?",
        cidade: "Recife, Brasil",
        curso: {
            titulo: "Análisis y Desarrollo de Sistemas",
            periodo: "Marzo 2025 - 2027 (en curso)",
            descricao: "Tecnólogo (similar al TSU), a través del programa Embarque Digital.",
        },
    },
};

export default function Academica() {
    const t = TEXTOS[useLanguage().language];

    // Quem realiza o programa; como na logo da Unit, coloridas no tema claro e brancas no escuro
    const realizacao = (
        <div className="mt-5 w-fit">
            <Button href={SITE_DO_PROGRAMA} target="_blank" rel="noopener noreferrer" data-transicao variant="secondary" size="small" className="w-full whitespace-nowrap max-sm:px-2 max-sm:text-[0.8125rem]">
                {t.oQueE}
            </Button>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-4">
                <img src={logoEmbarque} alt="Embarque Digital" width={850} height={283} loading="lazy" className="h-9 w-auto [[data-theme=dark]_&]:hidden" />
                <img src={logoEmbarqueBranco} alt="Embarque Digital" width={850} height={283} loading="lazy" className="hidden h-9 w-auto [[data-theme=dark]_&]:block" />
                <img src={logoPorto} alt="Porto Digital" width={439} height={160} loading="lazy" className="h-9 w-auto [[data-theme=dark]_&]:hidden" />
                <img src={logoPortoBranco} alt="Porto Digital" width={440} height={160} loading="lazy" className="hidden h-9 w-auto [[data-theme=dark]_&]:block" />
                <div className="flex items-center gap-2.5">
                    <p className="text-right text-xs leading-tight">
                        {t.secretaria[0]}
                        <strong className="block font-semibold">{t.secretaria[1]}</strong>
                    </p>
                    <img src={logoRecife} alt={t.prefeitura} width={720} height={169} loading="lazy" className="h-7 w-auto [[data-theme=dark]_&]:hidden" />
                    <img src={logoRecifeBranco} alt={t.prefeitura} width={720} height={169} loading="lazy" className="hidden h-7 w-auto [[data-theme=dark]_&]:block" />
                </div>
            </div>
        </div>
    );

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

                <LinhaDoTempo etapas={[{ ...t.curso, rodape: realizacao }]} />
            </article>
        </Section>
    );
}
