import { useState } from "react";
import { WhatsAppButton, TextLink } from "./ui.jsx";

const PROGRAMS = [
    { who: "Myself", title: "Adult Emotional Therapy", text: "Counselling for stress, burnout, work pressure and life transitions, with support for emotional regulation and personal growth.", to: "/services#adult", more: "Adult counselling" },
    { who: "My relationship", title: "Marriage & Relationship Counselling", text: "Marriage, couples and family counselling to heal communication, trust and emotional connection.", to: "/approaches", more: "Therapy approaches" },
    { who: "My teenager", title: "Teen Emotional Wellness", text: "Teen counselling for confidence, emotions and self-expression, and for academic stress, confusion or overwhelm.", to: "/services#education", more: "Educational counselling" },
    { who: "My child", title: "Child Behaviour Support", text: "Child counselling with gentle guidance for behaviour issues, speech delay, social interaction and study challenges.", to: "/services#child", more: "Child counselling" },
    { who: "My career or studies", title: "Career Clarity Program", text: "Career counselling and aptitude testing for students seeking direction, and for professionals planning a change.", to: "/career-counselling", more: "Career counselling" },
];

export default function StartHere() {
    const [active, setActive] = useState(0);
    const p = PROGRAMS[active];

    return (
        <section className="wrap band">
            <h2>Who do you want counselling for?</h2>
            <p className="lead mt-3">Pick one and we’ll point you to the right support.</p>

            <div className="mt-8 grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14 items-stretch">
                <div className="flex flex-wrap lg:flex-col gap-2.5" role="group" aria-label="Who do you want counselling for?">
                    {PROGRAMS.map((item, i) => (
                        <button
                            key={item.who}
                            type="button"
                            aria-pressed={i === active}
                            onClick={() => setActive(i)}
                            className="chip lg:!text-xl lg:!py-3.5 lg:!px-6 lg:text-left"
                        >
                            {item.who}
                        </button>
                    ))}
                </div>
                <div className="bg-teal-mist rounded-[28px] p-6 sm:p-10 flex flex-col justify-center lg:min-h-[340px]" aria-live="polite">
                    <h3 className="!text-[clamp(1.6rem,1.3rem+1.4vw,2.3rem)]">{p.title}</h3>
                    <p className="lead mt-3">{p.text}</p>
                    <div className="mt-7 flex flex-col sm:flex-row sm:items-center gap-x-6 gap-y-2">
                        <WhatsAppButton message={`Hello, I would like to know more about ${p.title} at Mindopiia.`}>
                            Ask about this
                        </WhatsAppButton>
                        <TextLink to={p.to}>{p.more}</TextLink>
                    </div>
                </div>
            </div>
        </section>
    );
}
