import Text from "../components/text";
import { useLanguage } from "../hooks/use-language";

// Começa em 2027 e acompanha a virada dos anos seguintes.
const ANO = Math.max(2027, new Date().getFullYear());

export default function Baseboard() {
    const { language } = useLanguage();

    return (
        <footer className="border-t border-line">
            <div className="mx-auto flex max-w-7xl flex-col items-center gap-3 px-5 py-8 text-muted sm:flex-row sm:justify-between sm:px-8">
                <Text>© {ANO} Kauan Lima. {language === "pt" ? "Todos os direitos reservados." : "All rights reserved."}</Text>
                <a href="#inicio" className="py-2 text-sm font-medium hover:text-accent">{language === "pt" ? "Voltar ao topo" : "Back to top"}</a>
            </div>
        </footer>
    );
}
