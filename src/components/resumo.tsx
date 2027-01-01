import { useLayoutEffect, useRef, useState } from "react";

/** Altura de cada linha do texto (leading-6). */
const LINHA = 24;

/** Começo do texto, com quantas linhas couberem no espaço livre; o corte termina em "…". */
export default function Resumo({ texto }: { texto: string }) {
    const espaco = useRef<HTMLDivElement>(null);
    const [linhas, setLinhas] = useState(8);

    useLayoutEffect(() => {
        const observer = new ResizeObserver(([{ contentRect }]) => setLinhas(Math.floor((contentRect.height + 1) / LINHA)));
        observer.observe(espaco.current!);
        return () => observer.disconnect();
    }, []);

    // O texto fica solto no espaço (absolute) para não aumentar a altura do cartão
    return (
        <div ref={espaco} className="relative mt-4 min-h-48 grow">
            <p className="absolute inset-x-0 top-0 line-clamp-8 text-[0.9375rem] leading-6" style={{ WebkitLineClamp: linhas }}>{texto}</p>
        </div>
    );
}
