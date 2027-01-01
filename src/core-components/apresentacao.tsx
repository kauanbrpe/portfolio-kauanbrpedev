import { useState } from "react";
import { APRESENTACOES, type Slide } from "../data/apresentacoes";
import Button from "../components/button";
import LogosParceiros from "../components/logos-parceiros";
import TopoPagina from "../components/topo-pagina";
import { useLanguage } from "../hooks/use-language";
import { useTituloPagina } from "../hooks/use-titulo-pagina";

const TEXTOS = {
    pt: { voltar: "Voltar aos projetos", voltarCurriculo: "Voltar ao currículo", creditos: "Créditos", fonte: "Fonte", sim: "Sim", nao: "Não" },
    en: { voltar: "Back to projects", voltarCurriculo: "Back to resume", creditos: "Credits", fonte: "Source", sim: "Yes", nao: "No" },
    es: { voltar: "Volver a los proyectos", voltarCurriculo: "Volver al currículum", creditos: "Créditos", fonte: "Fuente", sim: "Sí", nao: "No" },
};

type Textos = (typeof TEXTOS)["pt"];

/** Barras de uma cor só: cada uma já traz o nome e o valor escritos. */
function Grafico({ pergunta, respostas }: NonNullable<Slide["graficos"]>[number]) {
    const { language } = useLanguage();
    const formato = new Intl.NumberFormat({ pt: "pt-BR", en: "en-US", es: "es-MX" }[language], { style: "percent", maximumFractionDigits: 1 });

    return (
        <figure className="rounded-3xl border border-line bg-surface p-6">
            <figcaption className="mb-5 font-bold leading-6">{pergunta}</figcaption>
            <dl className="space-y-4">
                {respostas.map(({ nome, valor }) => (
                    <div key={nome} className="grid grid-cols-[1fr_auto] gap-y-1.5 text-sm">
                        <dt>{nome}</dt>
                        <dd className="font-bold tabular-nums">{formato.format(valor / 100)}</dd>
                        <dd aria-hidden="true" className="col-span-2 h-3 rounded-r bg-line/60">
                            <div className="h-full rounded-r bg-accent" style={{ width: `${valor}%` }} />
                        </dd>
                    </div>
                ))}
            </dl>
        </figure>
    );
}

