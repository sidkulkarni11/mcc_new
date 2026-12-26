import { BookOpen, Compass, Fingerprint, Milestone, Repeat, Target } from "lucide-react";
import { ClosingBand, PageHead, Topics, WhatsAppButton } from "../components/ui.jsx";

const BOOK = "Hello, I would like to book a Career Counselling session.";

const HELPS = [
    { icon: Compass, title: "Career Confusion", desc: "Choosing between multiple streams, degrees and future options." },
    { icon: BookOpen, title: "Stream Selection", desc: "Deciding the right subjects after 10th or 12th based on aptitude." },
    { icon: Repeat, title: "Career Switch", desc: "For professionals planning a fresh direction or industry shift." },
    { icon: Fingerprint, title: "Skill Mapping", desc: "Identify strengths, personality patterns and hidden potential." },
    { icon: Target, title: "Goal Setting", desc: "Achievable short-term and long-term goals for focused growth." },
    { icon: Milestone, title: "Career Roadmap", desc: "Step-by-step guidance for education, skills, internships and job success." },
];

const WHO = [
    { title: "Students (8th–12th)", desc: "Stream selection, confusion management, exam clarity & future planning." },
    { title: "College Students", desc: "Specialization clarity, portfolio building & professional identity." },
    { title: "Working Professionals", desc: "Upskilling, career transitions, burnout recovery & growth strategy." },
];

export default function CareerCounselling() {
    return (
        <>
            <PageHead title="Career counselling in Mumbai" actions={<WhatsAppButton message={BOOK}>Book a career session</WhatsAppButton>}>
                Choose your stream, course or next job with clarity and confidence, through personalised,
                psychology-backed guidance for students and professionals.
            </PageHead>
            <section className="wrap band">
                <h2 className="mb-9">What career counselling helps with</h2>
                <Topics items={HELPS} />
            </section>
            <section className="bg-marigold">
                <div className="wrap band">
                    <h2>Who career counselling is for</h2>
                    <div className="mt-8 grid md:grid-cols-3 gap-8 lg:gap-12">
                        {WHO.map((w) => (
                            <div key={w.title}>
                                <h3>{w.title}</h3>
                                <p className="mt-2">{w.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            <ClosingBand title="Ready to begin your career journey?" message={BOOK} action="Book a career session">
                Unlock clarity, build confidence and choose a meaningful direction with personalised,
                1-on-1 career guidance.
            </ClosingBand>
        </>
    );
}
