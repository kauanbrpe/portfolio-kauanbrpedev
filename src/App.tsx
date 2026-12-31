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
        if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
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
