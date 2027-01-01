import type { ComponentProps, FC, ReactNode } from "react";

interface TagProps {
    icon?: FC<ComponentProps<"svg">>;
    children: ReactNode;
}

export default function Tag({ icon: Icon, children }: TagProps) {
    return (
        <li className="group flex items-center gap-2.5 rounded-lg border border-line bg-surface px-3.5 py-2 text-sm font-medium whitespace-nowrap transition-colors hover:border-accent">
            {Icon && (
                <Icon aria-hidden="true" className="h-5 w-5 shrink-0 fill-current text-accent transition-transform group-hover:scale-115" />
            )}
            {children}
        </li>
    );
}
