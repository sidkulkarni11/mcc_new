import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Briefcase, CloudRain, Copy, Flower2, Heart, Sprout, Wind } from "lucide-react";
import { PageHead, UrgentHelp, WhatsAppButton } from "../components/ui.jsx";

/* --------------------------------------------
   ASSESSMENT DEFINITIONS
--------------------------------------------- */
const ASSESSMENTS = [
    { id: "DEP", icon: CloudRain, title: "Depression Assessment", desc: "A gentle self-check for your emotional well-being." },
    { id: "ANX", icon: Wind, title: "Anxiety Assessment", desc: "Understand physical & emotional symptoms of anxiety." },
    { id: "CGC", icon: Briefcase, title: "Career Goal Clarity", desc: "Measure how aligned & motivated you feel about your career path." },
    { id: "REL", icon: Heart, title: "Relationship Health Check", desc: "Understand connection, trust & emotional balance." },
    { id: "SEX", icon: Flower2, title: "Sexual Well-Being Check", desc: "Explore comfort, consent, expression & satisfaction." },
    { id: "NEW", icon: Sprout, title: "Ready for a New Relationship?", desc: "Are you prepared emotionally for a new beginning?" },
];

const QUESTIONS = {
    DEP: [
        "Little interest or pleasure in doing things",
        "Feeling down, depressed or hopeless",
        "Changes in sleep (too much or too little)",
        "Feeling tired or low energy",
        "Appetite changes",
        "Feeling bad about yourself",
        "Trouble concentrating",
        "Feeling restless or very slowed down",
        "Thoughts of self-harm",
        "Feeling emotionally numb",
        "Loss of motivation for daily tasks",
        "Feeling disconnected from others",
        "Crying more than usual",
        "Feeling like a burden",
        "Difficulty making decisions",
        "Feeling hopeless about the future",
        "Lack of interest in hobbies",
        "Feeling overwhelmed easily",
        "Low self-worth or confidence",
        "Difficulty getting out of bed",
        "Withdrawing from social interactions",
        "Feeling empty inside",
        "Difficulty maintaining hygiene or routines",
        "Feeling mentally exhausted",
        "Feeling that nothing brings joy anymore"
    ],

    ANX: [
        "Feeling nervous or anxious",
        "Difficulty controlling worry",
        "Worrying about many things",
        "Trouble relaxing",
        "Irritability",
        "Feeling restless",
        "Fear that something bad will happen",
        "Increased heart rate during stress",
        "Difficulty breathing during anxiety",
        "Stomach discomfort when stressed",
        "Feeling overwhelmed easily",
        "Avoiding situations due to fear",
        "Difficulty sleeping due to racing thoughts",
        "Overthinking worst-case scenarios",
        "Need for reassurance from others",
        "Feeling tense in shoulders or body",
        "Difficulty staying present",
        "Fear of losing control",
        "Feeling shaky or dizzy",
        "Sudden episodes of panic",
        "Difficulty making decisions due to fear",
        "Feeling mentally overloaded",
        "Being overly alert or cautious",
        "Fear of embarrassment or judgment",
        "Feeling unsafe without reason"
    ],

    CGC: [
        "I have clarity about my long-term goals",
        "I understand my strengths & weaknesses",
        "I know which roles suit me best",
        "I feel confident about my decisions",
        "I know which skills I need to grow",
        "I can explain my career goals clearly",
        "I take steps toward my goals",
        "I feel motivated & aligned with purpose",
        "I know what kind of work energizes me",
        "I understand what drains my motivation",
        "I know my ideal work environment",
        "I am aware of my top values",
        "I feel confident in interviews",
        "I have explored career options properly",
        "I know the type of people I work best with",
        "I am building relevant skills",
        "I stay consistent with my goals",
        "I use my strengths intentionally",
        "I seek feedback to grow",
        "I feel aligned with my future direction",
        "I understand the career path needed",
        "I feel ready for career advancement",
        "I make decisions confidently",
        "I feel in control of my career journey",
        "I feel hopeful about career growth"
    ],

    REL: [
        "We communicate openly",
        "We respect boundaries",
        "I feel emotionally supported",
        "We handle conflicts maturely",
        "I feel valued",
        "We trust each other deeply",
        "I feel secure in this relationship",
        "We enjoy time together",
        "We share responsibilities fairly",
        "We listen to each other well",
        "We show affection regularly",
        "Arguments do not get out of control",
        "We apologize and repair quickly",
        "We understand each other's needs",
        "We maintain healthy independence",
        "We express appreciation often",
        "We make decisions together",
        "We support each other's goals",
        "We forgive mistakes with maturity",
        "We resolve misunderstandings quickly",
        "We manage jealousy healthily",
        "We maintain emotional intimacy",
        "We feel like a team",
        "We grow together consistently",
        "We check in emotionally often"
    ],

    SEX: [
        "I feel comfortable expressing intimacy needs",
        "I feel safe during intimate moments",
        "Intimacy feels consensual and healthy",
        "I feel satisfied with sexual well-being",
        "I can express concerns openly",
        "I feel emotionally connected during intimacy",
        "I feel respected during intimacy",
        "I do not feel pressured sexually",
        "My boundaries are heard and honored",
        "I understand my body well",
        "I feel confident sexually",
        "I feel safe initiating intimacy",
        "My partner and I communicate desires well",
        "I feel relaxed, not anxious, during intimacy",
        "I feel understood sexually",
        "Intimacy feels natural, not forced",
        "I feel physically comfortable",
        "I trust my partner deeply",
        "Intimacy feels emotionally supportive",
        "I can say no without guilt",
        "I feel satisfied after intimacy",
        "I feel free from shame or discomfort",
        "Intimacy helps me feel closer",
        "I feel secure during intimacy",
        "I enjoy exploring intimacy healthily"
    ],

    NEW: [
        "I have healed from past wounds",
        "I understand my emotional needs",
        "I feel secure being alone",
        "I am not seeking someone to fill a void",
        "I can set healthy boundaries",
        "I feel optimistic about intimacy again",
        "I can be emotionally vulnerable",
        "I am not comparing new people to my past",
        "I feel emotionally stable",
        "I do not feel desperate for connection",
        "I feel excited about a new relationship, not anxious",
        "I can manage expectations realistically",
        "I feel ready to trust again",
        "I have clarity on what I want in a partner",
        "I feel confident communicating needs",
        "I can walk away from unhealthy dynamics",
        "I am not repeating past patterns",
        "I feel open, not closed off",
        "I feel hopeful about love",
        "I understand relationship red flags",
        "I respect my own boundaries",
        "I have grown since my last relationship",
        "I make decisions calmly, not emotionally",
        "I can handle emotional vulnerability",
        "I feel genuinely ready for new connection"
    ]
};


