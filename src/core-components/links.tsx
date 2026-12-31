import { useRef, type ComponentProps, type FC } from "react";
import { FaGithub, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import Lattes from "../assets/icons/lattes.svg?react";
import Icon from "../components/icon";
import Section from "../components/section";
import { useLanguage, type Translated } from "../hooks/use-language";
import RedeSocial, { type Rede } from "./rede-social";

interface Contato {
    /** Nomes iguais em todos os idiomas são só um texto. */
    name: string | Translated<string>;
    label: string | Translated<string>;
    href: string;
    icon: FC<ComponentProps<"svg">>;
    /** Com a rede informada, o cartão abre a prévia do perfil; sem ela, é um link comum. */
    rede?: Rede;
}

const LINKS: Contato[] = [
    { name: { pt: "E-mail", en: "Email", es: "Correo" }, label: "dev@kauanbrpe.com.br", href: "mailto:dev@kauanbrpe.com.br", icon: MdEmail },
    { name: "LinkedIn", label: "/kauanbrpe", href: "https://www.linkedin.com/in/kauanbrpe/", icon: FaLinkedinIn, rede: "linkedin" },
    { name: "GitHub", label: "/kauanbrpe", href: "https://github.com/kauanbrpe", icon: FaGithub, rede: "github" },
    { name: "Instagram", label: "@dev.kauanbrpe", href: "https://www.instagram.com/dev.kauanbrpe/", icon: FaInstagram, rede: "instagram" },
    { name: "Lattes", label: { pt: "Currículo Lattes", en: "Lattes CV", es: "Currículum Lattes" }, href: "https://lattes.cnpq.br/6860961717611650", icon: Lattes, rede: "lattes" },
];

const TITULO = { pt: "Contato", en: "Contact", es: "Contacto" };

const CARTAO = "flex h-full w-full cursor-pointer items-center gap-4 rounded-2xl border border-line bg-surface p-5 text-left transition-colors hover:border-accent hover:text-accent";

function Cartao({ name, label, href, icon, rede }: Contato) {
    const { language } = useLanguage();
    const janela = useRef<HTMLDialogElement>(null);
    const traduzir = (texto: Contato["name"]) => (typeof texto === "string" ? texto : texto[language]);

    const conteudo = (
        <>
            <Icon svg={icon} className="h-7 w-7 fill-current text-accent" />
            <span className="min-w-0">
                <span className="block text-sm text-muted">{traduzir(name)}</span>
                <span className="block font-semibold wrap-anywhere">{traduzir(label)}</span>
            </span>
        </>
    );

    if (!rede) return <a href={href} className={CARTAO}>{conteudo}</a>;

    return (
        <>
            <button type="button" aria-haspopup="dialog" onClick={() => janela.current?.showModal()} className={CARTAO}>{conteudo}</button>
            <RedeSocial ref={janela} rede={rede} nome={traduzir(name)} usuario={traduzir(label)} href={href} icone={icon} />
        </>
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
