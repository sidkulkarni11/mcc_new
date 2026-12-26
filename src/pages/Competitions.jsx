import { Brain, Camera, Drama, Mic, Palette, PenLine } from "lucide-react";
import { ClosingBand, PageHead, Topics } from "../components/ui.jsx";

const EVENTS = [
    { icon: Palette, title: "Art for Healing Challenge", desc: "Express emotions through colours, shapes and imagery that speak your inner truth." },
    { icon: PenLine, title: "Reflective Writing Contest", desc: "Write your story, your journey, your breakthrough. A safe space for emotional expression." },
    { icon: Mic, title: "Poetry & Spoken Word Showcase", desc: "Share poems that carry emotion, resilience and hope. Your voice matters." },
    { icon: Camera, title: "Mindful Photography Challenge", desc: "Capture calmness, gratitude or emotional depth in moments around you." },
    { icon: Drama, title: "Roleplay & Expression Event", desc: "Explore identity, empathy, and emotional storytelling through guided drama." },
    { icon: Brain, title: "Awareness Quiz Challenge", desc: "Engage in mental-health quizzes promoting awareness, clarity and reflection." },
];

export default function Competitions() {
    return (
        <>
            <PageHead title="Mental health events and competitions">
                Our Growth & Expression Events are a creative space where people express, explore and grow through poetry,
                art, writing, reflection challenges and mindful competitions.
            </PageHead>
            <section className="wrap band"><Topics items={EVENTS} /></section>
            <ClosingBand title="Want to participate?" message="I want to participate in Growth & Expression Events at Mindopiia" action="Join via WhatsApp">
                Join our upcoming emotional-wellness competitions and creative expression events.
            </ClosingBand>
        </>
    );
}
