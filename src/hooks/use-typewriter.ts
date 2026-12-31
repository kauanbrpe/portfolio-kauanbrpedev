import { useEffect, useState } from "react";
import { siteAberto } from "../utils/entrada";
import { useReducedMotion } from "./use-reduced-motion";

const DIGITAR_MS = 95;
const APAGAR_MS = 55;

export interface Passo {
    texto: string;
    /** Tempo parado depois de chegar ao texto, em milissegundos. */
    pausa: number;
}

/**
 * Digita o texto de cada passo, sem parar: apaga só até onde o próximo é igual,
 * como quem corrige um erro. Espera a tela de entrada sair. Com as animações
 * desativadas no sistema, mostra o primeiro passo parado.
 */
export function useTypewriter(roteiro: Passo[]) {
    const reduced = useReducedMotion();
    const [{ texto, passo }, setEstado] = useState({ texto: "", passo: 0 });
    const [aberto, setAberto] = useState(false);

    useEffect(() => {
        siteAberto.then(() => setAberto(true));
    }, []);

    useEffect(() => {
        if (reduced || !aberto) return;
        const { texto: alvo, pausa } = roteiro[passo];

        let espera = pausa;
        let proximo = { texto, passo: (passo + 1) % roteiro.length };
        if (!alvo.startsWith(texto)) {
            espera = APAGAR_MS;
            proximo = { texto: texto.slice(0, -1), passo };
        } else if (texto !== alvo) {
            espera = DIGITAR_MS;
            proximo = { texto: alvo.slice(0, texto.length + 1), passo };
        }

        const timer = setTimeout(() => setEstado(proximo), espera);
        return () => clearTimeout(timer);
    }, [roteiro, texto, passo, reduced, aberto]);

    return reduced ? roteiro[0].texto : texto;
}
