import { lazy, Suspense } from "react";
import App from "./App";
import Cortina from "./components/cortina";
import { carregarApresentacao, useRota } from "./hooks/use-rota";

// Só baixa a página do projeto quando ela é aberta
const Apresentacao = lazy(carregarApresentacao);

const PROJETOS = ["romeuconnect"];

export default function Root() {
    const { caminho, transicao, encerrar } = useRota();
    const slug = caminho.match(/^\/projetos\/([\w-]+)\/?$/)?.[1];

    return (
        <>
            {slug && PROJETOS.includes(slug) ? <Suspense><Apresentacao slug={slug} /></Suspense> : <App />}
            {transicao && <Cortina transicao={transicao} onFim={encerrar} />}
        </>
    );
}
