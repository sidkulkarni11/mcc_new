import { Baby, Bird, Brain, CloudRain, Flame, HeartHandshake, Sprout, Users, Wind } from "lucide-react";
import { ClosingBand, PageHead, Topics } from "../components/ui.jsx";

const APPROACHES = [
    { icon: Baby, title: "Child & Adolescent Therapy", desc: "Emotional & behavioural support to help children and teens develop confidence, emotional regulation & academic well-being." },
    { icon: Users, title: "Marriage & Couples Counselling", desc: "A safe space for married couples and partners to rebuild trust, communicate better, resolve conflicts & deepen emotional connection." },
    { icon: HeartHandshake, title: "Trauma-Informed Counselling", desc: "Gentle, paced, trauma-sensitive therapy for emotional wounds, childhood experiences & difficult memories." },
    { icon: Wind, title: "Anxiety Management", desc: "Practical strategies to manage worry, panic, overthinking & constant fear, and regain calm, clarity & control." },
    { icon: CloudRain, title: "Depression Support", desc: "Compassionate emotional support to navigate sadness, emptiness & hopelessness while rebuilding motivation & meaning." },
    { icon: Flame, title: "Stress & Burnout Therapy", desc: "Learn tools for emotional exhaustion, overload & work stress, and restore balance & psychological wellness." },
    { icon: Sprout, title: "Self-Esteem & Confidence Building", desc: "Heal self-doubt, build self-worth & recognise your strengths with guided psychological support." },
    { icon: Brain, title: "Overthinking & Emotional Regulation", desc: "Break intrusive thought loops & learn techniques for emotional stability and clearer decision-making." },
    { icon: Bird, title: "Grief & Loss Counselling", desc: "Support through the pain of loss: process, heal & rebuild gently at your own pace." },
];

export default function ApproachesPage() {
    return (
        <>
            <PageHead title="Therapy for anxiety, stress, relationships and more">
                Evidence-based, compassionate and personalised therapy methods designed to support
                emotional healing, mental clarity and long-term emotional well-being.
            </PageHead>
            <section className="wrap band"><Topics items={APPROACHES} /></section>
            <ClosingBand
                title="Need guidance choosing the right therapy?"
                message="Hello, I want to book an appointment regarding therapy/counselling. Please guide me."
                action="Book a session"
            >
                Every journey is unique. Speak with us to discover which approach best supports your
                emotional and mental well-being.
            </ClosingBand>
        </>
    );
}
