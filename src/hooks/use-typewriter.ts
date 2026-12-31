import { useEffect, useState } from "react";
import { useReducedMotion } from "./use-reduced-motion";

const TYPE_MS = 95;

/** Devolve `text` letra por letra, como se estivesse sendo digitado. */
export function useTypewriter(text: string) {
    const reduced = useReducedMotion();
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (reduced || count >= text.length) return;
        const timer = setTimeout(() => setCount(count + 1), TYPE_MS);
        return () => clearTimeout(timer);
    }, [text, count, reduced]);

    return reduced ? text : text.slice(0, count);
}
