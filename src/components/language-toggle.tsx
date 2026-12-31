import bandeiraBrasil from "../assets/icons/bandeira-brasil.svg";
import bandeiraEua from "../assets/icons/bandeira-eua.svg";
import { useLanguage } from "../hooks/use-language";

/** Mostra a bandeira do idioma para o qual o site vai mudar. */
export default function LanguageToggle() {
    const { language, setLanguage } = useLanguage();
    const toEnglish = language === "pt";

    return (
        <button
            type="button"
            onClick={() => setLanguage(toEnglish ? "en" : "pt")}
            aria-label={toEnglish ? "Switch to English" : "Mudar para português"}
            lang={toEnglish ? "en" : "pt-BR"}
            className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg transition-transform hover:scale-110"
        >
            <img src={toEnglish ? bandeiraEua : bandeiraBrasil} alt="" width={24} height={18} className="h-[1.125rem] w-6 rounded-[3px] ring-1 ring-line" />
        </button>
    );
}
