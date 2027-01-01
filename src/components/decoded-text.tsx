import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "../hooks/use-reduced-motion";

const DURATION_MS = 700;

function scramble(text: string, solved: number) {
    return Array.from(text, (char, i) =>
        i < solved || char === " " ? char : Math.random() < 0.5 ? "0" : "1"
    ).join("");
}

/** Texto que aparece em binário e é "decodificado" quando entra na tela. */
export default function DecodedText({ children: text }: { children: string }) {
    const ref = useRef<HTMLSpanElement>(null);
    const reduced = useReducedMotion();
    const [shown, setShown] = useState(text);

    useEffect(() => {
        const element = ref.current;
        if (!element || reduced) return;

        let frame = 0;
        const observer = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return;
            observer.disconnect();

            const start = performance.now();
            const tick = (now: number) => {
                const progress = Math.max(0, (now - start) / DURATION_MS);
                if (progress >= 1) return setShown(text);
                setShown(scramble(text, Math.floor(progress * text.length)));
                frame = requestAnimationFrame(tick);
            };
            frame = requestAnimationFrame(tick);
        }, { threshold: 1 });

        observer.observe(element);
        return () => {
            observer.disconnect();
            cancelAnimationFrame(frame);
        };
    }, [text, reduced]);

    // O texto real reserva o espaço; o embaralhado fica por cima e não move a página.
    return (
        <span ref={ref} className="relative inline-block">
            <span className={shown === text ? "" : "opacity-0"}>{text}</span>
            {shown !== text && (
                <span aria-hidden="true" className="absolute inset-0 overflow-hidden text-accent">{shown}</span>
            )}
        </span>
    );
}
