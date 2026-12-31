import type { ReactNode, RefObject } from "react";
import { useLanguage } from "../hooks/use-language";

const FECHAR = { pt: "Fechar", en: "Close", es: "Cerrar" };

interface ModalProps {
    /** Abra com ref.current?.showModal(). */
    ref: RefObject<HTMLDialogElement | null>;
    /** Id do título, lido por leitores de tela ao abrir. */
    labelledBy: string;
    /** Barra fixa no topo, ao lado do X: não rola com o conteúdo. */
    toolbar?: ReactNode;
    children: ReactNode;
}

/** Janela sobre a página. Fecha no X, com Esc ou clicando fora. */
export default function Modal({ ref, labelledBy, toolbar, children }: ModalProps) {
    const { language } = useLanguage();
    const close = () => ref.current?.close();

    return (
        <dialog
            ref={ref}
            aria-labelledby={labelledBy}
            onClick={(event) => {
                // O conteúdo cobre toda a janela, então clicar no próprio <dialog> é clicar fora.
                if (event.target === event.currentTarget) close();
            }}
            className="modal m-auto max-h-[88dvh] w-[calc(100%-2rem)] max-w-3xl overflow-hidden rounded-2xl border border-line bg-surface text-ink shadow-2xl"
        >
            <div className="relative flex max-h-[88dvh] flex-col">
                <button
                    type="button"
                    onClick={close}
                    aria-label={FECHAR[language]}
                    className="absolute right-3 top-3 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-line bg-surface transition-colors hover:border-accent hover:text-accent"
                >
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                        <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                </button>
                {toolbar && <div className="shrink-0 border-b border-line py-3 pl-5 pr-17 sm:pl-10">{toolbar}</div>}
                <div className="overflow-y-auto overscroll-contain">{children}</div>
            </div>
        </dialog>
    );
}
