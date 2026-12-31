import type { ComponentProps, FC } from "react";
import { FaGithub, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import Lattes from "../assets/icons/lattes.svg?react";
import Icon from "../components/icon";
import Section from "../components/section";
import { useLanguage, type Translated } from "../hooks/use-language";

interface Contato {
    /** Nomes iguais em todos os idiomas são só um texto. */
    name: string | Translated<string>;
    label: string | Translated<string>;
    href: string;
    icon: FC<ComponentProps<"svg">>;
}

const LINKS: Contato[] = [
    { name: { pt: "E-mail", en: "Email", es: "Correo" }, label: "dev@kauanbrpe.com.br", href: "mailto:dev@kauanbrpe.com.br", icon: MdEmail },
    { name: "LinkedIn", label: "/kauanbrpe", href: "https://www.linkedin.com/in/kauanbrpe/", icon: FaLinkedinIn },
    { name: "GitHub", label: "/kauanbrpe", href: "https://github.com/kauanbrpe", icon: FaGithub },
    { name: "Instagram", label: "@dev.kauanbrpe", href: "https://www.instagram.com/dev.kauanbrpe/", icon: FaInstagram },
    { name: "Lattes", label: { pt: "Currículo Lattes", en: "Lattes CV", es: "Currículum Lattes" }, href: "https://lattes.cnpq.br/6860961717611650", icon: Lattes },
];

const TITULO = { pt: "Contato", en: "Contact", es: "Contacto" };

function Cartao({ name, label, href, icon }: Contato) {
    const { language } = useLanguage();
    const traduzir = (texto: Contato["name"]) => (typeof texto === "string" ? texto : texto[language]);
    // As redes abrem em outra aba, com a tela de carregamento antes; o e-mail abre direto no aplicativo
    const outraAba = href.startsWith("https:") ? { target: "_blank", rel: "noopener noreferrer", "data-transicao": true } : {};

    return (
        <a href={href} {...outraAba} className="flex h-full w-full items-center gap-4 rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-accent hover:text-accent">
            <Icon svg={icon} className="h-7 w-7 fill-current text-accent" />
            <span className="min-w-0">
                <span className="block text-sm text-muted">{traduzir(name)}</span>
                <span className="block font-semibold wrap-anywhere">{traduzir(label)}</span>
            </span>
        </a>
    );
}

export default function Links() {
    const { language } = useLanguage();

    return (
        <Section id="contato" title={TITULO[language]}>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6 lg:gap-4">
                {LINKS.map((link, i) => (
                    <li key={link.href} className={i === 0 ? "sm:col-span-2 lg:col-span-3" : i === 1 ? "lg:col-span-3" : "lg:col-span-2"}>
                        <Cartao {...link} />
                    </li>
                ))}
            </ul>
        </Section>
    );
}
