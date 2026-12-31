import { pdf } from "@react-pdf/renderer";
import CurriculoPdf from "../core-components/curriculo-pdf";

export async function baixarCurriculo() {
    const url = URL.createObjectURL(await pdf(<CurriculoPdf />).toBlob());
    const link = document.createElement("a");
    link.href = url;
    link.download = "Curriculo-Kauan-Lima.pdf";
    link.click();
    // O navegador precisa de um tempo para começar a baixar
    setTimeout(() => URL.revokeObjectURL(url), 60_000);
}
