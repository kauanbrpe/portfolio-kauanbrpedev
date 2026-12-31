import Text from "../components/text";

export default function Baseboard() {
    return (
        <footer className="border-t border-line">
            <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-5 py-8 text-muted sm:flex-row sm:justify-between sm:px-8">
                <Text>© {new Date().getFullYear()} Kauan Lima. Todos os direitos reservados.</Text>
                <a href="#inicio" className="py-2 text-sm font-medium hover:text-accent">Voltar ao topo</a>
            </div>
        </footer>
    );
}
