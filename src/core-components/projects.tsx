import { useId, useRef, type ReactNode } from "react";
import logoControlDesk from "../assets/images/Imagem do WhatsApp de 2025-11-26 à(s) 13.47.51_b063add1-depositphotos-bgremover (1).png";
import imgPadreRomeu from "../assets/images/486772425_2180222339102982_6590822658095949303_n.jpg";
import logoLis from "../assets/images/LIS LOGO SEM FUNDO.png";
import logoNossaVoz from "../assets/images/nossa-voz-logo.webp";
import logoObrasSociais from "../assets/images/romeuconnect-logo.webp";
import Button from "../components/button";
import Modal from "../components/modal";
import Section from "../components/section";
import Text from "../components/text";

interface ProjectProps {
    title: string;
    subtitle: string;
    logo: ReactNode;
    /** Cor de fundo do logo: é a mesma nos dois temas, para o logo sempre aparecer. */
    logoBackground: string;
    result: string;
    url?: string;
    /** Conteúdo extra no fim do cartão. */
    footer?: ReactNode;
    /** O primeiro parágrafo fica sempre visível; o texto completo abre na janela de "Ler mais". */
    children: ReactNode;
}

function Project({ title, subtitle, logo, logoBackground, result, url, footer, children }: ProjectProps) {
    const modal = useRef<HTMLDialogElement>(null);
    const titleId = useId();

    const subtitleLine = (
        <Text as="p" variant="body-sm-bold" className="mt-1 text-accent">{subtitle}</Text>
    );
    const highlight = (
        <Text as="p" variant="body-sm-bold" className="mb-5 mt-4 border-l-4 border-accent pl-3">{result}</Text>
    );

    return (
        <>
            <article className="reveal flex flex-col overflow-hidden rounded-2xl border border-line bg-surface sm:flex-row xl:min-h-[30rem]">
                <div className={`flex h-52 shrink-0 items-center justify-center p-4 sm:h-auto sm:w-44 lg:w-56 xl:w-44 ${logoBackground}`}>{logo}</div>

                <div className="flex min-w-0 grow flex-col p-5 sm:p-6">
                    <Text as="h3" variant="body-bold-title-pages">{title}</Text>
                    {subtitleLine}
                    <div className="mt-4 text-[0.9375rem] leading-6 [&>p:not(:first-child)]:hidden">{children}</div>
                    {highlight}
                    {footer}
                    <div className="mt-auto flex flex-wrap gap-2.5">
                        {url && <Button href={url} size="small">Confira o projeto</Button>}
                        <Button
                            variant="secondary"
                            size="small"
                            aria-haspopup="dialog"
                            aria-label={`Ler mais sobre ${title}`}
                            onClick={() => modal.current?.showModal()}
                        >
                            Ler mais
                        </Button>
                    </div>
                </div>
            </article>

            <Modal ref={modal} labelledBy={titleId}>
                <div className={`flex h-44 items-center justify-center p-4 sm:h-52 [&>img]:h-full [&>img]:w-auto [&>img]:object-contain ${logoBackground}`}>{logo}</div>
                <div className="p-5 sm:p-8">
                    <h3 id={titleId} className="text-2xl font-bold tracking-tight md:text-3xl">{title}</h3>
                    {subtitleLine}
                    <div className="mt-5 space-y-4 leading-7">{children}</div>
                    {highlight}
                    {footer}
                    {url && <Button href={url} className="w-full sm:w-auto">Confira o projeto</Button>}
                </div>
            </Modal>
        </>
    );
}

