import type { CSSProperties } from "react";
import { FaCheck, FaCogs, FaInbox, FaUserCheck } from "react-icons/fa";

const STEPS = [
    { label: "Solicitação", icon: FaInbox },
    { label: "Aprovação", icon: FaUserCheck },
    { label: "Automação", icon: FaCogs },
    { label: "Concluído", icon: FaCheck },
];

/** Um chamado percorrendo um fluxo, como no Flow Designer da ServiceNow. */
export default function AutomationFlow() {
    return (
        <div role="img" aria-label="Fluxo de um chamado: solicitação, aprovação, automação e concluído" className="flex">
            {STEPS.map(({ label, icon: Icon }, i) => (
                <div key={label} className="flow-step relative flex flex-1 flex-col items-center gap-2" style={{ "--i": i } as CSSProperties}>
                    {i < STEPS.length - 1 && (
                        <span className="flow-line absolute left-[calc(50%+1.5rem)] top-[1.4rem] h-0.5 w-[calc(100%-3rem)]" />
                    )}
                    <span className="flow-dot flex h-11 w-11 items-center justify-center rounded-full border-2 border-line bg-surface text-muted">
                        <Icon className="h-4 w-4" />
                    </span>
                    <span className="text-[0.7rem] font-medium text-muted sm:text-sm">{label}</span>
                </div>
            ))}
        </div>
    );
}
