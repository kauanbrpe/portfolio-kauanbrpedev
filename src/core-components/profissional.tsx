import { CiLocationOn } from "react-icons/ci";
import { FaCalendarAlt } from "react-icons/fa";
import { IoIosBusiness } from "react-icons/io";
import AutomationFlow from "../components/automation-flow";
import Section from "../components/section";
import Tag from "../components/tag";
import Text from "../components/text";

const DETALHES = [
    { icon: IoIosBusiness, texto: "Extreme Digital Experience" },
    { icon: CiLocationOn, texto: "Recife, Pernambuco" },
    { icon: FaCalendarAlt, texto: "Fevereiro 2026 - Presente" },
];

export default function Profissional() {
    return (
        <Section id="experiencia" title="Experiência Profissional">
            <article className="reveal overflow-hidden rounded-2xl border border-line bg-surface">
                <div className="grid gap-8 p-5 sm:p-8 md:grid-cols-[1fr_1.6fr] md:gap-12">
                    <div>
                        <Text as="h3" variant="body-bold-title-pages">Desenvolvedor ServiceNow</Text>
                        <ul className="mt-5 space-y-3">
                            {DETALHES.map(({ icon: Icon, texto }) => (
                                <li key={texto} className="flex items-center gap-3 text-muted">
                                    <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-accent" />
                                    {texto}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <Text as="p" variant="body-base">
                            Atuo no desenvolvimento de aplicações na plataforma ServiceNow, apoiando a parametrização de ferramentas,
                            funcionalidades e interfaces, além de auxiliar na implementação de fluxos de trabalho e no
                            desenvolvimento de soluções na plataforma.
                        </Text>
                        <Text as="h4" variant="body-sm-bold" className="mb-3 mt-6">Tecnologias</Text>
                        <ul className="flex flex-wrap gap-2.5">
                            <Tag>JavaScript</Tag>
                            <Tag>AngularJS</Tag>
                            <Tag>ServiceNow</Tag>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-line px-2 py-7 sm:px-8">
                    <AutomationFlow />
                </div>
            </article>
        </Section>
    );
}
