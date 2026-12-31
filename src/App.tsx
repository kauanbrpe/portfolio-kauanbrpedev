import Header from "./core-components/header.tsx";
import Hero from "./core-components/hero.tsx";
import About from "./core-components/about.tsx";
import Profissional from "./core-components/profissional.tsx";
import Academica from "./core-components/academica.tsx";
import Projects from "./core-components/projects.tsx";
import Stacks from "./core-components/stacks.tsx";
import Awards from "./core-components/awards.tsx";
import Links from "./core-components/links.tsx";
import Baseboard from "./core-components/baseboard.tsx";
import { useDeslizar } from "./hooks/use-deslizar.ts";
import { useTrecho } from "./hooks/use-trecho.ts";

export default function App() {
    useDeslizar();
    useTrecho();

    return (
        <>
            <Header />
            <main>
                <Hero />
                <About />
                <Profissional />
                <Academica />
                <Projects />
                <Stacks />
                <Awards />
                <Links />
            </main>
            <Baseboard />
        </>
    )
}
