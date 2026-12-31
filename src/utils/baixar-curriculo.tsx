import { pdf } from "@react-pdf/renderer";
import CurriculoPdf from "../core-components/curriculo-pdf";
import { CURRICULO } from "../data/curriculo";
import type { Language } from "../hooks/use-language";

export async function baixarCurriculo(language: Language) {
    const url = URL.createObjectURL(await pdf(<CurriculoPdf language={language} />).toBlob());
    const link = document.createElement("a");
    link.href = url;
    link.download = CURRICULO[language].arquivo;
    link.click();
    // O navegador precisa de um tempo para começar a baixar
    setTimeout(() => URL.revokeObjectURL(url), 60_000);
}
