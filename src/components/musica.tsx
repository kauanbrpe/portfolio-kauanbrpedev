import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../hooks/use-language";

export interface FaixaMusical {
    nome: string;
    capa: { src: string; alt: string };
    /** Trecho oficial, só de áudio, que a Apple oferece para divulgar a música. */
    trecho: string;
    /** Página da música: o uso do trecho pede este crédito. */
    pagina: string;
}

const TEXTOS = {
    pt: { tocar: "Tocar", pausar: "Pausar", erro: "Não foi possível tocar agora.", credito: "Trecho: Apple Music" },
    en: { tocar: "Play", pausar: "Pause", erro: "Couldn't play it right now.", credito: "Preview: Apple Music" },
    es: { tocar: "Reproducir", pausar: "Pausar", erro: "No se pudo reproducir ahora.", credito: "Fragmento: Apple Music" },
};

/** Capa do disco com um botão que toca a música; o anel em volta dele mostra quanto já tocou. */
export default function Musica({ faixa: { nome, capa, trecho, pagina } }: { faixa: FaixaMusical }) {
    const t = TEXTOS[useLanguage().language];
    const audio = useRef<HTMLAudioElement>(null);
    const [tocando, setTocando] = useState(false);
    const [progresso, setProgresso] = useState(0);
    const [erro, setErro] = useState(false);

    // Sair desta foto para a música: tirar o <audio> da página não basta
    useEffect(() => {
        const elemento = audio.current;
        return () => elemento?.pause();
    }, []);

    function alternar() {
        const elemento = audio.current;
        if (!elemento) return;
        setErro(false);
        if (elemento.paused) elemento.play().catch(({ name }) => setErro(name !== "AbortError"));
        else elemento.pause();
    }

    return (
        <>
            <img src={capa.src} alt="" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-xl" />
            <img src={capa.src} alt={capa.alt} className="relative h-full w-full object-contain" />
            <audio
                ref={audio}
                src={trecho}
                preload="none"
                onPlay={() => setTocando(true)}
                onPause={() => setTocando(false)}
                onEnded={() => setProgresso(0)}
                onTimeUpdate={({ currentTarget: { currentTime, duration } }) => setProgresso(duration ? currentTime / duration : 0)}
            />
            <button
                type="button"
                onClick={alternar}
                aria-label={`${tocando ? t.pausar : t.tocar} ${nome}`}
                className="absolute inset-x-0 bottom-[7%] mx-auto flex h-14 w-14 sm:h-18 sm:w-18 cursor-pointer items-center justify-center rounded-full bg-black/65 text-white backdrop-blur-sm transition-transform hover:scale-105"
            >
                <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 80 80" fill="none" strokeWidth="4" aria-hidden="true">
                    <circle cx="40" cy="40" r="37" stroke="#fff" strokeOpacity="0.3" />
                    <circle cx="40" cy="40" r="37" stroke="#3fe0c0" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - progresso} />
                </svg>
                <svg className="h-6 w-6 sm:h-8 sm:w-8" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d={tocando ? "M6 4h4v16H6zM14 4h4v16h-4z" : "M8 4.5v15l12-7.5z"} />
                </svg>
            </button>
            <p role="status" className="absolute inset-x-0 top-12 text-center text-sm font-semibold text-white">
                {erro && <span className="rounded-full bg-black/75 px-3 py-1.5">{t.erro}</span>}
            </p>
            <a href={pagina} target="_blank" rel="noopener noreferrer" data-transicao className="absolute top-2 right-2 rounded-full bg-black/65 px-3 py-1.5 text-xs text-white hover:underline">{t.credito}</a>
        </>
    );
}
