import { Award, Briefcase, GraduationCap, HeartHandshake, TrendingUp, Users } from "lucide-react";
import { ClosingBand, PageHead, Topics, WhatsAppButton } from "../components/ui.jsx";

const MSG = "Hello, I want to enquire about becoming a Career Counsellor at Mindopiia.";

const WHY = [
    { icon: TrendingUp, title: "High growth field", desc: "Schools, colleges & corporates actively seek trained counselling professionals." },
    { icon: HeartHandshake, title: "Deeply rewarding", desc: "Guide people into careers aligned with their strengths & emotional well-being." },
    { icon: Briefcase, title: "Independent practice", desc: "Earn through private sessions, workshops, school tie-ups & corporate programs." },
];

const LEARN = [
    "Career assessment tools & interpretation",
    "Stream selection & career path mapping",
    "Understanding personality, strengths & aptitude",
    "Career counselling conversation frameworks",
    "Parent–student counselling techniques",
    "Modern careers, specializations & industry insights",
    "Building roadmaps & actionable plans",
    "How to start your counselling practice",
];

const TRAIN = [
    { icon: Award, title: "Certification", desc: "Get professionally evaluated & certified after training." },
    { icon: GraduationCap, title: "Psychology and practicality", desc: "Emotional understanding and career frameworks, for holistic learning." },
    { icon: Users, title: "Live practice sessions", desc: "Mock sessions, worksheets, roleplays & supervised counselling practice." },
];

export default function BecomeCounsellor() {
    return (
        <>
            <PageHead title="Career counsellor training and certification" actions={<WhatsAppButton message={MSG}>Enquire for training</WhatsAppButton>}>
                Become a career counsellor and build a meaningful career guiding students, graduates and professionals toward clarity
                and success. The program includes certification, live practice, real assessments and
                mentorship.
            </PageHead>
            <section className="wrap band">
                <h2 className="mb-9">Why become a career counsellor?</h2>
                <Topics items={WHY} />
            </section>
            <section className="bg-marigold">
                <div className="wrap band">
                    <h2>What you will learn</h2>
                    <ul className="mt-7 grid md:grid-cols-2 gap-x-14">
                        {LEARN.map((l) => (
                            <li key={l} className="border-t-[1.5px] border-ink/30 py-4 font-display font-semibold text-[1.25rem] leading-snug">{l}</li>
                        ))}
                    </ul>
                </div>
            </section>
            <section className="wrap band">
                <h2>Why train with Mindopiia?</h2>
                <p className="lead mt-4 mb-9">
                    Led by Nisha Shah, Founder &amp; CEO, this program blends psychological depth with
                    practical, industry-ready training to help you become a confident and respected counsellor.
                </p>
                <Topics items={TRAIN} />
            </section>
            <ClosingBand title="Ready to start your journey?" message={MSG} action="Talk to us on WhatsApp">
                Join Mindopiia’s counsellor training program and begin a purposeful, respected and
                impactful counselling career.
            </ClosingBand>
        </>
    );
}
