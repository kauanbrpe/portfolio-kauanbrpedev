import { useSyncExternalStore } from "react";

export type Language = "pt" | "en" | "es";

/** Um texto (ou conjunto de textos) em cada idioma do site. */
export type Translated<T> = Record<Language, T>;

const STORAGE_KEY = "language";

const DESCRICAO: Translated<string> = {
    pt: "Portfólio de Kauan Lima, Desenvolvedor ServiceNow em Recife, Pernambuco. Projetos, experiência, stacks e contato.",
    en: "Portfolio of Kauan Lima, ServiceNow Developer in Recife, Brazil. Projects, experience, tech stack and contact.",
    es: "Portafolio de Kauan Lima, Desarrollador ServiceNow en Recife, Brasil. Proyectos, experiencia, tecnologías y contacto.",
};

const HTML_LANG: Translated<string> = { pt: "pt-BR", en: "en", es: "es" };

const isLanguage = (value: string | null): value is Language => value !== null && Object.hasOwn(HTML_LANG, value);

/** ?lang=en ou ?lang=es no endereço, depois a última escolha; sem nenhum dos dois, português. */
function initialLanguage(): Language {
    const fromUrl = new URLSearchParams(location.search).get("lang");
    if (isLanguage(fromUrl)) {
        // Guarda para o idioma continuar o mesmo entre as páginas do site
        save(fromUrl);
        return fromUrl;
    }
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (isLanguage(saved)) return saved;
    } catch {
        // armazenamento bloqueado pelo navegador
    }
    return "pt";
}

function apply(language: Language) {
    document.documentElement.lang = HTML_LANG[language];
    document.querySelector('meta[name="description"]')?.setAttribute("content", DESCRICAO[language]);
}

let current = initialLanguage();
const listeners = new Set<() => void>();
apply(current);

function subscribe(listener: () => void) {
    listeners.add(listener);
    return () => {
        listeners.delete(listener);
    };
}

function save(language: Language) {
    try {
        localStorage.setItem(STORAGE_KEY, language);
    } catch {
        // sem armazenamento, a escolha vale só para esta visita
    }
}

function setLanguage(language: Language) {
    current = language;
    apply(language);
    save(language);
    // O ?lang= do link já cumpriu seu papel; se ficasse, desfaria a escolha ao recarregar
    const url = new URL(location.href);
    if (url.searchParams.has("lang")) {
        url.searchParams.delete("lang");
        history.replaceState(history.state, "", url);
    }
    listeners.forEach((listener) => listener());
}

export function useLanguage() {
    const language = useSyncExternalStore(subscribe, () => current);
    return { language, setLanguage };
}
