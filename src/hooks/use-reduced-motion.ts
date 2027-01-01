import { useSyncExternalStore } from "react";

const query = window.matchMedia("(prefers-reduced-motion: reduce)");

function subscribe(onChange: () => void) {
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
}

/** true quando a pessoa pediu menos animações no sistema operacional. */
export function useReducedMotion() {
    return useSyncExternalStore(subscribe, () => query.matches);
}
