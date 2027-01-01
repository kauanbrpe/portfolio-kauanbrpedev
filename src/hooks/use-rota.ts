import { useEffect, useState } from "react";

/** Tempo com o logo na tela: o suficiente para ver a animação, sem fazer esperar. */
const DURACAO = 1100;
/** Menos de 1 segundo depois do clique: passando disso, o Safari bloqueia a nova aba. */
const DURACAO_NOVA_ABA = 900;

// O código de cada página só é baixado na primeira vez que ela é aberta
export const carregarApresentacao = () => import("../core-components/apresentacao");
export const carregarCurriculo = () => import("../core-components/curriculo");

function carregarPagina(caminho: string) {
    if (caminho.startsWith("/projetos/")) return carregarApresentacao();
    if (caminho.startsWith("/curriculo")) return carregarCurriculo();
}

export interface Transicao {
    fase: "entra" | "sai";
    /** De onde o clique partiu: a cortina abre a partir desse ponto. */
    x: number;
    y: number;
    /** Vai abrir o link em uma nova aba, e a cortina avisa. */
    novaAba?: boolean;
}

/**
 * Página atual do site. Links com `data-transicao` trocam de página sem
 * recarregar, com a animação do logo no meio. Se o link é de outro site ou tem
 * `target="_blank"`, ele abre em uma nova aba depois da animação.
 */
export function useRota() {
    const [caminho, setCaminho] = useState(location.pathname);
    const [transicao, setTransicao] = useState<Transicao | null>(null);

    useEffect(() => {
        let ocupado = false;

        async function abrir({ href, target }: HTMLAnchorElement, x: number, y: number) {
            ocupado = true;
            // A janela de "Ler mais" ficaria por cima da cortina
            document.querySelector<HTMLDialogElement>("dialog[open]")?.close();
            const { origin, pathname } = new URL(href);
            const novaAba = target === "_blank" || origin !== location.origin;
            const semAnimacao = matchMedia("(prefers-reduced-motion: reduce)").matches;
            if (!semAnimacao) setTransicao({ fase: "entra", x, y, novaAba });
            try {
                await Promise.all([
                    novaAba || carregarPagina(pathname),
                    new Promise((resolve) => setTimeout(resolve, semAnimacao ? 0 : novaAba ? DURACAO_NOVA_ABA : DURACAO)),
                ]);
            } catch {
                // Sem conexão ou site atualizado no meio da visita: abre do jeito normal
                location.assign(href);
                return;
            }
            if (novaAba) {
                const aba = window.open(href, "_blank");
                if (!aba) {
                    // Nova aba bloqueada pelo navegador: abre nesta, e a cortina fica até o outro site carregar
                    location.assign(href);
                    return;
                }
                aba.opener = null;
                if (!semAnimacao) setTransicao({ fase: "sai", x, y, novaAba });
                ocupado = false;
                return;
            }
            history.pushState(null, "", href);
            setCaminho(location.pathname);
            if (!location.hash) window.scrollTo({ top: 0, behavior: "instant" });
            if (!semAnimacao) setTransicao({ fase: "sai", x, y });
            ocupado = false;
        }

        function onClick(event: MouseEvent) {
            const link = (event.target as Element).closest<HTMLAnchorElement>("a[data-transicao]");
            // Ctrl, Shift ou botão do meio continuam abrindo em outra aba
            if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            if (ocupado) return;
            // Medido antes de fechar a janela, que tira o botão da tela
            const { left, top, width, height } = link.getBoundingClientRect();
            abrir(link, left + width / 2, top + height / 2);
        }

        function onPopState() {
            // O navegador devolve a rolagem de onde a pessoa estava; sem isto, a página iria deslizando até lá
            const { style } = document.documentElement;
            style.scrollBehavior = "auto";
            setTimeout(() => (style.scrollBehavior = ""), 200);
            setCaminho(location.pathname);
        }

        function onPageShow(event: PageTransitionEvent) {
            // Ao voltar de outro site, o navegador pode devolver a página como estava: com a cortina na frente
            if (!event.persisted) return;
            ocupado = false;
            setTransicao(null);
        }

        document.addEventListener("click", onClick);
        window.addEventListener("popstate", onPopState);
        window.addEventListener("pageshow", onPageShow);
        return () => {
            document.removeEventListener("click", onClick);
            window.removeEventListener("popstate", onPopState);
            window.removeEventListener("pageshow", onPageShow);
        };
    }, []);

    return { caminho, transicao, encerrar: () => setTransicao(null) };
}
