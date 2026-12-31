import Section from "../components/section";
import Tag from "../components/tag";
import Text from "../components/text";
import { STACK_CATEGORIES } from "../data/stacks";

export default function Stacks() {
    return (
        <Section id="stacks" title="Stacks">
            <div className="divide-y divide-line">
                {STACK_CATEGORIES.map(({ title, items }) => (
                    <div key={title} className="reveal grid gap-4 py-6 first:pt-0 last:pb-0 md:grid-cols-[15rem_1fr] md:gap-8">
                        <Text as="h3" variant="body-md" className="md:pt-1.5">{title}</Text>
                        <ul className="flex flex-wrap gap-2.5">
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
