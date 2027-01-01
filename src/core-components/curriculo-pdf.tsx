import { Document, Font, Link, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import montserrat400 from "@fontsource/montserrat/files/montserrat-latin-400-normal.woff?url";
import montserrat400Italic from "@fontsource/montserrat/files/montserrat-latin-400-italic.woff?url";
import montserrat700 from "@fontsource/montserrat/files/montserrat-latin-700-normal.woff?url";
import { CURRICULO, NOME, SITE, linkDoProjeto } from "../data/curriculo";
import type { Language } from "../hooks/use-language";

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

const TEXTOS = {
    pt: { stacks: "Stacks", titulo: "Currículo", lang: "pt-BR", projeto: "Ver projeto" },
    en: { stacks: "Stacks", titulo: "Resume", lang: "en-US", projeto: "View project" },
    es: { stacks: "Tecnologías", titulo: "Currículum", lang: "es-MX", projeto: "Ver proyecto" },
};

const ACCENT = "#0a7866";
const MUTED = "#4d5956";

const s = StyleSheet.create({
    page: { paddingVertical: 20, paddingHorizontal: 38, fontFamily: "Montserrat", fontSize: 8, lineHeight: 1.28, color: "#121716" },
    nome: { fontSize: 21, fontWeight: 700, lineHeight: 1.2 },
    cargo: { fontSize: 12, fontWeight: 700, color: ACCENT, marginBottom: 6 },
    contatos: { flexDirection: "row", flexWrap: "wrap", columnGap: 8, rowGap: 2 },
    link: { color: ACCENT, textDecoration: "none" },
    secao: { marginTop: 5.5 },
    titulo: { fontSize: 10.5, fontWeight: 700, color: ACCENT, textTransform: "uppercase", borderBottom: "1 solid #d3dcd9", paddingBottom: 1, marginBottom: 3 },
    item: { marginTop: 3.5 },
    itemTitulo: { fontSize: 9.3, flex: 1 },
    linha: { flexDirection: "row", justifyContent: "space-between", gap: 12 },
    topico: { flexDirection: "row", marginTop: 1 },
    marcador: { width: 10, color: ACCENT },
    topicoTexto: { flex: 1 },
    negrito: { fontWeight: 700 },
    italico: { fontStyle: "italic" },
    apoio: { fontSize: 7.5, color: MUTED, flexShrink: 0 },
});

export default function CurriculoPdf({ language }: { language: Language }) {
    const t = TEXTOS[language];
    const { cargo, contatos, secoes, papel, datasADireita } = CURRICULO[language];

    return (
        <Document title={`${t.titulo} - ${NOME}`} author={NOME} language={t.lang}>
            <Page size={papel} style={s.page}>
                <Text style={s.nome}>{NOME}</Text>
                <Text style={s.cargo}>{cargo}</Text>
                <View style={s.contatos}>
                    {contatos.map(({ nome, texto, href }) => (
                        <Text key={nome}>
                            <Text style={s.negrito}>{nome}: </Text>
                            {href ? <Link src={href} style={s.link}>{texto}</Link> : texto}
                        </Text>
                    ))}
                </View>

                {secoes.map(({ titulo, texto, lista, itens }) => (
                    <View key={titulo} style={s.secao}>
                        <Text style={s.titulo} minPresenceAhead={60}>{titulo}</Text>
                        {texto && <Text>{texto}</Text>}
                        {lista?.map(({ nome, valores }) => (
                            <Text key={nome}><Text style={s.negrito}>{nome}: </Text>{valores}</Text>
                        ))}
                        {itens?.map((item, i) => {
                            const periodo = item.periodo && <Text style={s.apoio}>{item.periodo}</Text>;
                            // No fim da última linha do item, para o currículo caber em uma página
                            const link = item.pagina && (
                                <Text style={[s.apoio, s.italico]}>
                                    {"  "}<Link src={`${new URL(linkDoProjeto(item.pagina), SITE.href)}${language === "pt" ? "" : `&lang=${language}`}`} style={s.link}>{t.projeto.replace(" ", "\u00a0")}</Link>
                                </Text>
                            );
                            return (
                                <View key={item.titulo} style={i > 0 ? s.item : {}} wrap={false}>
                                    <View style={s.linha}>
                                        <Text style={s.itemTitulo}>
                                            <Text style={s.negrito}>{item.titulo}</Text> — <Text style={s.italico}>{item.local}</Text>
                                        </Text>
                                        {datasADireita && periodo}
                                    </View>
                                    {item.detalhe && <Text>{item.detalhe}</Text>}
                                    {!datasADireita && periodo}
                                    {item.descricao && <Text style={{ marginTop: 1 }}>{item.descricao}{!item.stacks && link}</Text>}
                                    {item.topicos?.map((topico, i, topicos) => (
                                        <View key={topico} style={s.topico}>
                                            <Text style={s.marcador}>•</Text>
                                            <Text style={s.topicoTexto}>{topico}{!item.stacks && i === topicos.length - 1 && link}</Text>
                                        </View>
                                    ))}
                                    {item.stacks && (
                                        <Text style={[s.apoio, s.italico]}>
                                            {t.stacks}: {item.stacks}.{link}
                                        </Text>
                                    )}
                                </View>
                            );
                        })}
                    </View>
                ))}
            </Page>
        </Document>
    );
}
