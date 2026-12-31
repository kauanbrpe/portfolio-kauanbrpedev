import { useEffect } from "react";
import Header from "./core-components/header.tsx";
import Hero from "./core-components/hero.tsx";
import About from "./core-components/about.tsx";
import Profissional from "./core-components/profissional.tsx";
import Projects from "./core-components/projects.tsx";
import Stacks from "./core-components/stacks.tsx";
import Awards from "./core-components/awards.tsx";
import Links from "./core-components/links.tsx";
import Baseboard from "./core-components/baseboard.tsx";
import { useDeslizar } from "./hooks/use-deslizar.ts";

export default function App() {
    useDeslizar();

    // O navegador procura o #trecho antes de o React montar a página; ao voltar de um projeto, é preciso ir até ele
    useEffect(() => {
        const secao = location.hash && document.getElementById(location.hash.slice(1));
        if (!secao) return;
        secao.scrollIntoView({ behavior: "instant" });
        // A fonte pode chegar depois e mudar a altura do texto acima: acerta de novo, se a pessoa ainda não mexeu na página
        const controle = new AbortController();
        const parar = () => controle.abort();
        for (const evento of ["wheel", "touchstart", "pointerdown", "keydown"]) {
            window.addEventListener(evento, parar, { passive: true, signal: controle.signal });
        }
        document.fonts.ready.then(() => requestAnimationFrame(() => {
            if (!controle.signal.aborted) secao.scrollIntoView({ behavior: "instant" });
            parar();
        }));
        return parar;
    }, []);

    return (
        <>
            <Header />
            <main>
                <Hero />
                <About />
                <Profissional />
                <Projects />
                <Stacks />
                <Awards />
                <Links />
            </main>
            <Baseboard />
        </>
    )
}
