import { useEffect } from "react";

/** Sai devagar, ganha velocidade e freia antes de chegar. */
const suavizar = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

/** Faz os links para seções da página (#contato, #inicio...) deslizarem até elas. */
export function useDeslizar() {
    useEffect(() => {
        let quadro = 0;
        const parar = () => cancelAnimationFrame(quadro);

        function deslizar(alvo: HTMLElement) {
            parar();
            const inicio = window.scrollY;
            const margem = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
            // Recalculado a cada quadro: imagens que carregam no caminho mudam a posição da seção
            const destino = () => {
                const fim = document.documentElement.scrollHeight - window.innerHeight;
                return Math.min(Math.max(alvo.getBoundingClientRect().top + window.scrollY - margem, 0), fim);
            };
            const distancia = Math.abs(destino() - inicio);
            // Quanto mais longe, mais tempo, mas sem fazer esperar
            const duracao = Math.min(800 + distancia * 0.2, 1600);
            let comeco: number | undefined;

            function passo(agora: number) {
                comeco ??= agora;
                const progresso = Math.min((agora - comeco) / duracao, 1);
                window.scrollTo({ top: inicio + (destino() - inicio) * suavizar(progresso), behavior: "instant" });
                if (progresso < 1) quadro = requestAnimationFrame(passo);
            }
            quadro = requestAnimationFrame(passo);
        }

        function onClick(event: MouseEvent) {
            const link = (event.target as Element).closest('a[href^="#"]');
            if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            // Quem desativa animações no sistema continua indo direto
            if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            const hash = link.getAttribute("href")!;
            const alvo = document.getElementById(hash.slice(1));
            if (!alvo) return;

            event.preventDefault();
            if (location.hash !== hash) history.pushState(null, "", hash);
            // Como em um link comum, o Tab continua a partir da seção
            alvo.tabIndex = -1;
            alvo.focus({ preventScroll: true });
            deslizar(alvo);
        }

        // Se a pessoa rolar no meio do caminho, ela assume o controle
        document.addEventListener("click", onClick);
        window.addEventListener("wheel", parar, { passive: true });
        window.addEventListener("touchstart", parar, { passive: true });
        window.addEventListener("keydown", parar);
        window.addEventListener("popstate", parar);
        return () => {
            parar();
            document.removeEventListener("click", onClick);
            window.removeEventListener("wheel", parar);
            window.removeEventListener("touchstart", parar);
            window.removeEventListener("keydown", parar);
            window.removeEventListener("popstate", parar);
        };
    }, []);
}
