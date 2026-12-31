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
            { titulo: "5º período", periodo: "2027.1", descricao: "Último período do curso." },
            { titulo: "4º período", periodo: "2026.2", descricao: "Experiência Extensionista II: RomeuConnect, o sistema de gestão das Obras Sociais Padre Romeu da Fonte." },
            { titulo: "3º período", periodo: "2026.1", descricao: "Experiência Extensionista I: Tech Voz, aulas de lógica de programação para crianças da ONG Nossa Voz." },
            { titulo: "2º período", periodo: "2025.2", descricao: "Residência Tecnológica do Porto Digital, no RiseUp: ControlDesk, com requisição de equipamentos de TI na ServiceNow." },
            { titulo: "1º período", periodo: "2025.1", descricao: "Residência Tecnológica do Porto Digital, no Kickoff: LÍS, aplicativo de saúde da mulher." },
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
            { titulo: "5th semester", periodo: "First half of 2027", descricao: "Final semester of the program." },
            { titulo: "4th semester", periodo: "Second half of 2026", descricao: "Community Outreach Project II: RomeuConnect, the management system for the Father Romeu da Fonte Social Works." },
            { titulo: "3rd semester", periodo: "First half of 2026", descricao: "Community Outreach Project I: Tech Voz, programming logic classes for children from the NGO Nossa Voz." },
            { titulo: "2nd semester", periodo: "Second half of 2025", descricao: "Porto Digital Technology Residency, RiseUp: ControlDesk, for IT equipment requests on ServiceNow." },
            { titulo: "1st semester", periodo: "First half of 2025", descricao: "Porto Digital Technology Residency, Kickoff: LÍS, a women's health app." },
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
            { titulo: "5.º semestre", periodo: "Primer semestre de 2027", descricao: "Último semestre de la carrera." },
            { titulo: "4.º semestre", periodo: "Segundo semestre de 2026", descricao: "Experiencia de Extensión Universitaria II: RomeuConnect, el sistema de gestión de las Obras Sociais Padre Romeu da Fonte." },
            { titulo: "3.º semestre", periodo: "Primer semestre de 2026", descricao: "Experiencia de Extensión Universitaria I: Tech Voz, clases de lógica de programación para niños de la ONG Nossa Voz." },
            { titulo: "2.º semestre", periodo: "Segundo semestre de 2025", descricao: "Residencia Tecnológica de Porto Digital, en el RiseUp: ControlDesk, con solicitud de equipos de TI en ServiceNow." },
            { titulo: "1.º semestre", periodo: "Primer semestre de 2025", descricao: "Residencia Tecnológica de Porto Digital, en el Kickoff: LÍS, aplicación de salud de la mujer." },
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