const OPTIONS = ["Not at all", "Sometimes", "Often", "Very Often"];

/* Any answer above "Not at all" to this question shows urgent-help numbers. */
const SELF_HARM = { test: "DEP", question: QUESTIONS.DEP.indexOf("Thoughts of self-harm") };

/* --------------------------------------------
   CODE GENERATION (read by AdminDecoder.jsx)
   This is an encoding, not encryption: anyone
   with the code can work out the score.
--------------------------------------------- */
const encode = (text) => btoa(text).replace(/=/g, "").slice(0, 5);
const generateCode = (testId, score) =>
    `${encode(testId)}-${encode(String(score))}-${Math.random().toString(36).substring(2, 5).toUpperCase()}`;

/* --------------------------------------------
   MAIN COMPONENT
--------------------------------------------- */
export default function Assessment() {
    const [test, setTest] = useState(null);
    const [answers, setAnswers] = useState([]);
    const [step, setStep] = useState(0);
    const [code, setCode] = useState("");

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [test, code]);

    const reset = () => {
        setTest(null);
        setAnswers([]);
        setStep(0);
        setCode("");
    };

    const atRisk = test?.id === SELF_HARM.test && answers[SELF_HARM.question] > 0;

    if (!test) return <Picker onPick={setTest} />;
    if (code) return <Result code={code} atRisk={atRisk} title={test.title} onReset={reset} />;

    const questions = QUESTIONS[test.id];
    const last = step === questions.length - 1;
    const pause = atRisk && step === SELF_HARM.question;

    const next = (all) => {
        if (last) setCode(generateCode(test.id, all.reduce((a, b) => a + b, 0)));
        else setStep(step + 1);
    };

    const choose = (value) => {
        const all = [...answers];
        all[step] = value;
        setAnswers(all);
        const needsHelp = test.id === SELF_HARM.test && step === SELF_HARM.question && value > 0;
        if (!needsHelp) next(all);
    };

    return (
        <section className="bg-blush min-h-[calc(100dvh-72px)]">
            <div className="wrap !max-w-[760px] py-6 sm:py-12">
                <div className="flex items-center justify-between gap-4">
                    <button type="button" onClick={() => (step === 0 ? reset() : setStep(step - 1))} className="inline-flex items-center gap-2 min-h-[48px] font-semibold hover:underline underline-offset-4">
                        <ArrowLeft size={20} aria-hidden="true" /> {step === 0 ? "All assessments" : "Back"}
                    </button>
                    <p className="font-medium tabular-nums">{step + 1} of {questions.length}</p>
                </div>
                <div className="h-2.5 rounded-full bg-white overflow-hidden mt-2" role="progressbar" aria-label="Progress" aria-valuemin={0} aria-valuemax={questions.length} aria-valuenow={step}>
                    <div className="h-full bg-teal rounded-full transition-[width] duration-300" style={{ width: `${(step / questions.length) * 100}%` }} />
                </div>

                <Question
                    key={step}
                    heading={test.title}
                    text={questions[step]}
                    value={answers[step]}
                    onChoose={choose}
                />

                {pause && (
                    <UrgentHelp className="mt-6" title="You don’t have to carry this alone" footer={
                        <button type="button" onClick={() => next(answers)} className="btn btn-soft w-full mt-4">Continue the assessment</button>
                    }>
                        <p className="mt-2">
                            Thank you for answering honestly. If you’re thinking about hurting yourself,
                            please talk to someone now. These numbers work at any hour.
                        </p>
                    </UrgentHelp>
                )}
            </div>
        </section>
    );
}

