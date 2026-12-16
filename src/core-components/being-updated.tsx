import Text from "../components/text";

export default function BeingUpdated() {
    return (
        <section
            id="atualizacao"
            className="min-h-[calc(60vh-10rem)] flex items-center bg-black text-white py-10"
        >
            <div className="max-w-5xl mx-auto px-6 w-full">
                <Text as="h2" variant="body-bold-title-pages" className="text-2xl md:text-4xl text-center mb-12">
                    Página em Atualização
                </Text>

                <div className="grid gap-10 md:grid-cols-2 items-start">
                    <div className="text-base md:text-lg leading-relaxed space-y-6">
                        <p>
                            Esta página está em atualização. Em breve, você poderá acessar informações detalhadas sobre o conteúdo que está sendo desenvolvido.
                        </p>

                        <p>
                            Agradecemos pela sua paciência e compreensão enquanto trabalhamos para melhorar a experiência do usuário.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}