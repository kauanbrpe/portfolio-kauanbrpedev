import { lazy, Suspense } from "react";
import App from "./App";
import Cortina from "./components/cortina";
import { carregarApresentacao, carregarCurriculo, useRota } from "./hooks/use-rota";

const Apresentacao = lazy(carregarApresentacao);
const Curriculo = lazy(carregarCurriculo);

const PROJETOS = ["lis", "controldesk", "techvoz", "romeuconnect"];

export default function Root() {
    const { caminho, transicao, encerrar } = useRota();
    const slug = caminho.match(/^\/projetos\/([\w-]+)\/?$/)?.[1];

    let pagina = <App />;
    if (slug && PROJETOS.includes(slug)) pagina = <Apresentacao slug={slug} />;
    else if (/^\/curriculo\/?$/.test(caminho)) pagina = <Curriculo />;

    return (
        <>
            <Suspense>{pagina}</Suspense>
            {transicao && <Cortina transicao={transicao} onFim={encerrar} />}
        </>
    );
}