function Picker({ onPick }) {
    return (
        <>
            <PageHead title="Self-tests for depression, anxiety and relationships">
                Private, psychology-informed self-assessments to understand how you’re really doing.
                Each has 25 questions.
            </PageHead>
            <section className="wrap band">
                <h2>Choose a self-test</h2>
                <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {ASSESSMENTS.map((a) => (
                        <button key={a.id} type="button" onClick={() => onPick(a)} className="text-left rounded-[24px] bg-teal-mist p-6 sm:p-7 flex sm:block gap-5 transition-colors hover:bg-[#cfe3e7]">
                            <a.icon size={34} strokeWidth={1.7} className="text-teal shrink-0" aria-hidden="true" />
                            <span className="block sm:mt-5">
                                <span className="block font-display font-bold text-[1.4rem] leading-tight">{a.title}</span>
                                <span className="block text-muted mt-1.5">{a.desc}</span>
                            </span>
                        </button>
                    ))}
                </div>
                <p className="mt-8 text-muted max-w-[65ch]">
                    These are self-checks, not a diagnosis. Your answers stay on your device. At the end
                    you get a code, and nothing is shared unless you send it to us.
                </p>
            </section>
        </>
    );
}

function Question({ heading, text, value, onChoose }) {
    const ref = useRef(null);
    useEffect(() => {
        ref.current?.focus({ preventScroll: true });
    }, []);

    return (
        <div className="q-in">
            <p className="mt-8 sm:mt-12">{heading}</p>
            <h1 ref={ref} tabIndex={-1} className="mt-2 !text-[clamp(1.7rem,1.3rem+1.8vw,2.5rem)] outline-none sm:min-h-[2.2em]">{text}</h1>
            <div className="mt-6 grid sm:grid-cols-2 gap-3">
                {OPTIONS.map((opt, i) => (
                    <button
                        key={opt}
                        type="button"
                        aria-pressed={value === i}
                        onClick={() => onChoose(i)}
                        className={`min-h-[62px] rounded-2xl px-5 text-left font-semibold text-lg transition-colors ${value === i ? "bg-teal text-white" : "bg-white hover:bg-teal-mist"}`}
                    >
                        {opt}
                    </button>
                ))}
            </div>
        </div>
    );
}

function Result({ code, atRisk, title, onReset }) {
    const [copied, setCopied] = useState(false);
    const copy = async () => {
        try {
            await navigator.clipboard.writeText(code);
            setCopied(true);
        } catch {
            setCopied(false);
        }
    };

    return (
        <section className="bg-blush min-h-[calc(100dvh-72px)]">
            <div className="wrap !max-w-[760px] py-10 sm:py-16">
                {atRisk && (
                    <UrgentHelp className="mb-10" title="Please talk to someone today">
                        <p className="mt-2">
                            You told us you’ve had thoughts of self-harm. You don’t need to wait for an
                            appointment to get support.
                        </p>
                    </UrgentHelp>
                )}
                <p>{title}</p>
                <h1 className="mt-2">Your code is ready</h1>
                <p className="lead mt-4 !text-ink/80">
                    Send it to us on WhatsApp and we’ll go through what it means with you.
                </p>
                <div className="mt-7 bg-white rounded-[24px] p-5 sm:p-7 flex flex-wrap items-center justify-between gap-4">
                    <p className="font-display font-bold text-[clamp(1.6rem,1rem+3vw,2.6rem)] tracking-wide">{code}</p>
                    <button type="button" onClick={copy} className="btn btn-soft">
                        <Copy size={19} aria-hidden="true" /> <span aria-live="polite">{copied ? "Copied" : "Copy code"}</span>
                    </button>
                </div>
                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                    <WhatsAppButton message={`My assessment code is: ${code}`}>Send code on WhatsApp</WhatsAppButton>
                    <button type="button" onClick={onReset} className="btn btn-soft">Take another assessment</button>
                </div>
            </div>
        </section>
    );
}
