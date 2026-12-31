import type { CSSProperties, ReactNode } from "react";
import Text from "./text";

interface LinhaDoTempoProps {
    /** Do mais recente para o mais antigo: o primeiro é o atual. */
    etapas: { titulo: string; periodo: string; descricao: string; rodape?: ReactNode }[];
}

/** O fluxo sobe: começa na etapa mais antiga e chega à atual. */
export default function LinhaDoTempo({ etapas }: LinhaDoTempoProps) {
    return (
        <ol>
            {etapas.map(({ titulo, periodo, descricao, rodape }, i) => (
                <li key={titulo} className="relative pb-10 pl-9 last:pb-0">
                    {i < etapas.length - 1 && (
                        <span aria-hidden="true" className="flow-line flow-line-up absolute -bottom-1.5 left-[0.4375rem] top-[1.375rem] w-0.5" style={{ "--i": etapas.length - 2 - i } as CSSProperties} />
                    )}
                    <span
                        aria-hidden="true"
                        style={{ "--i": etapas.length - 1 - i } as CSSProperties}
                        className={`flow-dot absolute left-0 top-1.5 h-4 w-4 rounded-full border-2 border-accent ${i === 0 ? "bg-accent" : "bg-surface"}`}
                    />
                    <Text as="p" variant="body-sm-bold" className="text-accent">{periodo}</Text>
                    <Text as="h4" variant="body-md" className="mt-1">{titulo}</Text>
                    <Text as="p" variant="body-base" className="mt-2">{descricao}</Text>
                    {rodape}
                </li>
            ))}
        </ol>
    );
}
