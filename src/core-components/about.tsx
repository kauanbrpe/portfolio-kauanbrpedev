import imgKauanPequeno from "../assets/images/186141320_1210295672762325_3260778299289279910_n 1.png";
import Section from "../components/section";
import Text from "../components/text";
import { calcularIdade } from "../utils/calcular-idade";

export default function About() {
    return (
        <Section id="sobremim" title="Sobre Mim">
            <div className="grid items-start gap-10 md:grid-cols-2 md:gap-14">
                <div className="space-y-5 text-base leading-relaxed md:text-lg">
                    <p>
                        Padrinho da Ísis e da Maria Luiza. Tenho {calcularIdade()} anos e faço Análise e Desenvolvimento de Sistemas pelo Centro Universitário Tiradentes pelo Programa
                        Embarque Digital, que é um programa em parceria da Prefeitura da Cidade do Recife e o Porto Digital, e
                        atuo como Desenvolvedor ServiceNow na Extreme Digital Experience.
                    </p>
                    <p>
                        Além disso, atuo como Designer Gráfico na página LOUD Pernambuco. No âmbito religioso, trabalho como Fotógrafo pela
                        Pastoral da Comunicação da Paróquia Nossa Senhora do Rosário e Santa Luzia, na Torre,
                        e desempenho tanto a fotografia quanto o design gráfico na
                        Pastoral da Comunicação da Paróquia de Nossa Senhora de Belém, na Encruzilhada.
                    </p>
                    <p>
                        Torcedor fanático do Náutico, fã de Linkin Park. Desde pequeno, fascinado pela computação.
                    </p>
                </div>

                <figure className="reveal">
                    <img
                        src={imgKauanPequeno}
                        alt="Kauan e o primo, crianças, ao lado do teclado do primeiro computador"
                        width={593}
                        height={412}
                        loading="lazy"
                        className="h-auto w-full rounded-2xl"
                    />
                    <figcaption className="mt-4">
                        <Text as="p" variant="body-md-bold">
                            Quando é desde pequeno, eu tô falando sério.
                        </Text>
                        <Text as="p" variant="body-sm" className="mt-1 text-muted">
                            Essa foto sou eu e meu primo, mexendo no meu primeiro computador, com 8 anos de idade, só usava para jogar.
                        </Text>
                    </figcaption>
                </figure>
            </div>
        </Section>
    );
}
