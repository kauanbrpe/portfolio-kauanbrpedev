import Text from "../components/text";
import { useLanguage } from "../hooks/use-language";

// Começa em 2027 e acompanha a virada dos anos seguintes.
const ANO = Math.max(2027, new Date().getFullYear());

const TEXTOS = {
    pt: { direitos: "Todos os direitos reservados.", topo: "Voltar ao topo" },
    en: { direitos: "All rights reserved.", topo: "Back to top" },
    es: { direitos: "Todos los derechos reservados.", topo: "Volver arriba" },
};

export default function Baseboard() {
    const t = TEXTOS[useLanguage().language];

    return (
        <footer className="border-t border-line">
            <div className="mx-auto flex max-w-7xl flex-col items-center gap-3 px-5 py-8 text-muted sm:flex-row sm:justify-between sm:px-8">
                <Text>© {ANO} Kauan Lima. {t.direitos}</Text>
                <a href="#inicio" className="py-2 text-sm font-medium hover:text-accent">{t.topo}</a>
            </div>
        </footer>
    );
}
