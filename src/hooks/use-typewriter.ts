import { useEffect, useState } from "react";
import { siteAberto } from "../utils/entrada";
import { useReducedMotion } from "./use-reduced-motion";

const TYPE_MS = 95;

/** Devolve `text` letra por letra, como se estivesse sendo digitado. Espera a tela de entrada sair. */
export function useTypewriter(text: string) {
    const reduced = useReducedMotion();
    const [count, setCount] = useState(0);
    const [aberto, setAberto] = useState(false);

    useEffect(() => {
        siteAberto.then(() => setAberto(true));
    }, []);

    useEffect(() => {
        if (reduced || !aberto || count >= text.length) return;
        const timer = setTimeout(() => setCount(count + 1), TYPE_MS);
        return () => clearTimeout(timer);
    }, [text, count, reduced, aberto]);

    return reduced ? text : text.slice(0, count);
}
