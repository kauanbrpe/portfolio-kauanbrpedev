import { useId, useState, type ReactNode, type RefObject } from "react";
import { FaDownload } from "react-icons/fa";
import Button from "../components/button";
import Modal from "../components/modal";
import { CONTATOS, OBJETIVO, PESSOA, SECOES, TECNOLOGIAS } from "../data/curriculo";

function Secao({ titulo, children }: { titulo: string; children: ReactNode }) {
    return (
        <section className="mt-9">
            <h3 className="mb-4 border-b border-line pb-2 font-bold uppercase tracking-wide text-accent">{titulo}</h3>
            {children}
        </section>
    );
}

/** Currículo em uma janela, com download em PDF. */
export default function Curriculo({ ref }: { ref: RefObject<HTMLDialogElement | null> }) {
    const tituloId = useId();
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
        <Modal
            ref={ref}
            labelledBy={tituloId}
            toolbar={
                <>
                    <Button onClick={baixar} icon={FaDownload} handling={estado === "gerando"} className="h-11">
                        {estado === "gerando" ? "Gerando PDF..." : "Baixar em PDF"}
                    </Button>
                    <p role="status" className="text-sm font-medium">
                        {estado === "erro" && <span className="mt-2 block">Não foi possível gerar o PDF. Verifique a conexão e tente de novo.</span>}
                    </p>
                </>
            }
        >
            <div className="p-5 leading-7 sm:p-10">
                <h2 id={tituloId} className="text-3xl font-bold tracking-tight md:text-4xl">{PESSOA.nome}</h2>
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
                                    <h4 className="text-lg">
                                        <strong>{item.titulo}</strong> — <em>{item.local}</em>
                                    </h4>
                                    {item.detalhe && <p>{item.detalhe}</p>}
                                    {item.periodo && <p className="text-sm text-muted">{item.periodo}</p>}
                                    {item.descricao && <p className="mt-2">{item.descricao}</p>}
                                    {item.stacks && <p className="mt-1 text-sm italic text-muted">Stacks: {item.stacks}.</p>}
                                </div>
                            ))}
                        </div>
                    </Secao>
                ))}
            </div>
        </Modal>
    );
}
