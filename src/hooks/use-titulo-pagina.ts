import { useEffect } from "react";

const TITULO_INICIAL = "Kauan Lima | DEV";

/** Título da aba enquanto a página está aberta. */
export function useTituloPagina(titulo: string) {
    useEffect(() => {
        document.title = `${titulo} | Kauan Lima`;
        return () => {
            document.title = TITULO_INICIAL;
        };
    }, [titulo]);
}
