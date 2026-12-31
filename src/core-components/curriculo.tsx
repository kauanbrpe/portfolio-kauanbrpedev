import { useId, useState, type RefObject } from "react";
import { FaDownload } from "react-icons/fa";
import Button from "../components/button";
import Modal from "../components/modal";
import LanguageToggle from "../components/language-toggle";
import { CURRICULO, NOME } from "../data/curriculo";
import { useLanguage } from "../hooks/use-language";

const TEXTOS = {
    pt: { stacks: "Stacks",
        baixar: "Baixar em PDF",
        behance: "Ver projeto no Behance",
        gerando: "Gerando PDF...",
        erro: "Não foi possível gerar o PDF. Verifique a conexão e tente de novo.",
    },
    en: { stacks: "Stacks",
        baixar: "Download PDF",
        behance: "View project on Behance",
        gerando: "Creating PDF...",
        erro: "The PDF could not be created. Check your connection and try again.",
    },
    es: { stacks: "Tecnologías",
        baixar: "Descargar PDF",
        behance: "Ver proyecto en Behance",
        gerando: "Generando PDF...",
        erro: "No se pudo generar el PDF. Revisa tu conexión e inténtalo de nuevo.",
    },
};

/** Currículo em uma janela, com download em PDF. */
export default function Curriculo({ ref }: { ref: RefObject<HTMLDialogElement | null> }) {
    const { language } = useLanguage();
    const { cargo, contatos, secoes, datasADireita } = CURRICULO[language];
    const t = TEXTOS[language];
    const tituloId = useId();
    const [estado, setEstado] = useState<"parado" | "gerando" | "erro">("parado");

    async function baixar() {
        setEstado("gerando");
        try {
            // Só carrega o gerador de PDF quando a pessoa pede
            const { baixarCurriculo } = await import("../utils/baixar-curriculo");
            await baixarCurriculo(language);
            setEstado("parado");
        } catch {
            setEstado("erro");
        }
    }

    return (
        <Modal
            ref={ref}
            labelledBy={tituloId}
            toolbar={
                <>
                    <div className="flex items-center justify-between gap-2">
                        <Button onClick={baixar} icon={FaDownload} handling={estado === "gerando"} className="h-11 whitespace-nowrap max-[359px]:px-3 max-[359px]:text-sm">
                            {estado === "gerando" ? t.gerando : t.baixar}
                        </Button>
                        <LanguageToggle />
                    </div>
                    <p role="status" className="text-sm font-medium">
                        {estado === "erro" && <span className="mt-2 block">{t.erro}</span>}
                    </p>
                </>
            }
        >
            <div className="p-5 leading-7 sm:p-10">
                <h2 id={tituloId} className="text-3xl font-bold tracking-tight md:text-4xl">{NOME}</h2>
                <p className="mt-1 text-xl font-semibold text-accent">{cargo}</p>
                <ul className="mt-5 grid gap-x-8 sm:grid-cols-2">
                    {contatos.map(({ nome, texto, href }) => (
                        <li key={nome}>
                            <strong>{nome}:</strong>{" "}
                            {href ? (
                                <a href={href} className="inline-block py-1 text-accent underline-offset-4 hover:underline" {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}>{texto}</a>
                            ) : (
                                <span className="inline-block py-1">{texto}</span>
                            )}
                        </li>
                    ))}
                </ul>

                {secoes.map(({ titulo, texto, lista, itens }) => (
                    <section key={titulo} className="mt-9">
                        <h3 className="mb-4 border-b border-line pb-2 font-bold uppercase tracking-wide text-accent">{titulo}</h3>
                        {texto && <p>{texto}</p>}
                        {lista && (
                            <ul className="space-y-1">
                                {lista.map(({ nome, valores }) => (
                                    <li key={nome}><strong>{nome}:</strong> {valores}</li>
                                ))}
                            </ul>
                        )}
                        {itens && (
                            <div className="space-y-7">
                                {itens.map((item) => {
                                    const periodo = item.periodo && <p className="shrink-0 text-sm leading-7 text-muted">{item.periodo}</p>;
                                    return (
                                        <div key={item.titulo}>
                                            <div className="sm:flex sm:justify-between sm:gap-6">
                                                <h4 className="text-lg">
                                                    <strong>{item.titulo}</strong> — <em>{item.local}</em>
                                                </h4>
                                                {datasADireita && periodo}
                                            </div>
                                            {item.detalhe && <p>{item.detalhe}</p>}
                                            {!datasADireita && periodo}
                                            {item.descricao && <p className="mt-2">{item.descricao}</p>}
                                            {item.topicos && (
                                                <ul className="mt-2 list-disc space-y-1 pl-5 marker:text-accent">
                                                    {item.topicos.map((topico) => <li key={topico}>{topico}</li>)}
                                                </ul>
                                            )}
                                            {item.behance && (
                                                <p className="text-sm">
                                                    <a href={item.behance} target="_blank" rel="noopener noreferrer" className="inline-block py-1 font-medium text-accent underline-offset-4 hover:underline">{t.behance}</a>
                                                </p>
                                            )}
                                            {item.stacks && <p className="mt-1 text-sm italic text-muted">{t.stacks}: {item.stacks}.</p>}
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </section>
                ))}
            </div>
        </Modal>
    );
}
