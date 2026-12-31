import { useEffect } from "react";
import LanguageToggle from "../components/language-toggle";
import ThemeToggle from "../components/theme-toggle";
import { APRESENTACOES, type Slide } from "../data/apresentacoes";
import { useLanguage } from "../hooks/use-language";

const TEXTOS = {
    pt: { voltar: "Voltar aos projetos", creditos: "Créditos" },
    en: { voltar: "Back to projects", creditos: "Credits" },
    es: { voltar: "Volver a los proyectos", creditos: "Créditos" },
};

const TITULO_PAGINA = "Kauan Lima | DEV";

function Conteudo({ slide: { titulo, frase, imagem, texto, blocos, tecnologias }, creditos }: { slide: Slide; creditos: string }) {
    // Imagem deitada ocupa a largura toda; em pé, divide a linha com o texto
    const deitada = imagem !== undefined && imagem.largura > imagem.altura * 1.5;

    return (
        <section className="reveal py-10 md:py-14">
            <h2 className="mb-8 text-3xl font-bold tracking-tight text-balance text-titulo md:text-4xl">{titulo}</h2>
            <div className={imagem && !deitada ? "grid items-center gap-6 md:grid-cols-[minmax(0,17rem)_1fr] lg:grid-cols-1 xl:grid-cols-[minmax(0,17rem)_1fr]" : "grid gap-6"}>
                {imagem && (
                    <figure className={deitada ? "" : "mx-auto w-full max-w-72"}>
                        <figcaption className="mb-2 text-xs font-semibold text-titulo">{creditos}: {imagem.credito}</figcaption>
                        <img src={imagem.src} alt={imagem.alt} width={imagem.largura} height={imagem.altura} loading="lazy" className="h-auto w-full rounded-xl border border-line" />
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
                        </div>
                    </div>
                )}
                {blocos && (
                    <div className="grid gap-4 xl:grid-cols-3">
                        {blocos.map((bloco) => (
                            <div key={bloco.titulo} className="rounded-3xl bg-bloco p-6 leading-7 text-white">
                                <h3 className="mb-2 text-lg font-bold">{bloco.titulo}</h3>
                                <p className="font-medium">{bloco.texto}</p>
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
    const { nome, ilustracao, conteudo } = APRESENTACOES[slug];
    const { subtitulo, ficha, slides, fim } = conteudo[language];

    useEffect(() => {
        document.title = `${nome} | Kauan Lima`;
        return () => {
            document.title = TITULO_PAGINA;
        };
    }, [nome]);

    return (
        <div data-apresentacao={slug} className="min-h-dvh bg-page text-ink">
            <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,400;0,500;0,600;0,700;1,600&display=swap" />

            <header className="sticky top-0 z-50 border-b border-line bg-page/90 backdrop-blur-md">
                <div className="mx-auto flex h-16 max-w-7xl items-center gap-1 px-5 sm:gap-2 sm:px-8">
                    <a href="/#projeto" data-transicao className="mr-auto flex h-11 items-center gap-2 text-sm font-semibold hover:text-accent">
                        <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M19 12H5M11 6l-6 6 6 6" />
                        </svg>
                        {t.voltar}
                    </a>
                    <LanguageToggle />
                    <ThemeToggle />
                </div>
            </header>

            <div className="lg:grid lg:grid-cols-[minmax(0,24rem)_1fr] lg:gap-12 xl:grid-cols-[minmax(0,30rem)_1fr]">
                <div aria-hidden="true" className="overflow-hidden lg:sticky lg:top-16 lg:flex lg:h-[calc(100dvh-4rem)] lg:items-end">
                    <img
                        src={ilustracao.src}
                        alt=""
                        width={ilustracao.largura}
                        height={ilustracao.altura}
                        className="mx-auto mt-8 h-64 w-auto max-w-none sm:h-80 lg:mx-0 lg:mt-0 lg:-ml-24 lg:h-[88%] lg:max-h-[34rem] xl:max-h-[42rem] lg:translate-y-6"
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
                    </section>

                    {slides.map((slide) => <Conteudo key={slide.titulo} slide={slide} creditos={t.creditos} />)}

                    <section className="reveal py-12 md:py-20">
                        <h2 className="text-4xl font-bold tracking-tight text-titulo md:text-6xl">{fim.titulo}</h2>
                        <p className="mt-4 max-w-2xl text-xl font-semibold text-balance text-titulo">{fim.texto}</p>
                    </section>
                </main>
            </div>
        </div>
    );
}
