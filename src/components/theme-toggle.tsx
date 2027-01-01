import { FaMoon, FaSun } from "react-icons/fa";
import { useLanguage } from "../hooks/use-language";
import { useTheme } from "../hooks/use-theme";

const ROTULOS = {
    pt: { light: "Usar modo escuro", dark: "Usar modo claro" },
    en: { light: "Switch to dark mode", dark: "Switch to light mode" },
    es: { light: "Usar modo oscuro", dark: "Usar modo claro" },
};

export default function ThemeToggle() {
    const { language } = useLanguage();
    const { theme, toggleTheme } = useTheme();

    return (
        <button
            type="button"
            onClick={toggleTheme}
            aria-label={ROTULOS[language][theme]}
            className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg transition-colors hover:text-accent"
        >
            {theme === "dark" ? <FaSun className="h-5 w-5" /> : <FaMoon className="h-5 w-5" />}
        </button>
    );
}
