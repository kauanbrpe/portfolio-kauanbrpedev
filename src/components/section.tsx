import type { ReactNode } from "react";
import DecodedText from "./decoded-text";
import Text from "./text";

interface SectionProps {
    id: string;
    title: string;
    children: ReactNode;
}

export default function Section({ id, title, children }: SectionProps) {
    return (
        <section id={id} className="border-t border-line py-16 md:py-24">
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
                <Text as="h2" variant="body-bold-section" className="mb-10 md:mb-14">
                    <DecodedText key={title}>{title}</DecodedText>
                </Text>
                {children}
            </div>
        </section>
    );
}
