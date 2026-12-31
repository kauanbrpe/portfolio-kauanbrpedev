import type { CSSProperties } from "react";
import logoImg from "../assets/images/LOGOS - Projeto Santa Luzia (1)-depositphotos-bgremover.png";
import { useLanguage } from "../hooks/use-language";
import type { Transicao } from "../hooks/use-rota";

const NOVA_ABA = { pt: "Abrindo uma nova aba...", en: "Opening a new tab...", es: "Abriendo una nueva pestaña..." };

interface CortinaProps {
    transicao: Transicao;
    onFim: () => void;
}

/** Tela com o logo que aparece ao trocar de página e antes de abrir uma rede social. */
export default function Cortina({ transicao: { fase, x, y, novaAba }, onFim }: CortinaProps) {
    const { language } = useLanguage();

    return (
        <div
            aria-hidden={!novaAba}
            data-fase={fase}
            className="cortina fixed inset-0 z-[60] flex flex-col items-center justify-center gap-6 bg-page"
            style={{ "--x": `${x}px`, "--y": `${y}px` } as CSSProperties}
            onAnimationEnd={({ target, currentTarget }) => {
                if (fase === "sai" && target === currentTarget) onFim();
            }}
        >
            <img src={logoImg} alt="" className="cortina-logo logo h-32 w-32 md:h-44 md:w-44" />
            <span className="h-1 w-32 overflow-hidden rounded-full bg-line md:w-44">
                <span className="cortina-barra block h-full bg-accent" />
            </span>
            {novaAba && <p role="status" className="px-5 text-center text-lg font-semibold">{NOVA_ABA[language]}</p>}
        </div>
    );
}
