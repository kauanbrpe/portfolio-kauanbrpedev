import { useEffect, useRef } from "react";
import { useReducedMotion } from "../hooks/use-reduced-motion";

const CELL = 20;
const FRAME_MS = 70;

interface Drop {
    row: number;
    speed: number;
    length: number;
    bits: string[];
}

const randomBit = () => (Math.random() < 0.5 ? "0" : "1");

function createDrop(rows: number, anywhere: boolean): Drop {
    const length = 8 + Math.floor(Math.random() * 18);
    return {
        row: anywhere ? Math.random() * (rows + length) : -Math.random() * rows * 0.25,
        speed: 0.25 + Math.random() * 0.55,
        length,
        bits: Array.from({ length }, randomBit),
    };
}

/** Números binários caindo. Decorativo: preenche o elemento pai e não recebe cliques. */
export default function BinaryRain({ className = "" }: { className?: string }) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const reduced = useReducedMotion();

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext("2d");
        if (!canvas || !ctx) return;

        let drops: Drop[] = [];
        let rows = 0;
        let width = 0;
        let height = 0;
        let frame = 0;
        let last = 0;
        let visible = true;

        function draw() {
            if (!ctx || !canvas) return;
            ctx.clearRect(0, 0, width, height);
            ctx.font = "600 15px ui-monospace, Menlo, Consolas, monospace";
            ctx.textAlign = "center";
            ctx.fillStyle = getComputedStyle(canvas).color;

            drops.forEach((drop, column) => {
                const head = Math.floor(drop.row);
                drop.bits.forEach((bit, i) => {
                    const y = (head - i) * CELL;
                    if (y < 0 || y > height + CELL) return;
                    ctx.globalAlpha = i === 0 ? 1 : 0.7 * (1 - i / drop.length);
                    ctx.fillText(bit, column * CELL + CELL / 2, y);
                });
            });
        }

        function step() {
            drops.forEach((drop, column) => {
                const before = Math.floor(drop.row);
                drop.row += drop.speed;
                if (Math.floor(drop.row) !== before) {
                    drop.bits.unshift(randomBit());
                    drop.bits.pop();
                }
                if (drop.row - drop.length > rows) drops[column] = createDrop(rows, false);
            });
        }

        function loop(now: number) {
            frame = requestAnimationFrame(loop);
            if (now - last < FRAME_MS) return;
            last = now;
            step();
            draw();
        }

        function updateRunning() {
            cancelAnimationFrame(frame);
            if (visible && !reduced) frame = requestAnimationFrame(loop);
        }

        const resize = new ResizeObserver(([entry]) => {
            width = entry.contentRect.width;
            height = entry.contentRect.height;
            const ratio = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = width * ratio;
            canvas.height = height * ratio;
            ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

            rows = Math.ceil(height / CELL);
            const columns = Math.ceil(width / CELL);
            drops = Array.from({ length: columns }, (_, i) => drops[i] ?? createDrop(rows, true));
            draw();
        });

        // Fora da tela a animação para, para não gastar bateria.
        const visibility = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            updateRunning();
        });

        // Parado (menos movimento), o quadro precisa ser refeito quando o tema muda.
        const theme = new MutationObserver(draw);

        resize.observe(canvas);
        visibility.observe(canvas);
        theme.observe(document.documentElement, { attributeFilter: ["data-theme"] });

        return () => {
            cancelAnimationFrame(frame);
            resize.disconnect();
            visibility.disconnect();
            theme.disconnect();
        };
    }, [reduced]);

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 h-full w-full text-(--rain) ${className}`}
        />
    );
}
