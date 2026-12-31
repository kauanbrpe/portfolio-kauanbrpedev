import type { CSSProperties } from "react";
import { FaCheck, FaCogs, FaInbox, FaUserCheck } from "react-icons/fa";
import { useLanguage } from "../hooks/use-language";

const ICONS = [FaInbox, FaUserCheck, FaCogs, FaCheck];

const TEXTOS = {
    pt: {
        descricao: "Fluxo de um chamado: solicitação, aprovação, automação e concluído",
        etapas: ["Solicitação", "Aprovação", "Automação", "Concluído"],
    },
    en: {
        descricao: "Ticket workflow: request, approval, automation and completed",
        etapas: ["Request", "Approval", "Automation", "Completed"],
    },
    es: {
        descricao: "Flujo de un ticket: solicitud, aprobación, automatización y completado",
        etapas: [
            "Solicitud",
            "Aprobación",
            "Automatización",
            "Completado",
        ],
    },
};

/** Um chamado percorrendo um fluxo, como no Flow Designer da ServiceNow. */
export default function AutomationFlow() {
    const t = TEXTOS[useLanguage().language];

    return (
        <div role="img" aria-label={t.descricao} className="flex">
            {ICONS.map((Icon, i) => (
                <div key={i} className="flow-step relative flex flex-1 flex-col items-center gap-2" style={{ "--i": i } as CSSProperties}>
                    {i < ICONS.length - 1 && (
                        <span className="flow-line absolute left-[calc(50%+1.5rem)] top-[1.4rem] h-0.5 w-[calc(100%-3rem)]" />
                    )}
                    <span className="flow-dot flex h-11 w-11 items-center justify-center rounded-full border-2 border-line bg-surface text-muted">
                        <Icon className="h-4 w-4" />
                    </span>
                    <span className="text-[0.7rem] font-medium text-muted sm:text-sm">{t.etapas[i]}</span>
                </div>
            ))}
        </div>
    );
}
