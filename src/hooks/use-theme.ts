import { useEffect, useState } from "react";

type Theme = "light" | "dark";

const STORAGE_KEY = "theme";
const systemDark = window.matchMedia("(prefers-color-scheme: dark)");

function savedTheme(): Theme | null {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved === "light" || saved === "dark" ? saved : null;
    } catch {
        return null; // armazenamento bloqueado pelo navegador
    }
}

function apply(theme: Theme) {
    document.documentElement.dataset.theme = theme;
}

/** Segue o tema do sistema até a pessoa escolher um; depois lembra a escolha. */
export function useTheme() {
    const [theme, setTheme] = useState<Theme>(
        () => savedTheme() ?? (systemDark.matches ? "dark" : "light")
    );

    useEffect(() => apply(theme), [theme]);

    useEffect(() => {
        const followSystem = () => {
            if (!savedTheme()) setTheme(systemDark.matches ? "dark" : "light");
        };
        systemDark.addEventListener("change", followSystem);
        return () => systemDark.removeEventListener("change", followSystem);
    }, []);

    function toggleTheme() {
        const next = theme === "dark" ? "light" : "dark";
        try {
            localStorage.setItem(STORAGE_KEY, next);
        } catch {
            // sem armazenamento, a escolha vale só para esta visita
        }
        setTheme(next);
    }

    return { theme, toggleTheme };
}
