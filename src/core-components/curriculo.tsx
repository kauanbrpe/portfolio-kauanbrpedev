import { useState } from "react";
import { FaDownload } from "react-icons/fa";
import Button from "../components/button";
import TopoPagina from "../components/topo-pagina";
import { CURRICULO, NOME, SITE, linkDoProjeto } from "../data/curriculo";
import { useLanguage } from "../hooks/use-language";
import { useTituloPagina } from "../hooks/use-titulo-pagina";
import { useTrecho } from "../hooks/use-trecho";

const TEXTOS = {
    pt: {
        titulo: "Currículo",
        voltar: "Voltar ao início",
        stacks: "Stacks",
        baixar: "Baixar em PDF",
        projeto: "Ver projeto",
        gerando: "Gerando PDF...",
        erro: "Não foi possível gerar o PDF. Verifique a conexão e tente de novo.",
    },
    en: {
        titulo: "Resume",
        voltar: "Back to home",
        stacks: "Stacks",
        baixar: "Download PDF",
        projeto: "View project",
        gerando: "Creating PDF...",
        erro: "The PDF could not be created. Check your connection and try again.",
    },
    es: {
        titulo: "Currículum",
        voltar: "Volver al inicio",
        stacks: "Tecnologías",
        baixar: "Descargar PDF",
        projeto: "Ver proyecto",
        gerando: "Generando PDF...",
        erro: "No se pudo generar el PDF. Revisa tu conexión e inténtalo de nuevo.",
    },
};

/** Página do currículo, em /curriculo, com download em PDF. */
export default function Curriculo() {
    const { language } = useLanguage();
    const { cargo, contatos, secoes, datasADireita } = CURRICULO[language];
    const t = TEXTOS[language];
    const [estado, setEstado] = useState<"parado" | "gerando" | "erro">("parado");
    useTituloPagina(t.titulo);
    useTrecho();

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
        <div className="min-h-dvh">
            <TopoPagina href="/" voltar={t.voltar} />
            <main className="mx-auto max-w-4xl px-5 py-8 sm:px-8 sm:py-12">
                <div className="mb-5">
                    <Button onClick={baixar} icon={FaDownload} handling={estado === "gerando"} className="w-full sm:w-auto">
                        {estado === "gerando" ? t.gerando : t.baixar}
                    </Button>
                    <p role="status" className="text-sm font-medium">
                        {estado === "erro" && <span className="mt-2 block">{t.erro}</span>}
                    </p>
                </div>
                <article className="reveal rounded-2xl border border-line bg-surface p-5 leading-7 sm:p-10">
                    <h1 className="text-3xl font-bold tracking-tight md:text-4xl">{NOME}</h1>
                    <p className="mt-1 text-xl font-semibold text-accent">{cargo}</p>
                    <ul className="mt-5 grid gap-x-8 sm:grid-cols-2">
                        {/* O endereço do site só aparece no PDF: aqui a pessoa já está nele */}
                        {contatos.filter(({ href }) => href !== SITE.href).map(({ nome, texto, href }) => (
                            <li key={nome}>
                                <strong>{nome}:</strong>{" "}
                                {href ? (
                                    <a href={href} className="inline-block py-1 text-accent underline-offset-4 hover:underline" {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer", "data-transicao": true })}>{texto}</a>
                                ) : (
                                    <span className="inline-block py-1">{texto}</span>
                                )}
                            </li>
                        ))}
                    </ul>

                    {secoes.map(({ titulo, texto, lista, itens }) => (
                        <section key={titulo} className="mt-9">
                            <h2 className="mb-4 border-b border-line pb-2 font-bold uppercase tracking-wide text-accent">{titulo}</h2>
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
                                            <div key={item.titulo} id={item.pagina?.split("/").pop()}>
                                                <div className="sm:flex sm:justify-between sm:gap-6">
                                                    <h3 className="text-lg">
                                                        <strong>{item.titulo}</strong> — <em>{item.local}</em>
                                                    </h3>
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
                                                {item.pagina && (
                                                    <p className="text-sm">
                                                        <a href={linkDoProjeto(item.pagina)} data-transicao className="inline-block py-1 font-medium text-accent underline-offset-4 hover:underline">{t.projeto}</a>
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
                </article>
            </main>
        </div>
    );
}
