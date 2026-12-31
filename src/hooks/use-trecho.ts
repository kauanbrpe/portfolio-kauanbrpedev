import { useEffect } from "react";

/**
 * Leva até o #trecho do endereço ao abrir a página. O navegador procura o trecho
 * antes de o React montar a página; ao voltar de um projeto, é preciso ir até ele.
 */
export function useTrecho() {
    useEffect(() => {
        const secao = location.hash && document.getElementById(location.hash.slice(1));
        if (!secao) return;
        secao.scrollIntoView({ behavior: "instant" });
        // A fonte pode chegar depois e mudar a altura do texto acima: acerta de novo, se a pessoa ainda não mexeu na página
        const controle = new AbortController();
        const parar = () => controle.abort();
        for (const evento of ["wheel", "touchstart", "pointerdown", "keydown"]) {
            window.addEventListener(evento, parar, { passive: true, signal: controle.signal });
        }
        document.fonts.ready.then(() => requestAnimationFrame(() => {
            if (!controle.signal.aborted) secao.scrollIntoView({ behavior: "instant" });
            parar();
        }));
        return parar;
    }, []);
}
