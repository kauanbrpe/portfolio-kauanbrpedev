import Section from "../components/section";
import Tag from "../components/tag";
import Text from "../components/text";
import { STACK_CATEGORIES } from "../data/stacks";
import { useLanguage } from "../hooks/use-language";

const TITULO = { pt: "Stacks", en: "Tech Stack", es: "Tecnologías" };

export default function Stacks() {
    const { language } = useLanguage();

    return (
        <Section id="stacks" title={TITULO[language]}>
            <div className="divide-y divide-line">
                {STACK_CATEGORIES.map(({ title, items }) => (
                    <div key={title.pt} className="reveal grid gap-4 py-6 first:pt-0 last:pb-0 md:grid-cols-[15rem_1fr] md:gap-8">
                        <Text as="h3" variant="body-md" className="md:pt-1.5">{title[language]}</Text>
                        <ul className="flex flex-wrap content-start gap-2.5">
                            {items.map(({ name, icon }) => (
                                <Tag key={name} icon={icon}>{name}</Tag>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </Section>
    );
}
