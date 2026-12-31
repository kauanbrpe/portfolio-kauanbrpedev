import { useEffect, useState } from "react";
import { FaMoon, FaSun } from "react-icons/fa";
import Text from "../components/text";
import logoImg from "../assets/images/LOGOS - Projeto Santa Luzia (1)-depositphotos-bgremover.png";
import { useTheme } from "../hooks/use-theme";

const LINKS = [
    { id: "sobremim", label: "Sobre mim" },
    { id: "experiencia", label: "Experiência" },
    { id: "projeto", label: "Projetos" },
    { id: "stacks", label: "Stacks" },
    { id: "awards", label: "Condecorações" },
    { id: "contato", label: "Contato" },
];

/** Id da seção que está no meio da tela, para destacar no menu. */
function useActiveSection() {
    const [active, setActive] = useState("");

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(({ target, isIntersecting }) => {
                    if (isIntersecting) setActive(target.id);
                    else setActive((current) => (current === target.id ? "" : current));
                });
            },
            { rootMargin: "-45% 0px -50% 0px" }
        );
        LINKS.forEach(({ id }) => {
            const section = document.getElementById(id);
            if (section) observer.observe(section);
        });
        return () => observer.disconnect();
    }, []);

    return active;
}

export default function Header() {
    const [open, setOpen] = useState(false);
    const { theme, toggleTheme } = useTheme();
    const active = useActiveSection();

    useEffect(() => {
        if (!open) return;
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") setOpen(false);
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [open]);

    return (
        <header className="sticky top-0 z-50 border-b border-line bg-page/90 backdrop-blur-md">
            <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-5 sm:px-8">
                <a href="#inicio" className="mr-auto flex items-center gap-2" onClick={() => setOpen(false)}>
                    <img src={logoImg} alt="" className="logo h-11 w-11" />
                    <Text variant="body-md">Kauan Lima</Text>
                </a>

                <nav aria-label="Principal" className="hidden items-center lg:flex">
                    {LINKS.map(({ id, label }) => (
                        <a
                            key={id}
                            href={`#${id}`}
                            aria-current={active === id ? "location" : undefined}
                            className={`rounded-md px-3 py-2 text-sm font-medium transition-colors hover:text-accent ${
                                active === id ? "text-accent" : "text-muted"
                            }`}
                        >
                            {label}
                        </a>
                    ))}
                </nav>

                <button
                    type="button"
                    onClick={toggleTheme}
                    aria-label={theme === "dark" ? "Usar modo claro" : "Usar modo escuro"}
                    className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg transition-colors hover:text-accent"
                >
                    {theme === "dark" ? <FaSun className="h-5 w-5" /> : <FaMoon className="h-5 w-5" />}
                </button>

                <button
                    type="button"
                    onClick={() => setOpen((current) => !current)}
                    aria-expanded={open}
                    aria-controls="menu-celular"
                    aria-label={open ? "Fechar menu" : "Abrir menu"}
                    className="-mr-2 flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg lg:hidden"
                >
                    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                        <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
                    </svg>
                </button>
            </div>

            {open && (
                <nav id="menu-celular" aria-label="Principal" className="absolute inset-x-0 top-full border-b border-line bg-page px-5 pb-4 shadow-xl sm:px-8 lg:hidden">
                    {LINKS.map(({ id, label }) => (
                        <a
                            key={id}
                            href={`#${id}`}
                            onClick={() => setOpen(false)}
                            className={`block border-b border-line py-3.5 font-medium last:border-0 ${
                                active === id ? "text-accent" : ""
                            }`}
                        >
                            {label}
                        </a>
                    ))}
                </nav>
            )}
        </header>
    );
}
