/** Tempo mínimo do logo na tela, para a animação aparecer inteira. */
const MINIMO = 1100;
/** Com a conexão lenta, o site abre mesmo sem todas as imagens. */
const MAXIMO = 4000;

const esperar = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

async function abrirSite() {
    // A tela de entrada está no index.html, para aparecer antes de o site baixar
    const tela = document.getElementById("entrada");
    if (!tela) return;

    await esperar(MINIMO);
    // A essa altura a página já foi montada: falta só o que ainda está baixando
    const imagens = [...document.images].filter((imagem) => imagem.loading !== "lazy" && !imagem.complete);
    const carregado = Promise.all([document.fonts.ready, ...imagens.map((imagem) => imagem.decode().catch(() => {}))]);
    await Promise.race([carregado, esperar(MAXIMO - MINIMO)]);

    tela.dataset.fase = "sai";
    // Um pouco mais que a animação de saída (.cortina[data-fase="sai"])
    setTimeout(() => tela.remove(), 500);
}

/** Termina quando a tela de entrada começa a sair: é a hora de animar o que está atrás dela. */
export const siteAberto = abrirSite();
