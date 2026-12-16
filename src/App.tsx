// import Header from "./core-components/header.tsx";
import Header from "./core-components/header.tsx";
import Baseboard from "./core-components/baseboard.tsx";
import Links from "./core-components/links-two.tsx";
/* 
import Hero from "./core-components/hero.tsx";
import About from "./core-components/about.tsx";
import Projects from "./core-components/projects.tsx";
import Stacks from "./core-components/stacks.tsx";
import Profissional from "./core-components/profissional.jsx";
import Awards from "./core-components/awards.tsx";
*/
import BeingUpdated from "./core-components/being-updated.tsx"; 

export default function App() {
    return (
        <>
            <Header />
            <BeingUpdated />
            <Links />
            <Baseboard />
        </>
    )
}