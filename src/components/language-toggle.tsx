import { useLanguage } from "../hooks/use-language";

/** Mostra o idioma para o qual o site vai mudar. */
export default function LanguageToggle() {
    const { language, setLanguage } = useLanguage();
    const toEnglish = language === "pt";

    return (
        <button
            type="button"
            onClick={() => setLanguage(toEnglish ? "en" : "pt")}
            aria-label={toEnglish ? "EN: switch to English" : "PT: mudar para português"}
            lang={toEnglish ? "en" : "pt-BR"}
            className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg text-sm font-bold transition-colors hover:text-accent"
        >
            {toEnglish ? "EN" : "PT"}
        </button>
    );
}
