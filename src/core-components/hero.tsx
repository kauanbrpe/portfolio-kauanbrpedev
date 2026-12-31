import { CiFileOn } from "react-icons/ci";
import imgKauan from "../assets/images/1768418275548.jpg";
import BinaryRain from "../components/binary-rain";
import Button from "../components/button";
import Text from "../components/text";
import { useLanguage } from "../hooks/use-language";
import { useTypewriter, type Passo } from "../hooks/use-typewriter";
import { calcularIdade } from "../utils/calcular-idade";

const NOME = "Kauan Lima";

const TEXTOS = {
    pt: {
        cargo: "Dev ServiceNow - EDX",
        curso: "ADS - UNIT",
        bio: (idade: number) =>
            `Tenho ${idade} anos, sou Pernambucano de Recife e sou apaixonado pela computação desde criança.`,
        contato: "Entre em contato",
        curriculo: "Ver meu CV",
        citacao: "Todos nascem originais, mas muitos morrem como fotocópias - São Carlo Acutis",
    },
    en: {
        cargo: "ServiceNow Dev - EDX",
        curso: "Systems Analysis - UNIT",
        bio: (idade: number) =>
            `I'm ${idade} years old, from Recife, Brazil, and I've been passionate about computing since I was a kid.`,
        contato: "Get in touch",
        curriculo: "View my resume",
        citacao: "All are born as originals, but many die as photocopies - Saint Carlo Acutis",
    },
    es: {
        cargo: "Dev ServiceNow - EDX",
        curso: "Análisis de Sistemas - UNIT",
        bio: (idade: number) =>
            `Tengo ${idade} años, soy de Recife, Brasil, y me apasiona la computación desde niño.`,
        contato: "Contáctame",
        curriculo: "Ver mi CV",
        citacao: "Todos nacen como originales, pero muchos mueren como fotocopias - San Carlo Acutis",
    },
};

const CERTO: Passo = { texto: NOME, pausa: 4000 };
const APAGADO: Passo = { texto: "", pausa: 350 };
const erro = (texto: string): Passo => ({ texto, pausa: 500 });

/** O nome vai e volta: na primeira vez sai certo; depois, com um erro de digitação que é corrigido. */
const ROTEIRO = [
    CERTO, APAGADO,
    erro("Cauan"), CERTO, APAGADO,
    erro("Kauã"), CERTO, APAGADO,
    CERTO, APAGADO,
    erro("Jau"), CERTO, APAGADO,
    erro("Kauan Lin"), CERTO, APAGADO,
    erro("Cauã"), CERTO, APAGADO,
];

/** Separado do Hero para só o nome ser redesenhado a cada letra. */
function NomeDigitado() {
    return <>{useTypewriter(ROTEIRO)}<span className="caret" /></>;
}

export default function Hero() {
    const t = TEXTOS[useLanguage().language];

    return (
        <section id="inicio" className="relative isolate overflow-hidden">
            <BinaryRain className="rain-mask -z-20 opacity-80" />
            {/* Clareia ou escurece a chuva atrás do texto */}
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-page/65 md:bg-transparent md:bg-linear-to-r md:from-page/85 md:from-40% md:to-page/0 md:to-70%" />

            <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 py-12 sm:px-8 md:min-h-[calc(100svh-4rem)] md:grid-cols-[1fr_auto] md:gap-12 md:py-16">
                <div className="text-center md:text-left">
                    {/* Altura fixa: digitar não move o resto da página */}
                    <h1 className="flex h-16 items-center justify-center font-bold tracking-tight md:h-24 md:justify-start">
                        <span className="sr-only">{NOME}</span>
                        <span aria-hidden="true" className="whitespace-nowrap text-4xl min-[360px]:text-5xl sm:text-6xl lg:text-7xl">
                            <NomeDigitado />
                        </span>
                    </h1>

                    <Text as="p" variant="body-bold-title-pages" className="mt-2 text-accent">
                        <span className="block sm:inline">{t.cargo}</span>
                        <span className="hidden sm:inline"> | </span>
                        <span className="block sm:inline">{t.curso}</span>
                    </Text>
                    <Text as="p" variant="body-base" className="mx-auto mt-5 max-w-md md:mx-0 md:text-lg">
                        {t.bio(calcularIdade())}
                    </Text>

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start">
                        <Button href="#contato">{t.contato}</Button>
                        <Button variant="secondary" icon={CiFileOn} href="/curriculo" data-transicao>{t.curriculo}</Button>
                    </div>

                    <Text as="p" variant="body-sm-italic" className="mx-auto mt-8 max-w-md text-muted md:mx-0">
                        {t.citacao}
                    </Text>
                </div>

                <img
                    src={imgKauan}
                    alt="Kauan Lima"
                    width={800}
                    height={800}
                    className="mx-auto h-auto w-full max-w-72 rounded-3xl border border-line md:w-72 lg:w-88 lg:max-w-none"
                />
            </div>
        </section>
    );
}
