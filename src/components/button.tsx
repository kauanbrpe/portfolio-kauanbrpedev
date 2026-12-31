import React from "react";
import Icon from "./icon";
import SpinnerIcon from "../assets/icons/spinner.svg?react"
import {cva, type VariantProps} from 'class-variance-authority';

const buttonVariants = cva("inline-flex items-center justify-center cursor-pointer rounded-lg gap-2.5 font-semibold transition active:scale-[0.98]", {
    variants: {
        variant: {
            primary: "bg-accent text-on-accent hover:brightness-110",
            secondary: "bg-surface text-ink border border-line hover:border-accent hover:text-accent"
        },
        size: {
            small: "h-10 px-4 text-sm",
            md: "h-12 px-5 text-base"
        },
        disabled: {
            true: "opacity-50 pointer-events-none"
        },
        handling : {
            true: "pointer-events-none"
        }
    },
    defaultVariants: {
        variant: "primary",
        size: "md",
        disabled: false,
        handling: false,
    }
});

interface BaseProps extends Omit<VariantProps<typeof buttonVariants>, "disabled" | "handling"> {
    icon?: React.ComponentProps<typeof Icon>["svg"];
    handling?: boolean;
    disabled?: boolean;
    className?: string;
    children: React.ReactNode;
}

type ButtonProps = BaseProps & (
    | ({ href: string } & Omit<React.ComponentProps<"a">, "children">)
    | ({ href?: undefined } & Omit<React.ComponentProps<"button">, "children">)
);

/** Botão. Com `href` vira um link (<a>) com a mesma aparência. */
export default function Button({
    variant,
    size,
    disabled,
    className,
    children,
    handling,
    icon,
    ...props
}: ButtonProps) {
    const classes = buttonVariants({variant, size, disabled, handling, className});
    const content = (
        <>
            {icon && <Icon svg={handling ? SpinnerIcon : icon} animate={handling} />}
            {children}
        </>
    );

    if (props.href !== undefined) {
        const external = props.href.startsWith("http");
        return (
            <a className={classes} {...(external && { target: "_blank", rel: "noopener noreferrer" })} {...props}>
                {content}
            </a>
        );
    }

    return <button type="button" className={classes} disabled={disabled} {...props}>{content}</button>;
}
