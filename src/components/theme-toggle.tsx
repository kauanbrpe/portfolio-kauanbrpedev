import { FaMoon, FaSun } from "react-icons/fa";
import { useTheme } from "../hooks/use-theme";

export default function ThemeToggle() {
    const { theme, toggleTheme } = useTheme();

    return (
        <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Usar modo claro" : "Usar modo escuro"}
            className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg transition-colors hover:text-accent"
        >
            {theme === "dark" ? <FaSun className="h-5 w-5" /> : <FaMoon className="h-5 w-5" />}
        </button>
    );
}
