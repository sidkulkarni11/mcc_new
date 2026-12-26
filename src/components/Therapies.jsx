import { Brain, HeartHandshake, Leaf, MessagesSquare, Sprout, UserRound } from "lucide-react";
import { TextLink, Topics } from "./ui.jsx";

const THERAPIES = [
    { icon: UserRound, title: "Individual counselling", desc: "Therapy for anxiety, stress, emotional regulation, healing, overthinking and personal growth." },
    { icon: MessagesSquare, title: "Marriage and couples counselling", desc: "For married couples, partners and families: improve communication, trust and emotional connection." },
    { icon: HeartHandshake, title: "Trauma-focused therapy", desc: "Healing from past emotional wounds, childhood trauma and inner child pain." },
    { icon: Leaf, title: "Self-esteem and identity", desc: "Work around confidence, boundaries, self-worth and rediscovering identity." },
    { icon: Brain, title: "Cognitive-behavioural therapy (CBT)", desc: "Helps reshape thoughts, emotional patterns and behavioural responses." },
    { icon: Sprout, title: "Teen and student counselling", desc: "For teens and young adults facing academic stress, confusion or emotional overwhelm." },
];

export default function Therapies() {
    return (
        <section id="therapies" className="wrap pb-[clamp(56px,8vw,104px)]">
            <h2>Counselling and therapy for what you’re going through</h2>
            <p className="lead mt-3 mb-9">
                From anxiety and stress to relationships and self-esteem, with evidence-based approaches and a psychologist who listens.
            </p>
            <Topics items={THERAPIES} />
            <TextLink to="/approaches">See all therapy approaches</TextLink>
        </section>
    );
}
