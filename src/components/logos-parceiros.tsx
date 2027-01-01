import edx from "../assets/images/edx-logo.svg";
import edxBranco from "../assets/images/edx-logo-branco.svg";
import porto from "../assets/images/porto-digital-logo.webp";
import portoBranco from "../assets/images/porto-digital-logo-branco.webp";
import unit from "../assets/images/unit-logo.webp";
import unitBranco from "../assets/images/unit-logo-branco.webp";

// As alturas são diferentes para os logos parecerem do mesmo tamanho lado a lado
const PARCEIROS = {
    edx: { nome: "EDX", altura: "h-7", claro: { src: edx, width: 150, height: 48 }, escuro: { src: edxBranco, width: 180, height: 57 } },
    porto: { nome: "Porto Digital", altura: "h-8", claro: { src: porto, width: 439, height: 160 }, escuro: { src: portoBranco, width: 440, height: 160 } },
    unit: { nome: "Unit", altura: "h-8", claro: { src: unit, width: 404, height: 175 }, escuro: { src: unitBranco, width: 404, height: 175 } },
};

const PROJETOS: Record<string, (keyof typeof PARCEIROS)[]> = {
    lis: ["porto", "unit"],
    controldesk: ["edx", "porto", "unit"],
    techvoz: ["unit"],
    romeuconnect: ["unit"],
};

/** Logos de quem participou do projeto: coloridos no tema claro, brancos no escuro. */
export default function LogosParceiros({ projeto, className = "" }: { projeto: string; className?: string }) {
    return (
        <ul className={`flex flex-wrap items-center gap-x-6 gap-y-3 ${className}`}>
            {PROJETOS[projeto].map((id) => {
                const { nome, altura, claro, escuro } = PARCEIROS[id];
                return (
                    <li key={id}>
                        <img {...claro} alt={nome} loading="lazy" className={`${altura} w-auto [[data-theme=dark]_&]:hidden`} />
                        <img {...escuro} alt={nome} loading="lazy" className={`hidden ${altura} w-auto [[data-theme=dark]_&]:block`} />
                    </li>
                );
            })}
        </ul>
    );
}
