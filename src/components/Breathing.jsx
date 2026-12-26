import { useEffect, useState } from "react";

const PHASES = ["Breathe in", "Hold", "Breathe out", "Hold"];
const ROUNDS = 4;

/* Guided box breathing: 4 seconds in, hold, out, hold. Four rounds. */
export default function Breathing() {
    const [second, setSecond] = useState(null); // null = not running
    const total = PHASES.length * 4 * ROUNDS;
    const running = second !== null && second < total;
    const done = second !== null && second >= total;

    useEffect(() => {
        if (!running) return;
        const timer = setTimeout(() => setSecond((s) => s + 1), 1000);
        return () => clearTimeout(timer);
    }, [running, second]);

    const phase = running ? Math.floor(second / 4) % 4 : 0;
    const count = running ? (second % 4) + 1 : null;
    const round = running ? Math.floor(second / 16) + 1 : null;
    const big = running && (phase === 0 || phase === 1);

    return (
        <div className="flex flex-col items-center gap-6">
            <div className="relative w-[270px] h-[270px] sm:w-[320px] sm:h-[320px] grid place-items-center">
                <div className="absolute inset-0 rounded-full border-2 border-white/35" />
                <div
                    className="absolute inset-0 rounded-full bg-marigold"
                    style={{ transform: `scale(${big ? 1 : 0.62})`, transition: "transform 4s linear" }}
                />
                <div className="relative text-center text-ink font-display leading-tight">
                    <p className="font-bold text-2xl" aria-live="polite">
                        {running ? PHASES[phase] : done ? "Well done" : "Ready?"}
                    </p>
                    {running && <p className="font-bold text-5xl mt-1 tabular-nums" aria-hidden="true">{count}</p>}
                </div>
            </div>
            <div className="flex items-center gap-4 min-h-[52px]">
                <button type="button" className={`btn ${running ? "btn-ghost" : "btn-gold"}`} onClick={() => setSecond(running ? null : 0)}>
                    {running ? "Stop" : done ? "Go again" : "Start breathing"}
                </button>
                {running && <p className="text-white">Round {round} of {ROUNDS}</p>}
            </div>
        </div>
    );
}