function Tabela({ tabela: { colunas, linhas, nota }, titulo, t }: { tabela: NonNullable<Slide["tabela"]>; titulo: string; t: Textos }) {
    const comparacao = colunas.length > 2;

    return (
        <div className="min-w-0">
            <div role="region" aria-label={titulo} tabIndex={0} className="relative overflow-x-auto rounded-2xl border border-line bg-surface">
                <table className={`w-full text-left text-sm leading-6 sm:text-base ${comparacao ? "min-w-[34rem] table-fixed" : ""}`}>
                    <thead className="bg-bloco text-white">
                        <tr>{colunas.map((coluna, i) => <th key={coluna} scope="col" className={`px-4 py-3 font-bold ${comparacao && i > 0 ? "text-center" : ""}`}>{coluna}</th>)}</tr>
                    </thead>
                    <tbody className="divide-y divide-line">
                        {linhas.map(({ nome, celulas }) => (
                            <tr key={nome}>
                                <th scope="row" className="px-4 py-3 align-top font-semibold">{nome}</th>
                                {celulas.map((celula, i) => (
                                    <td key={colunas[i + 1]} className={`px-4 py-3 ${comparacao ? "text-center" : ""}`}>
                                        {typeof celula === "string" ? celula : (
                                            <>
                                                <svg className={`mx-auto h-6 w-6 ${celula ? "text-accent" : "text-muted opacity-60"}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                                    <path d={celula ? "M4 12.5l5.5 5.5L20 6.5" : "M6 6l12 12M18 6L6 18"} />
                                                </svg>
                                                <span className="sr-only">{celula ? t.sim : t.nao}</span>
                                            </>
                                        )}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {nota && <p className="mt-3 text-sm text-muted">{nota}</p>}
        </div>
    );
}

function Conteudo({ slide: { titulo, frase, imagem, texto, itens, passos, pessoas, graficos, tabela, blocos, tecnologias }, t }: { slide: Slide; t: Textos }) {
    // Imagem deitada ocupa a largura toda; em pé, divide a linha com o texto
    const deitada = imagem !== undefined && imagem.largura > imagem.altura;

    return (
        <section className="reveal py-10 md:py-14">
            <h2 className="mb-8 text-[clamp(1.5rem,7.6vw,1.875rem)] font-bold tracking-tight text-balance text-titulo md:text-4xl">{titulo}</h2>
            <div className={imagem && !deitada ? "grid items-center gap-6 md:grid-cols-[minmax(0,17rem)_1fr] lg:grid-cols-1 xl:grid-cols-[minmax(0,17rem)_1fr]" : "grid gap-6"}>
                {imagem && (
                    <figure className={deitada ? "w-full" : "mx-auto w-full max-w-72"} style={deitada ? { maxWidth: Math.min(imagem.largura, imagem.altura * 3) } : undefined}>
                        <p className="mb-2 text-xs font-semibold text-titulo">{t.creditos}: {imagem.credito}</p>
                        <img src={imagem.src} alt={imagem.alt} width={imagem.largura} height={imagem.altura} loading="lazy" className="h-auto w-full rounded-xl border border-line" />
                        {imagem.legenda && (
                            <figcaption className="mt-4 space-y-1 leading-7">
                                {imagem.legenda.map(({ nome, texto }) => <p key={nome}><strong>{nome}:</strong> {texto}</p>)}
                            </figcaption>
                        )}
                    </figure>
                )}
                {texto && (
                    <div>
                        {frase && (
                            <blockquote className="mb-5 text-xl font-semibold text-titulo md:text-2xl">
                                <em>“{frase.texto}”</em> <span className="whitespace-nowrap">— {frase.autor}</span>
                            </blockquote>
                        )}
                        <div className="space-y-4 rounded-3xl bg-bloco p-6 font-medium leading-7 text-white sm:p-8">
                            {texto.map((paragrafo) => <p key={paragrafo}>{paragrafo}</p>)}
                            {itens && (
                                <ul className="list-disc space-y-3 pl-5">
                                    {itens.map((item) => <li key={item.nome}><strong>{item.nome}:</strong> {item.texto}</li>)}
                                </ul>
                            )}
                        </div>
                    </div>
                )}
                {passos && (
                    <ol className="grid gap-4 sm:grid-cols-2">
                        {passos.map((passo, i) => (
                            <li key={passo} className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-4 font-medium leading-6 sm:p-5">
                                <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-bloco font-bold text-white">{i + 1}</span>
                                {passo}
                            </li>
                        ))}
                    </ol>
                )}
                {pessoas && (
                    <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3">
                        {pessoas.map(({ nome, foto }) => (
                            <li key={nome} className="text-center font-semibold">
                                <img src={foto} alt="" width={400} height={400} loading="lazy" className="mx-auto mb-3 h-auto w-full max-w-40 rounded-full border-4 border-bloco" />
                                {nome}
                            </li>
                        ))}
                    </ul>
                )}
                {graficos && <div className="grid gap-4 xl:grid-cols-2">{graficos.map((grafico) => <Grafico key={grafico.pergunta} {...grafico} />)}</div>}
                {tabela && <Tabela tabela={tabela} titulo={titulo} t={t} />}
                {blocos && (
                    <div className={`grid gap-4 ${blocos.length === 1 ? "" : blocos.length % 3 !== 0 ? "md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2" : "xl:grid-cols-3"}`}>
                        {blocos.map((bloco) => (
                            <div key={bloco.titulo} className="rounded-3xl bg-bloco p-6 leading-7 text-white">
                                {bloco.foto && <img src={bloco.foto} alt="" width={300} height={300} loading="lazy" className="mb-4 h-32 w-32 rounded-full border-4 border-white/80" />}
                                <h3 className={`font-bold not-last:mb-2 ${/^\d/.test(bloco.titulo) ? "text-3xl" : "text-lg"}`}>{bloco.titulo}</h3>
                                {bloco.texto && <p className="font-medium">{bloco.texto}</p>}
                                {bloco.itens && <ul className={`list-disc space-y-2 pl-5 ${bloco.texto ? "mt-3" : ""}`}>{bloco.itens.map((item) => <li key={item}>{item}</li>)}</ul>}
                                {bloco.fonte && (
                                    <p className="mt-3 text-sm">
                                        {t.fonte}: <a href={bloco.fonte.url} target="_blank" rel="noopener noreferrer" className="inline-block py-1 underline underline-offset-4 hover:no-underline">{bloco.fonte.nome}</a>
                                    </p>
                                )}
                            </div>
                        ))}
                    </div>
                )}
                {tecnologias && (
                    <dl className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
                        {tecnologias.map(({ grupo, itens }) => (
                            <div key={grupo} className="flex flex-col items-center gap-4 rounded-3xl bg-bloco px-2 py-5 text-center text-white">
                                <dt className="text-sm font-bold">{grupo}</dt>
                                <dd className="flex grow items-center justify-center gap-4 sm:gap-6">
                                    {itens.map(({ nome, icone: Icone }) => (
                                        <span key={nome} className="flex flex-col items-center gap-2 text-xs font-medium">
                                            <Icone aria-hidden="true" className="h-10 w-10 fill-current" />
                                            {nome}
                                        </span>
                                    ))}
                                </dd>
                            </div>
                        ))}
                    </dl>
                )}
            </div>
        </section>
    );
}

/** Página de um projeto: a ilustração acompanha a leitura, como nos slides. */
export default function Apresentacao({ slug }: { slug: string }) {
    const { language } = useLanguage();
    const t = TEXTOS[language];
    const { nome, fonte, ilustracao, conteudo } = APRESENTACOES[slug];
    const { subtitulo, ficha, links, slides, fim } = conteudo[language];

    // Os links do currículo, na tela e no PDF, trazem ?de=curriculo; sem isso, a volta é para os projetos
    const [doCurriculo] = useState(() => new URLSearchParams(location.search).get("de") === "curriculo");

    useTituloPagina(nome);

    return (
        <div data-apresentacao={slug} className="min-h-dvh bg-page text-ink">
            <link rel="stylesheet" href={`https://fonts.googleapis.com/css2?family=${fonte}&display=swap`} />

            <TopoPagina href={doCurriculo ? `/curriculo#${slug}` : "/#projeto"} voltar={doCurriculo ? t.voltarCurriculo : t.voltar} />

            <div className="lg:grid lg:grid-cols-[minmax(0,24rem)_1fr] lg:gap-12 xl:grid-cols-[minmax(0,30rem)_1fr]">
                <div aria-hidden="true" className={`overflow-hidden lg:sticky lg:top-16 lg:flex lg:h-[calc(100dvh-4rem)] ${ilustracao.painel ? "flex h-64 items-center justify-center bg-painel p-6 sm:h-80" : "lg:items-end"}`}>
                    <img
                        src={ilustracao.src}
                        alt=""
                        width={ilustracao.largura}
                        height={ilustracao.altura}
                        className={ilustracao.painel
                            ? "h-full w-full object-contain lg:h-auto lg:max-h-[60%] lg:max-w-80"
                            : "mx-auto mt-8 h-64 w-auto max-w-none sm:h-80 lg:mx-0 lg:mt-0 lg:-ml-24 lg:h-[88%] lg:max-h-[34rem] xl:max-h-[42rem] lg:translate-y-6"}
                    />
                </div>

                <main className="max-w-4xl px-5 pb-16 sm:px-8 lg:pl-0">
                    <section className="flex flex-col justify-center py-10 lg:min-h-[calc(100dvh-4rem)]">
                        <h1 className="text-[clamp(2.25rem,10.5vw,4.5rem)] font-bold leading-tight tracking-tight text-titulo">{nome}</h1>
                        <p className="mt-2 text-lg font-semibold text-accent md:text-xl">{subtitulo}</p>
                        <dl className="mt-6 space-y-2 leading-7">
                            {ficha.map((item) => (
                                <div key={item.nome}>
                                    <dt className="inline font-bold">{item.nome}: </dt>
                                    <dd className="inline">{item.texto}</dd>
                                </div>
                            ))}
                        </dl>
                        <LogosParceiros projeto={slug} className="mt-8" />
                        {links && (
                            <div className="mt-8 flex flex-wrap gap-2.5">
                                {links.map(({ nome, url }, i) => <Button key={url} href={url} size="small" variant={i === 0 ? "primary" : "secondary"}>{nome}</Button>)}
                            </div>
                        )}
                    </section>

                    {slides.map((slide) => <Conteudo key={slide.titulo} slide={slide} t={t} />)}

                    <section className="reveal py-12 md:py-20">
                        <h2 className="text-4xl font-bold tracking-tight text-titulo md:text-6xl">{fim.titulo}</h2>
                        <p className="mt-4 max-w-2xl text-xl font-semibold text-balance text-titulo">{fim.texto}</p>
                    </section>
                </main>
            </div>
        </div>
    );
}
