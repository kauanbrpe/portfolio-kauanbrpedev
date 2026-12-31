import { useId, type ComponentProps, type FC, type RefObject } from "react";
import imgKauan from "../assets/images/1768418275548.jpg";
import Button from "../components/button";
import Icon from "../components/icon";
import Modal from "../components/modal";
import { useLanguage } from "../hooks/use-language";

export type Rede = "linkedin" | "github" | "instagram" | "lattes";

/** Cor de cada rede: só na faixa do topo e no contorno da foto. */
const CORES: Record<Rede, string> = {
    linkedin: "bg-[#0a66c2]",
    github: "bg-[#24292f]",
    instagram: "bg-linear-to-tr from-[#feda75] via-[#d62976] to-[#4f5bd5]",
    lattes: "bg-[#1f5c99]",
};

const STACK = ["ServiceNow", "JavaScript", "TypeScript", "React.js", "Next.js", "Java", "Python", "C#"];

const TEXTOS = {
    pt: {
        abrir: "Ir para o",
        previa: "Prévia do perfil, com os dados deste portfólio.",
        cargo: "Desenvolvedor ServiceNow na Extreme Digital Experience",
        local: "Recife, Pernambuco, Brasil",
        experiencia: { titulo: "Experiência", itens: [["Desenvolvedor ServiceNow", "Extreme Digital Experience, desde janeiro de 2027"], ["Estagiário ServiceNow", "Extreme Digital Experience, fevereiro a dezembro de 2026"]] },
        formacao: { titulo: "Formação acadêmica", itens: [["Análise e Desenvolvimento de Sistemas", "Centro Universitário Tiradentes, pelo programa Embarque Digital"]] },
        projetos: { titulo: "Projetos", itens: [["RomeuConnect", "Sistema de gestão das Obras Sociais Padre Romeu da Fonte"], ["ControlDesk", "Requisição de equipamentos de TI na ServiceNow"], ["LÍS", "Aplicativo de saúde da mulher"]] },
        stack: "Tecnologias",
    },
    en: {
        abrir: "Go to",
        previa: "Profile preview, using the information in this portfolio.",
        cargo: "ServiceNow Developer at Extreme Digital Experience",
        local: "Recife, Pernambuco, Brazil",
        experiencia: { titulo: "Experience", itens: [["ServiceNow Developer", "Extreme Digital Experience, since January 2027"], ["ServiceNow Intern", "Extreme Digital Experience, February to December 2026"]] },
        formacao: { titulo: "Education", itens: [["Systems Analysis and Development", "Centro Universitário Tiradentes, through the Embarque Digital program"]] },
        projetos: { titulo: "Projects", itens: [["RomeuConnect", "Management system for the Father Romeu da Fonte Social Works"], ["ControlDesk", "IT equipment requests on ServiceNow"], ["LÍS", "Women's health app"]] },
        stack: "Tech stack",
    },
    es: {
        abrir: "Ir a",
        previa: "Vista previa del perfil, con los datos de este portafolio.",
        cargo: "Desarrollador ServiceNow en Extreme Digital Experience",
        local: "Recife, Pernambuco, Brasil",
        experiencia: { titulo: "Experiencia", itens: [["Desarrollador ServiceNow", "Extreme Digital Experience, desde enero de 2027"], ["Practicante ServiceNow", "Extreme Digital Experience, de febrero a diciembre de 2026"]] },
        formacao: { titulo: "Formación académica", itens: [["Análisis y Desarrollo de Sistemas", "Centro Universitário Tiradentes, a través del programa Embarque Digital"]] },
        projetos: { titulo: "Proyectos", itens: [["RomeuConnect", "Sistema de gestión de las Obras Sociais Padre Romeu da Fonte"], ["ControlDesk", "Solicitud de equipos de TI en ServiceNow"], ["LÍS", "Aplicación de salud de la mujer"]] },
        stack: "Tecnologías",
    },
};

function Lista({ titulo, itens }: { titulo: string; itens: string[][] }) {
    return (
        <section className="border-t border-line pt-5">
            <h4 className="mb-3 font-bold">{titulo}</h4>
            <ul className="space-y-3">
                {itens.map(([nome, detalhe]) => (
                    <li key={nome}>
                        <span className="block font-semibold">{nome}</span>
                        <span className="block text-sm text-muted">{detalhe}</span>
                    </li>
                ))}
            </ul>
        </section>
    );
}

interface RedeSocialProps {
    ref: RefObject<HTMLDialogElement | null>;
    rede: Rede;
    nome: string;
    /** Como o perfil é identificado na rede: "@dev.kauanbrpe". */
    usuario: string;
    href: string;
    icone: FC<ComponentProps<"svg">>;
}

/** Janela com a prévia do perfil. As redes não deixam abrir a página real dentro de outro site. */
export default function RedeSocial({ ref, rede, nome, usuario, href, icone }: RedeSocialProps) {
    const t = TEXTOS[useLanguage().language];
    const titulo = useId();

    return (
        <Modal
            ref={ref}
            labelledBy={titulo}
            toolbar={
                <p className="flex h-11 min-w-0 items-center gap-3">
                    <Icon svg={icone} className="h-6 w-6 shrink-0 fill-current text-accent" />
                    <span className="truncate rounded-full bg-page px-4 py-1.5 text-sm text-muted">{href.replace(/^https:\/\/(www\.)?|\/$/g, "")}</span>
                </p>
            }
        >
            <div aria-hidden="true" className={`h-24 sm:h-32 ${CORES[rede]}`} />
            <div className="space-y-5 px-5 pb-6 sm:px-10 sm:pb-8">
                <div className="-mt-14 sm:-mt-16">
                    <span className={`inline-block rounded-full p-1 ${CORES[rede]}`}>
                        <img src={imgKauan} alt="" width={112} height={112} className="h-24 w-24 rounded-full border-4 border-surface object-cover sm:h-28 sm:w-28" />
                    </span>
                    <h3 id={titulo} className="mt-3 text-2xl font-bold tracking-tight">
                        Kauan Lima<span className="sr-only"> - {nome}</span>
                    </h3>
                    <p className="text-muted">{usuario}</p>
                    <p className="mt-3 font-semibold">{t.cargo}</p>
                    <p className="text-sm text-muted">{t.local}</p>
                </div>

                <Button href={href} target={undefined} data-transicao className="w-full sm:w-auto">{t.abrir} {nome}</Button>

                {rede === "linkedin" && <Lista {...t.experiencia} />}
                {(rede === "linkedin" || rede === "lattes") && <Lista {...t.formacao} />}
                {rede !== "linkedin" && <Lista {...t.projetos} />}
                {rede === "github" && (
                    <section className="border-t border-line pt-5">
                        <h4 className="mb-3 font-bold">{t.stack}</h4>
                        <ul className="flex flex-wrap gap-2">
                            {STACK.map((item) => <li key={item} className="rounded-full border border-line px-3 py-1 text-sm">{item}</li>)}
                        </ul>
                    </section>
                )}
                <p className="text-xs text-muted">{t.previa}</p>
            </div>
        </Modal>
    );
}
