import { useEffect, useRef, useState } from "react";
import bandeiraBrasil from "../assets/icons/bandeira-brasil.svg";
import bandeiraEspanha from "../assets/icons/bandeira-espanha.svg";
import bandeiraEua from "../assets/icons/bandeira-eua.svg";
import { useLanguage, type Language } from "../hooks/use-language";

const IDIOMAS: { id: Language; nome: string; lang: string; bandeira: string }[] = [
    { id: "pt", nome: "Português", lang: "pt-BR", bandeira: bandeiraBrasil },
    { id: "en", nome: "English", lang: "en", bandeira: bandeiraEua },
    { id: "es", nome: "Español", lang: "es", bandeira: bandeiraEspanha },
];

const ROTULOS = { pt: "Mudar idioma", en: "Change language", es: "Cambiar idioma" };

function Bandeira({ src }: { src: string }) {
    return <img src={src} alt="" width={24} height={18} className="h-[1.125rem] w-6 shrink-0 rounded-[3px] ring-1 ring-line" />;
}

/** Bandeira do idioma atual; ao clicar, abre a lista com os outros. */
export default function LanguageToggle() {
    const { language, setLanguage } = useLanguage();
    const [open, setOpen] = useState(false);
    const container = useRef<HTMLDivElement>(null);
    const trigger = useRef<HTMLButtonElement>(null);
    const atual = IDIOMAS.find(({ id }) => id === language)!;

    useEffect(() => {
        if (!open) return;
        const onPointerDown = (event: PointerEvent) => {
            if (!container.current?.contains(event.target as Node)) setOpen(false);
        };
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key !== "Escape") return;
            // Fecha só a lista, não a janela do currículo em volta dela
            event.preventDefault();
            setOpen(false);
            trigger.current?.focus();
        };
        document.addEventListener("pointerdown", onPointerDown);
        document.addEventListener("keydown", onKeyDown);
        return () => {
            document.removeEventListener("pointerdown", onPointerDown);
            document.removeEventListener("keydown", onKeyDown);
        };
    }, [open]);

    return (
        <div
            ref={container}
            className="relative shrink-0"
            onBlur={({ relatedTarget }) => {
                if (relatedTarget && !container.current?.contains(relatedTarget)) setOpen(false);
            }}
        >
            <button
                ref={trigger}
                type="button"
                onClick={() => setOpen(!open)}
                aria-expanded={open}
                aria-label={`${ROTULOS[language]}: ${atual.nome}`}
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg transition-transform hover:scale-110"
            >
                <Bandeira src={atual.bandeira} />
            </button>
            {open && (
                <ul className="absolute right-0 top-full z-20 mt-1 w-40 overflow-hidden rounded-xl border border-line bg-surface py-1 shadow-xl">
                    {IDIOMAS.map(({ id, nome, lang, bandeira }) => (
                        <li key={id}>
                            <button
                                type="button"
                                lang={lang}
                                aria-current={id === language || undefined}
                                onClick={() => {
                                    setLanguage(id);
                                    setOpen(false);
                                    trigger.current?.focus();
                                }}
                                className={`flex h-11 w-full cursor-pointer items-center gap-3 px-4 text-left text-sm font-medium transition-colors hover:text-accent ${id === language ? "text-accent" : ""}`}
                            >
                                <Bandeira src={bandeira} />
                                {nome}
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
