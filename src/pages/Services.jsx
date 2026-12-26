import { Baby, ClipboardList, GraduationCap, Laptop, User } from "lucide-react";
import { CheckList, ClosingBand, PageHead, TextLink, WhatsAppButton } from "../components/ui.jsx";

const SERVICES = [
    { id: "online", icon: Laptop, tab: "Online", title: "Online Counselling", desc: "Private online therapy with a psychologist, from the comfort of your home.", points: ["Video or audio counselling", "Flexible scheduling", "Ideal for working professionals", "Confidential sessions"] },
    { id: "child", icon: Baby, tab: "Child", title: "Child Counselling", desc: "Child counselling that helps children express emotions and build healthy behaviour.", points: ["Behaviour issues", "Speech delay", "Social interaction", "Study challenges"] },
    { id: "education", icon: GraduationCap, tab: "Education", title: "Educational Counselling", desc: "Counselling for students facing academic or learning difficulties.", points: ["Focus issues", "Reading difficulties", "Subject weakness", "Learning challenges"] },
    { id: "adult", icon: User, tab: "Adult", title: "Adult Counselling", desc: "Counselling for stress, burnout, relationships, life transitions and personal growth.", points: ["Stress & burnout", "Emotional regulation", "Work pressure", "Relationship concerns"] },
    { id: "testing", icon: ClipboardList, tab: "Testing", title: "Psychological Testing", desc: "Professional psychological testing in Mumbai, including IQ and aptitude tests.", points: ["IQ Testing", "Personality assessment", "Aptitude testing", "Learning disability assessment"] },
];

export default function Services() {
    return (
        <>
            <PageHead title="Counselling services in Mumbai and online">
                Compassionate counselling for children, students and adults, with a psychologist
                online or in person.
            </PageHead>

            <div className="sticky top-[72px] z-30 bg-white border-b border-line">
                <nav aria-label="Services on this page" className="wrap scroller py-3">
                    {SERVICES.map((s) => (
                        <a key={s.id} href={`#${s.id}`} className="chip flex items-center">{s.tab}</a>
                    ))}
                </nav>
            </div>

            <div className="wrap pb-[clamp(40px,6vw,80px)]">
                {SERVICES.map(({ id, icon, title, desc, points }) => {
                    const Icon = icon;
                    return (
                    <section
                        key={id}
                        id={id}
                        className="scroll-mt-[62px] py-12 lg:py-16 border-b border-line last:border-0 grid gap-7 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16"
                    >
                        <div>
                            <Icon size={38} strokeWidth={1.6} className="text-teal" aria-hidden="true" />
                            <h2 className="mt-4">{title}</h2>
                            <p className="lead mt-3">{desc}</p>
                            <WhatsAppButton className="mt-7 hidden lg:inline-flex" message={`Hello, I want to book a counselling session: ${title}.`}>
                                Book {title.toLowerCase()}
                            </WhatsAppButton>
                        </div>
                        <div className="lg:self-center">
                            <CheckList items={points} className="text-lg" />
                            <WhatsAppButton className="mt-7 w-full lg:hidden" message={`Hello, I want to book a counselling session: ${title}.`}>
                                Book {title.toLowerCase()}
                            </WhatsAppButton>
                        </div>
                    </section>
                    );
                })}
                <p className="text-muted">
                    Looking for a specific kind of therapy? <TextLink to="/approaches">See our therapy approaches</TextLink>
                </p>
            </div>

            <ClosingBand title="Book a counselling session" message="Hello I want to book a counselling session" action="Book on WhatsApp">
                Your privacy and trust are always protected. Choose online or offline, whichever feels comfortable.
            </ClosingBand>
        </>
    );
}
