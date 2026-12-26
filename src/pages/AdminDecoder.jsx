import { useState } from "react";

/* --------------------------------------------
   Test Labels + Total Score per Assessment
--------------------------------------------- */
const TEST_META = {
    DEP: { label: "Depression Assessment", total: 75 },
    ANX: { label: "Anxiety Assessment", total: 75 },
    CGC: { label: "Career Goal Clarity", total: 75 },
    REL: { label: "Relationship Health Check", total: 75 },
    SEX: { label: "Sexual Well-Being Check", total: 75 },
    NEW: { label: "New Relationship Readiness", total: 75 },
};

/* --------------------------------------------
   Decode Helper (works with 5-char base64 slices)
--------------------------------------------- */
const decodeBlock = (segment) => {
    try {
        if (typeof window === "undefined") return null;

        // your generator uses 5 chars only, so decode needs padding
        let padded = segment;
        while (padded.length % 4 !== 0) padded += "=";

        return window.atob(padded);
    } catch {
        return null;
    }
};

/* --------------------------------------------
   Severity Logic (Universal)
--------------------------------------------- */
/* On these tests a high score is the good result. */
const HIGH_IS_GOOD = ["CGC", "REL", "SEX", "NEW"];

const getSeverity = (score, total) => {
    const pct = (score / total) * 100;

    if (pct <= 30) return { label: "Low", color: "green" };
    if (pct <= 65) return { label: "Moderate", color: "yellow" };
    return { label: "High", color: "red" };
};

const levelName = (testId) =>
    HIGH_IS_GOOD.includes(testId) ? "Well-being Level" : "Severity Level";

/* --------------------------------------------
   Feedback Generator (Professional + Polished)
--------------------------------------------- */
const generateFeedback = (testId, score) => {
    const meta = TEST_META[testId];
    if (!meta) return null;

    const severity = getSeverity(score, meta.total);
    const s = severity.label;

    let text = "";

    switch (testId) {
        case "DEP":
            text =
                s === "Low"
                    ? "Your responses indicate minimal depressive symptoms."
                    : s === "Moderate"
                        ? "Your responses indicate mild to moderate depressive indicators. Reflection and guidance may support you."
                        : "Your responses suggest significant depressive symptoms. Professional counselling is recommended.";
            break;

        case "ANX":
            text =
                s === "Low"
                    ? "You exhibit low anxiety symptoms and good emotional balance."
                    : s === "Moderate"
                        ? "Moderate anxiety symptoms detected. Stress-management strategies may support you."
                        : "High anxiety symptoms detected. Therapeutic support may be helpful.";
            break;

        case "CGC":
            text =
                s === "Low"
                    ? "Your career clarity appears low — exploring strengths & values can help."
                    : s === "Moderate"
                        ? "You have partial clarity. Structured goal-setting may be helpful."
                        : "You show strong clarity and direction in your career path.";
            break;

        case "REL":
            text =
                s === "Low"
                    ? "Your responses indicate emotional gaps or concerns in the relationship."
                    : s === "Moderate"
                        ? "Your relationship has both strengths and areas to reflect on."
                        : "Your relationship appears emotionally healthy and balanced.";
            break;

        case "SEX":
            text =
                s === "Low"
                    ? "There may be concerns around intimacy, communication, or comfort."
                    : s === "Moderate"
                        ? "Your sexual well-being is moderately stable with areas to strengthen."
                        : "You show healthy emotional & physical intimacy patterns.";
            break;

        case "NEW":
            text =
                s === "Low"
                    ? "You may not yet be emotionally ready for a new relationship."
                    : s === "Moderate"
                        ? "Partially ready — some emotional areas may need attention."
                        : "You appear emotionally ready for a new relationship.";
            break;

        default:
            text = "Unable to interpret this code.";
    }

    return { ...meta, severity, text };
};

/* --------------------------------------------
   Main Component
--------------------------------------------- */
export default function AdminDecoder() {
    const [input, setInput] = useState("");
    const [notes, setNotes] = useState("");
    const [result, setResult] = useState(null);
    const [copyText, setCopyText] = useState("");

    const decodeNow = () => {
        try {
            const raw = input.trim();
            if (!raw) throw new Error();

            const parts = raw.split("-");
            if (parts.length < 2) throw new Error();

            const testId = decodeBlock(parts[0]);
            const scoreRaw = decodeBlock(parts[1]);

            if (!testId || !scoreRaw) throw new Error();

            const score = Number(scoreRaw);
            if (isNaN(score)) throw new Error();

            const feedback = generateFeedback(testId, score);
            if (!feedback) throw new Error();

            // Safety check
            if (score < 0 || score > feedback.total) throw new Error();

            const pct = Math.round((score / feedback.total) * 100);

            const formatted = `
${feedback.label}
Score: ${score}/${feedback.total} (${pct}%)
${levelName(testId)}: ${feedback.severity.label}

Summary:
${feedback.text}

${notes ? "Additional Notes:\n" + notes : ""}
      `.trim();

            setResult({
                testId,
                score,
                total: feedback.total,
                pct,
                ...feedback,
                formatted,
            });

            setCopyText(formatted);
        } catch {
            setResult({
                error: true,
                formatted: "❌ Invalid code. Please recheck and try again.",
            });
            setCopyText("Invalid code.");
        }
    };

    return (
        <section className="bg-teal-mist min-h-[80vh]">
            <div className="wrap !max-w-[760px] py-12 sm:py-16">
                <h1 className="!text-[2.4rem]">Assessment decoder</h1>
                <p className="lead mt-3">Decode a client’s assessment code.</p>

                <label className="label mt-8" htmlFor="code">Assessment code</label>
                <input id="code" value={input} onChange={(e) => setInput(e.target.value)} placeholder="REVQ-MTI-ABC" autoComplete="off" className="field" />

                <label className="label mt-5" htmlFor="notes">Notes to include in the response (optional)</label>
                <textarea id="notes" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} className="field" />

                <button type="button" onClick={decodeNow} className="btn btn-main w-full mt-5">Decode</button>

                {result && (
                    <div className="mt-8 bg-white p-6 sm:p-8 rounded-[24px]" aria-live="polite">
                        {result.error ? (
                            <p className="font-semibold text-[#a3261b]">{result.formatted}</p>
                        ) : (
                            <>
                                <h2>{result.label}</h2>
                                <p className="mt-3 text-lg">Score: {result.score}/{result.total} ({result.pct}%)</p>
                                <p className={`mt-3 inline-block px-4 py-1.5 rounded-full font-semibold ${TONES[toneOf(result)]}`}>
                                    {levelName(result.testId)}: {result.severity.label}
                                </p>
                                <p className="mt-6 whitespace-pre-line">{result.formatted}</p>
                                <button type="button" onClick={() => navigator.clipboard.writeText(copyText)} className="btn btn-soft w-full mt-6">
                                    Copy full response
                                </button>
                            </>
                        )}
                    </div>
                )}
            </div>
        </section>
    );
}

const TONES = {
    good: "bg-[#1f6f4a] text-white",
    middle: "bg-marigold text-ink",
    concern: "bg-[#a3261b] text-white",
};

function toneOf({ testId, severity }) {
    if (severity.label === "Moderate") return "middle";
    return (severity.label === "High") === HIGH_IS_GOOD.includes(testId) ? "good" : "concern";
}
