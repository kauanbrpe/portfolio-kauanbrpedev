import React from "react";
import {cva, type VariantProps} from "class-variance-authority";

// A cor é herdada do elemento pai, para acompanhar o tema claro ou escuro.
const textVariants = cva("font-sans", {
    variants: {
        variant: {
            "body-sm": "text-sm leading-6 font-normal",
            "body-sm-bold": "text-sm leading-6 font-semibold",
            "body-base": "text-base leading-7 font-normal",
            "body-md": "text-xl font-semibold",
            "body-md-bold": "text-base leading-6 font-semibold",
            "body-bold-section": "text-3xl md:text-5xl font-bold tracking-tight",
            "body-bold-title-pages": "text-2xl md:text-3xl font-bold tracking-tight",
            "body-sm-italic": "text-sm leading-6 italic font-normal"
        }
    },
    defaultVariants: {
        variant: "body-sm"
    }
});

interface TextProps extends VariantProps<typeof textVariants> {
    as?: keyof React.JSX.IntrinsicElements;
    className?: string;
    children: React.ReactNode;
}

export default function Text({ as = "span", variant, className, children, ...props }: TextProps){
    return React.createElement(
        as,
        {
            className: textVariants({variant, className}),
            ...props
        },
        children
    );
}
