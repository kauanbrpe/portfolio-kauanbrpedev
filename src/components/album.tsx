import { useRef, useState } from "react";
import { useLanguage } from "../hooks/use-language";
import Musica, { type FaixaMusical } from "./musica";
import Text from "./text";

export interface ItemAlbum {
    /** Foto, com a descrição para quem não a vê. */
    foto?: { src: string; alt: string; /** Foto pequena ou em pé: aparece inteira, com ela mesma desfocada no fundo. */ inteira?: boolean };
    musica?: FaixaMusical;
    titulo: string;
    detalhe: string;
}

const TEXTOS = {
    pt: { anterior: "Foto anterior", proxima: "Próxima foto", de: "de" },
    en: { anterior: "Previous photo", proxima: "Next photo", de: "of" },
    es: { anterior: "Foto anterior", proxima: "Foto siguiente", de: "de" },
};

/** Distância mínima, em pixels, para o arrastar do dedo trocar de foto. */
const ARRASTE = 40;

/** Álbum com setas: troca a foto e a descrição. No celular, também passa com o dedo. */
export default function Album({ itens }: { itens: ItemAlbum[] }) {
    const t = TEXTOS[useLanguage().language];
    const [atual, setAtual] = useState(0);
    const toque = useRef<number | null>(null);
    const mudar = (passo: number) => setAtual((i) => (i + passo + itens.length) % itens.length);

    const seta = (passo: 1 | -1, nome: string) => (
        <button
            type="button"
            onClick={() => mudar(passo)}
            aria-label={nome}
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-line bg-surface transition-colors hover:border-accent hover:text-accent"
        >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={passo > 0 ? "M9 5l7 7-7 7" : "M15 5l-7 7 7 7"} />
            </svg>
        </button>
    );

    return (
        <figure className="reveal flex flex-col">
            <div
                className="relative aspect-[593/412] grow touch-pan-y overflow-hidden rounded-2xl bg-surface"
                onTouchStart={({ touches }) => { toque.current = touches[0].clientX; }}
                onTouchEnd={({ changedTouches }) => {
                    if (toque.current === null) return;
                    const distancia = changedTouches[0].clientX - toque.current;
                    toque.current = null;
                    if (Math.abs(distancia) > ARRASTE) mudar(distancia < 0 ? 1 : -1);
                }}
            >
                {itens.map(({ foto, musica, titulo }, i) => (
                    <div key={titulo} className={`absolute inset-0 transition-[opacity,visibility] duration-500 motion-reduce:transition-none ${i === atual ? "" : "invisible opacity-0"}`}>
                        {foto?.inteira && <img src={foto.src} alt="" loading="lazy" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-xl" />}
                        {foto && <img src={foto.src} alt={foto.alt} loading="lazy" className={`relative h-full w-full ${foto.inteira ? "object-contain" : "object-cover object-left"}`} />}
                        {/* Só existe enquanto está na tela: ao passar para outra foto, a música para */}
                        {musica && i === atual && <Musica faixa={musica} />}
                    </div>
                ))}
            </div>

            <figcaption className="mt-4 flex items-start gap-4">
                {/* Todas ocupam o mesmo lugar: trocar de foto não muda a altura */}
                <div aria-live="polite" className="grid grow *:col-start-1 *:row-start-1">
                    {itens.map(({ titulo, detalhe }, i) => (
                        <div key={titulo} className={`transition-[opacity,visibility] duration-500 motion-reduce:transition-none ${i === atual ? "" : "invisible opacity-0"}`}>
                            <Text as="p" variant="body-md-bold">{titulo}</Text>
                            <Text as="p" variant="body-sm" className="mt-1 text-muted">{detalhe}</Text>
                        </div>
                    ))}
                </div>
                <div className="shrink-0 text-center">
                    <div className="flex gap-2">
                        {seta(-1, t.anterior)}
                        {seta(1, t.proxima)}
                    </div>
                    <p className="mt-1 text-xs text-muted tabular-nums">{atual + 1} {t.de} {itens.length}</p>
                </div>
            </figcaption>
        </figure>
    );
}
