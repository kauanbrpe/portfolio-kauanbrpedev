import { Document, Font, Link, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import montserrat400 from "@fontsource/montserrat/files/montserrat-latin-400-normal.woff?url";
import montserrat400Italic from "@fontsource/montserrat/files/montserrat-latin-400-italic.woff?url";
import montserrat700 from "@fontsource/montserrat/files/montserrat-latin-700-normal.woff?url";
import { CONTATOS, OBJETIVO, PESSOA, SECOES, TECNOLOGIAS } from "../data/curriculo";

Font.register({
    family: "Montserrat",
    fonts: [
        { src: montserrat400 },
        { src: montserrat400Italic, fontStyle: "italic" },
        { src: montserrat700, fontWeight: 700 },
    ],
});
// Sem hifenização: o padrão separa as sílabas pelas regras do inglês
Font.registerHyphenationCallback((word) => [word]);

const ACCENT = "#0a7866";
const MUTED = "#4d5956";

const s = StyleSheet.create({
    page: { paddingVertical: 26, paddingHorizontal: 40, fontFamily: "Montserrat", fontSize: 8.1, lineHeight: 1.34, color: "#121716" },
    nome: { fontSize: 21, fontWeight: 700, lineHeight: 1.2 },
    cargo: { fontSize: 12, fontWeight: 700, color: ACCENT, marginBottom: 6 },
    contatos: { flexDirection: "row", flexWrap: "wrap", columnGap: 9, rowGap: 2 },
    link: { color: ACCENT, textDecoration: "none" },
    secao: { marginTop: 7 },
    titulo: { fontSize: 10.5, fontWeight: 700, color: ACCENT, textTransform: "uppercase", borderBottom: "1 solid #d3dcd9", paddingBottom: 1, marginBottom: 4 },
    item: { marginBottom: 5 },
    itemTitulo: { fontSize: 9.3 },
    negrito: { fontWeight: 700 },
    italico: { fontStyle: "italic" },
    apoio: { fontSize: 7.5, color: MUTED },
});

export default function CurriculoPdf() {
    return (
        <Document title={`Currículo - ${PESSOA.nome}`} author={PESSOA.nome} language="pt-BR">
            <Page size="A4" style={s.page}>
                <Text style={s.nome}>{PESSOA.nome}</Text>
                <Text style={s.cargo}>{PESSOA.cargo}</Text>
                <View style={s.contatos}>
                    {CONTATOS.map(({ nome, texto, href }) => (
                        <Text key={nome}>
                            <Text style={s.negrito}>{nome}: </Text>
                            <Link src={href} style={s.link}>{texto}</Link>
                        </Text>
                    ))}
                </View>

                <View style={s.secao}>
                    <Text style={s.titulo}>Objetivo Profissional</Text>
                    <Text>{OBJETIVO}</Text>
                </View>

                <View style={s.secao}>
                    <Text style={s.titulo}>Tecnologias</Text>
                    {TECNOLOGIAS.map(({ nome, lista }) => (
                        <Text key={nome}><Text style={s.negrito}>{nome}: </Text>{lista}</Text>
                    ))}
                </View>

                {SECOES.map(({ titulo, itens }) => (
                    <View key={titulo} style={s.secao}>
                        <Text style={s.titulo} minPresenceAhead={60}>{titulo}</Text>
                        {itens.map((item) => (
                            <View key={item.titulo} style={s.item} wrap={false}>
                                <Text style={s.itemTitulo}>
                                    <Text style={s.negrito}>{item.titulo}</Text> — <Text style={s.italico}>{item.local}</Text>
                                </Text>
                                {item.detalhe && <Text>{item.detalhe}</Text>}
                                {item.periodo && <Text style={s.apoio}>{item.periodo}</Text>}
                                {item.descricao && <Text style={{ marginTop: 1 }}>{item.descricao}</Text>}
                                {item.stacks && <Text style={[s.apoio, s.italico]}>Stacks: {item.stacks}.</Text>}
                            </View>
                        ))}
                    </View>
                ))}
            </Page>
        </Document>
    );
}
