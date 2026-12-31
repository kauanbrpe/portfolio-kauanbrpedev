import type { CSSProperties } from "react";
import { CiLocationOn } from "react-icons/ci";
import { FaAngular, FaBootstrap } from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io5";
import logoEdx from "../assets/images/edx-logo.svg";
import logoEdxBranco from "../assets/images/edx-logo-branco.svg";
import ServiceNow from "../assets/icons/ServiceNow_idGUxIPT8-_0.svg?react";
import AutomationFlow from "../components/automation-flow";
import Section from "../components/section";
import Tag from "../components/tag";
import Text from "../components/text";
import { useLanguage } from "../hooks/use-language";

/* Cargos do mais recente para o mais antigo: o primeiro é o atual */
const TEXTOS = {
    pt: {
        titulo: "Experiência Profissional",
        logo: "Logo da EDX",
        cidade: "Recife, Pernambuco",
        tecnologias: "Tecnologias",
        cargos: [
            {
                titulo: "Desenvolvedor ServiceNow",
                periodo: "Janeiro 2027 - Presente",
                descricao: "Efetivado como Desenvolvedor ServiceNow na mesma empresa, após o período de estágio.",
            },
            {
                titulo: "Estagiário ServiceNow",
                periodo: "Fevereiro 2026 - Dezembro 2026",
                descricao:
                    "Atuei no desenvolvimento de aplicações na plataforma ServiceNow, apoiando a parametrização de ferramentas, funcionalidades e interfaces, além de auxiliar na implementação de fluxos de trabalho e no desenvolvimento de soluções na plataforma.",
            },
        ],
    },
    en: {
        titulo: "Work Experience",
        logo: "EDX logo",
        cidade: "Recife, Brazil",
        tecnologias: "Technologies",
        cargos: [
            {
                titulo: "ServiceNow Developer",
                periodo: "January 2027 - Present",
                descricao: "Hired as a permanent ServiceNow Developer at the same company after completing my internship.",
            },
            {
                titulo: "ServiceNow Intern",
                periodo: "February 2026 - December 2026",
                descricao:
                    "I worked on application development on the ServiceNow platform, supporting the configuration of tools, features and interfaces, and helping implement workflows and build solutions on the platform.",
            },
        ],
    },
    es: {
        titulo: "Experiencia laboral",
        logo: "Logo de EDX",
        cidade: "Recife, Brasil",
        tecnologias: "Tecnologías",
        cargos: [
            {
                titulo: "Desarrollador ServiceNow",
                periodo: "Enero 2027 - Actualidad",
                descricao: "Contratado de forma permanente como Desarrollador ServiceNow en la misma empresa, después del periodo de prácticas.",
            },
            {
                titulo: "Practicante ServiceNow",
                periodo: "Febrero 2026 - Diciembre 2026",
                descricao: "Participé en el desarrollo de aplicaciones en la plataforma ServiceNow, apoyando la configuración de herramientas, funcionalidades e interfaces, además de colaborar en la implementación de flujos de trabajo y en el desarrollo de soluciones en la plataforma.",
            },
        ],
    },
};

const TECNOLOGIAS = [
    { nome: "JavaScript", icone: IoLogoJavascript },
    { nome: "AngularJS", icone: FaAngular },
    { nome: "Bootstrap", icone: FaBootstrap },
    { nome: "ServiceNow", icone: ServiceNow },
];

export default function Profissional() {
    const t = TEXTOS[useLanguage().language];

    return (
        <Section id="experiencia" title={t.titulo}>
            <article className="reveal overflow-hidden rounded-2xl border border-line bg-surface">
                <div className="grid gap-10 p-5 sm:p-8 md:grid-cols-2 md:gap-12">
                    <div className="md:self-center">
                        {/* Versão colorida no tema claro, branca no escuro */}
                        <img src={logoEdx} alt={t.logo} width={150} height={48} className="mb-5 h-12 w-auto [[data-theme=dark]_&]:hidden" />
                        <img src={logoEdxBranco} alt={t.logo} width={180} height={57} className="mb-5 hidden h-12 w-auto [[data-theme=dark]_&]:block" />
                        <Text as="h3" variant="body-bold-title-pages">Extreme Digital Experience</Text>
                        <p className="mt-4 flex items-center gap-3 text-muted">
                            <CiLocationOn aria-hidden="true" className="h-5 w-5 shrink-0 text-accent" />
                            {t.cidade}
                        </p>
                        <Text as="h4" variant="body-sm-bold" className="mb-3 mt-8">{t.tecnologias}</Text>
                        {/* Uma linha em telas largas; dois por linha nas demais */}
                        <ul className="grid grid-cols-2 gap-2 sm:max-w-sm xl:flex xl:max-w-none xl:[&>li]:gap-2 xl:[&>li]:px-2.5">
                            {TECNOLOGIAS.map(({ nome, icone }) => <Tag key={nome} icon={icone}>{nome}</Tag>)}
                        </ul>
                    </div>

                    <ol>
                        {/* O fluxo sobe: começa no cargo mais antigo e chega ao atual */}
                        {t.cargos.map(({ titulo, periodo, descricao }, i) => (
                            <li key={titulo} className="relative pb-10 pl-9 last:pb-0">
                                {i < t.cargos.length - 1 && (
                                    <span aria-hidden="true" className="flow-line flow-line-up absolute -bottom-1.5 left-[0.4375rem] top-[1.375rem] w-0.5" style={{ "--i": t.cargos.length - 2 - i } as CSSProperties} />
                                )}
                                <span
                                    aria-hidden="true"
                                    style={{ "--i": t.cargos.length - 1 - i } as CSSProperties}
                                    className={`flow-dot absolute left-0 top-1.5 h-4 w-4 rounded-full border-2 border-accent ${i === 0 ? "bg-accent" : "bg-surface"}`}
                                />
                                <Text as="p" variant="body-sm-bold" className="text-accent">{periodo}</Text>
                                <Text as="h4" variant="body-md" className="mt-1">{titulo}</Text>
                                <Text as="p" variant="body-base" className="mt-2">{descricao}</Text>
                            </li>
                        ))}
                    </ol>
                </div>

                <div className="border-t border-line px-2 py-7 sm:px-8">
                    <AutomationFlow />
                </div>
            </article>
        </Section>
    );
}
