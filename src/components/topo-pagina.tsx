import type { ReactNode } from "react";
import LanguageToggle from "./language-toggle";
import ThemeToggle from "./theme-toggle";

interface TopoPaginaProps {
    /** Link de volta, com a animação do logo. */
    href: string;
    voltar: string;
    children?: ReactNode;
}

/** Barra fixa das páginas de projeto e do currículo: voltar, idioma e tema. */
export default function TopoPagina({ href, voltar, children }: TopoPaginaProps) {
    return (
        <header className="sticky top-0 z-50 border-b border-line bg-page/90 backdrop-blur-md">
            <div className="mx-auto flex h-16 max-w-7xl items-center gap-1 px-5 sm:gap-2 sm:px-8">
                <a href={href} data-transicao className="mr-auto flex h-11 items-center gap-2 text-sm font-semibold hover:text-accent">
                    <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M19 12H5M11 6l-6 6 6 6" />
                    </svg>
                    {voltar}
                </a>
                {children}
                <LanguageToggle />
                <ThemeToggle />
            </div>
        </header>
    );
}
