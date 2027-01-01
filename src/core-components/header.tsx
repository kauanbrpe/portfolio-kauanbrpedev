import { useEffect, useState } from "react";
import LanguageToggle from "../components/language-toggle";
import Text from "../components/text";
import ThemeToggle from "../components/theme-toggle";
import { useLanguage } from "../hooks/use-language";
import logoImg from "../assets/images/LOGOS - Projeto Santa Luzia (1)-depositphotos-bgremover.png";

const SECTIONS = ["sobremim", "experiencia", "academica", "projeto", "stacks", "awards", "contato"] as const;

const TEXTOS = {
    pt: {
        menu: "Principal",
        abrir: "Abrir menu",
        fechar: "Fechar menu",
        sobremim: "Sobre mim",
        experiencia: "Experiência",
        academica: "Formação",
        projeto: "Projetos",
        stacks: "Stacks",
        awards: "Condecorações",
        contato: "Contato",
    },
    en: {
        menu: "Main",
        abrir: "Open menu",
        fechar: "Close menu",
        sobremim: "About",
        experiencia: "Experience",
        academica: "Education",
        projeto: "Projects",
        stacks: "Stack",
        awards: "Awards",
        contato: "Contact",
    },
    es: {
        menu: "Principal",
        abrir: "Abrir menú",
        fechar: "Cerrar menú",
        sobremim: "Sobre mí",
        experiencia: "Experiencia",
        academica: "Formación",
        projeto: "Proyectos",
        stacks: "Tecnologías",
        awards: "Reconocimientos",
        contato: "Contacto",
    },
};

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
        SECTIONS.forEach((id) => {
            const section = document.getElementById(id);
            if (section) observer.observe(section);
        });
        return () => observer.disconnect();
    }, []);

    return active;
}

export default function Header() {
    const t = TEXTOS[useLanguage().language];
    const [open, setOpen] = useState(false);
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
            <div className="mx-auto flex h-16 max-w-7xl items-center gap-1 px-5 sm:gap-2 sm:px-8">
                <a href="#inicio" className="mr-auto flex items-center gap-2" onClick={() => setOpen(false)}>
                    <img src={logoImg} alt="" className="logo h-11 w-11" />
                    <Text variant="body-md" className="max-[359px]:sr-only">Kauan Lima</Text>
                </a>

                <nav aria-label={t.menu} className="hidden items-center xl:flex">
                    {SECTIONS.map((id) => (
                        <a
                            key={id}
                            href={`#${id}`}
                            aria-current={active === id ? "location" : undefined}
                            className={`rounded-md px-3 py-2 text-sm whitespace-nowrap font-medium transition-colors hover:text-accent ${
                                active === id ? "text-accent" : "text-muted"
                            }`}
                        >
                            {t[id]}
                        </a>
                    ))}
                </nav>

                <LanguageToggle />
                <ThemeToggle />

                <button
                    type="button"
                    onClick={() => setOpen((current) => !current)}
                    aria-expanded={open}
                    aria-controls="menu-celular"
                    aria-label={open ? t.fechar : t.abrir}
                    className="-mr-2 flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg xl:hidden"
                >
                    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                        <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
                    </svg>
                </button>
            </div>

            {open && (
                <nav id="menu-celular" aria-label={t.menu} className="absolute inset-x-0 top-full border-b border-line bg-page px-5 pb-4 shadow-xl sm:px-8 xl:hidden">
                    {SECTIONS.map((id) => (
                        <a
                            key={id}
                            href={`#${id}`}
                            onClick={() => setOpen(false)}
                            className={`block border-b border-line py-3.5 font-medium last:border-0 ${
                                active === id ? "text-accent" : ""
                            }`}
                        >
                            {t[id]}
                        </a>
                    ))}
                </nav>
            )}
        </header>
    );
}
