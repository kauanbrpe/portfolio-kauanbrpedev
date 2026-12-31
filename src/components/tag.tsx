import type { ComponentProps, FC, ReactNode } from "react";

type IconType = FC<ComponentProps<"svg">>;

interface TagProps {
    icon?: IconType;
    /** Segunda tecnologia na mesma etiqueta, separada por uma barra. */
    pair?: { name: string; icon: IconType };
    children: ReactNode;
}

function TagIcon({ icon: Icon }: { icon: IconType }) {
    return (
        <Icon aria-hidden="true" className="h-5 w-5 shrink-0 fill-current text-accent transition-transform group-hover:scale-115" />
    );
}

export default function Tag({ icon, pair, children }: TagProps) {
    return (
        <li className="group flex items-center gap-2.5 rounded-lg border border-line bg-surface px-3.5 py-2 text-sm font-medium transition-colors hover:border-accent">
            {icon && <TagIcon icon={icon} />}
            {children}
            {pair && (
                <>
                    <span className="text-muted">/</span>
                    <TagIcon icon={pair.icon} />
                    {pair.name}
                </>
            )}
        </li>
    );
}