export default function Projects() {
    return (
        <Section id="projeto" title="Projetos">
            <div className="grid items-start gap-6 xl:grid-cols-2">
                <Project
                    title="LÍS"
                    subtitle="Saúde da Mulher"
                    logo={<img src={logoLis} alt="Logo LÍS" loading="lazy" className="h-full w-auto sm:h-auto sm:w-32" />}
                    logoBackground="bg-[#6b1f3d]"
                    result="7ª colocação no Demoday do Kickoff 2025.1"
                    url="https://www.behance.net/gallery/228664279/LIS-Kickoff-20251-UNIT-Pernambuco-Porto-Digital"
                >
                    <p>
                        A LÍS é um aplicativo focado no bem-estar da mulher. Ele oferece calendários detalhados para monitorar os
                        ciclos menstrual, folicular, de ovulação e lúteo. Além disso, inclui um modo parceiro, permitindo que um
                        amigo, um familiar ou o próprio parceiro acompanhe e compreenda o estado de sua companheira, promovendo o
                        apoio mútuo.
                    </p>
                    <p>
                        Fui o responsável pelo design do projeto, fazendo o Figma, o slide e os posts da rede social.
                    </p>
                    <p>
                        Esse projeto foi finalista do Demoday do Kickoff 2025.1, representando, com mais dois projetos, o Centro
                        Universitário Tiradentes - Recife. No segundo semestre de 2025, a LÍS foi uma das selecionadas para
                        apresentar na Arena Educação no REC'n'Play 2025, o maior evento gratuito de tecnologia do Brasil.
                    </p>
                </Project>

                <Project
                    title="ControlDesk"
                    subtitle="Requisição de equipamentos de TI"
                    logo={<img src={logoControlDesk} alt="Logo ControlDesk" loading="lazy" className="w-52 sm:w-full" />}
                    logoBackground="bg-[#e9eff4]"
                    result="4ª colocação no SkillUp da EDX 2025.2"
                    url="https://www.behance.net/gallery/241011133/ControlDesk-RiseUp-20252-EDX-UNIT-PE-PD"
                >
                    <p>
                        O ControlDesk é uma aplicação voltada para requisição de equipamentos de TI, feita na ServiceNow. Em vez de
                        pedidos espalhados e sem retorno, tudo fica centralizado em um só lugar, e as automações informam ao
                        usuário final em qual etapa está a sua solicitação, do pedido à conclusão.
                    </p>
                    <p>
                        Fui o responsável por toda a programação do projeto: as tabelas, que guardam e organizam os dados; os Record
                        Producers, formulários por onde o usuário faz o pedido; e os fluxos no Flow Designer, que automatizam o
                        andamento de cada solicitação.
                    </p>
                    <p>
                        Esse projeto foi um desafio proposto pela Extreme Digital Experience, pela Residência Tecnológica do Porto
                        Digital, e me permitiu aplicar a ServiceNow na prática, da modelagem dos dados à automação do processo.
                    </p>
                </Project>

                <Project
                    title="Tech Voz"
                    subtitle="Lógica de programação para crianças"
                    logo={<img src={logoNossaVoz} alt="Logo da Associação Nossa Voz em Ação" width={866} height={354} loading="lazy" className="w-64 sm:w-full" />}
                    logoBackground="bg-[#051d3f]"
                    result="Experiência Extensionista I - Centro Universitário Tiradentes de Pernambuco"
                >
                    <p>
                        O Tech Voz consiste no ensino de lógica de programação para crianças de 8 a 10 anos, residentes no bairro
                        de Sítio Novo, em Olinda, e atendidas pela ONG Nossa Voz, situada no mesmo bairro.
                    </p>
                    <p>
                        A lógica é a base de qualquer programa: organizar as ideias, dividir um problema em partes menores e
                        definir, passo a passo, como chegar à solução. Aprendida ainda na infância, ela estimula o raciocínio, a
                        criatividade e a autonomia, habilidades que servem para a escola e para a vida, dentro e fora da
                        tecnologia.
                    </p>
                    <p>
                        Ao levar esse ensino às crianças da comunidade, o projeto une a universidade ao trabalho social da ONG,
                        aproxima os pequenos da computação desde cedo e usa a tecnologia como ferramenta de inclusão.
                    </p>
                </Project>

                <Project
                    title="RomeuConnect"
                    subtitle="Sistema das Obras Sociais Padre Romeu da Fonte"
                    logo={<img src={logoObrasSociais} alt="Logo das Obras Sociais Padre Romeu da Fonte" width={880} height={980} loading="lazy" className="h-full w-auto sm:h-auto sm:w-full" />}
                    logoBackground="bg-[#f5f5f5]"
                    result="Experiência Extensionista II - Centro Universitário Tiradentes de Pernambuco"
                    footer={
                        <figure className="mb-5 flex items-center gap-4 border-t border-line pt-4">
                            <img
                                src={imgPadreRomeu}
                                alt="Kauan, ainda criança, abraçado com Padre Romeu"
                                width={294}
                                height={294}
                                loading="lazy"
                                className="h-20 w-20 shrink-0 rounded-xl"
                            />
                            <div>
                                <blockquote className="text-sm italic leading-6 text-balance">
                                    A Torre é minha vida; se eu sair daqui um dia, que eu saia sem falar mais
                                </blockquote>
                                <figcaption className="text-xs text-muted">Romeu da Fonte</figcaption>
                            </div>
                        </figure>
                    }
                >
                    <p>
                        O projeto consiste no desenvolvimento do Sistema das Obras Sociais Padre Romeu da Fonte, uma ONG sem fins
                        lucrativos localizada no bairro da Torre, Zona Oeste do Recife.
                    </p>
                    <p>
                        Ele foi desenvolvido para modernizar e fortalecer o impacto social da instituição que orgulhosamente
                        carrega o nome do Padre Romeu da Fonte. Reconhecido por sua profunda dedicação às causas sociais e pelo
                        olhar atento aos mais vulneráveis, Padre Romeu deixou um legado eterno de solidariedade, fé e transformação
                        comunitária.
                    </p>
                    <p>
                        Este sistema nasce com o propósito de honrar essa memória, utilizando a tecnologia como ferramenta para
                        otimizar os processos da ONG, ampliar o alcance de suas ações e garantir que o amor ao próximo, que sempre
                        guiou a vida do Padre Romeu, continue gerando frutos e transformando realidades.
                    </p>
                </Project>
            </div>
        </Section>
    );
}
