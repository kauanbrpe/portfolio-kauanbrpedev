import { useState, type ReactNode } from "react";
import { FaArrowLeft, FaDownload } from "react-icons/fa";
import logoImg from "../assets/images/LOGOS - Projeto Santa Luzia (1)-depositphotos-bgremover.png";
import Button from "../components/button";
import Text from "../components/text";
import ThemeToggle from "../components/theme-toggle";
import { CONTATOS, OBJETIVO, PESSOA, SECOES, TECNOLOGIAS } from "../data/curriculo";

function Secao({ titulo, children }: { titulo: string; children: ReactNode }) {
    return (
        <section className="mt-9">
            <h2 className="mb-4 border-b border-line pb-2 font-bold uppercase tracking-wide text-accent">{titulo}</h2>
            {children}
        </section>
    );
}

export default function Curriculo() {
    const [estado, setEstado] = useState<"parado" | "gerando" | "erro">("parado");

    async function baixar() {
        setEstado("gerando");
        try {
            // Só carrega o gerador de PDF quando a pessoa pede
            const { baixarCurriculo } = await import("../utils/baixar-curriculo");
            await baixarCurriculo();
            setEstado("parado");
        } catch {
            setEstado("erro");
        }
    }

    return (
        <>
            <header className="sticky top-0 z-50 border-b border-line bg-page/90 backdrop-blur-md">
                <div className="mx-auto flex h-16 max-w-7xl items-center gap-2 px-5 sm:px-8">
                    <a href="/" className="mr-auto flex items-center gap-2">
                        <img src={logoImg} alt="" className="logo h-11 w-11" />
                        <Text variant="body-md" className="max-[380px]:sr-only">Kauan Lima</Text>
                    </a>
                    <ThemeToggle />
                </div>
            </header>

            <main className="mx-auto max-w-4xl px-5 py-8 sm:px-8 md:py-12">
                <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:justify-between">
                    <Button href="/" variant="secondary" icon={FaArrowLeft}>Voltar ao portfólio</Button>
                    <Button onClick={baixar} icon={FaDownload} handling={estado === "gerando"}>
                        {estado === "gerando" ? "Gerando PDF..." : "Baixar em PDF"}
                    </Button>
                </div>
                <p role="status" className="text-sm font-medium">
                    {estado === "erro" && <span className="mb-6 block">Não foi possível gerar o PDF. Verifique a conexão e tente de novo.</span>}
                </p>

                <article className="rounded-2xl border border-line bg-surface p-5 leading-7 sm:p-10">
                    <h1 className="text-3xl font-bold tracking-tight md:text-4xl">{PESSOA.nome}</h1>
                    <p className="mt-1 text-xl font-semibold text-accent">{PESSOA.cargo}</p>
                    <ul className="mt-5 grid gap-x-8 sm:grid-cols-2">
                        {CONTATOS.map(({ nome, texto, href }) => (
                            <li key={nome}>
                                <strong>{nome}:</strong>{" "}
                                <a href={href} className="inline-block py-1 text-accent underline-offset-4 hover:underline" {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}>{texto}</a>
                            </li>
                        ))}
                    </ul>

                    <Secao titulo="Objetivo Profissional">
                        <p>{OBJETIVO}</p>
                    </Secao>

                    <Secao titulo="Tecnologias">
                        <ul className="space-y-1">
                            {TECNOLOGIAS.map(({ nome, lista }) => (
                                <li key={nome}><strong>{nome}:</strong> {lista}</li>
                            ))}
                        </ul>
                    </Secao>

                    {SECOES.map(({ titulo, itens }) => (
                        <Secao key={titulo} titulo={titulo}>
                            <div className="space-y-7">
                                {itens.map((item) => (
                                    <div key={item.titulo}>
                                        <h3 className="text-lg">
                                            <strong>{item.titulo}</strong> — <em>{item.local}</em>
                                        </h3>
                                        {item.detalhe && <p>{item.detalhe}</p>}
                                        {item.periodo && <p className="text-sm text-muted">{item.periodo}</p>}
                                        {item.descricao && <p className="mt-2">{item.descricao}</p>}
                                        {item.stacks && <p className="mt-1 text-sm italic text-muted">Stacks: {item.stacks}.</p>}
                                    </div>
                                ))}
                            </div>
                        </Secao>
                    ))}
                </article>
            </main>
        </>
    );
}
