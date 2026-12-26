import portrait from "../assets/img/nisha-room.webp";
import { CheckList, ClosingBand, PageHead, TextLink, WhatsAppButton } from "../components/ui.jsx";

const BOOK = "Hello, I would like to book a therapy session with Ms. Nisha Shah.";

export default function About() {
    return (
        <>
            <PageHead
                title="Nisha Shah, psychologist in Mumbai"
                image={portrait}
                imageAlt="Nisha Shah, Founder and Psychologist at Mindopiia Counselling Centre"
                imageClass="object-[68%_20%]"
                actions={<WhatsAppButton message={BOOK}>Book a session</WhatsAppButton>}
            >
                <p className="font-semibold text-ink">Founder &amp; Psychologist</p>
                <p className="mt-2">12+ years of professional experience</p>
            </PageHead>

            <section className="wrap band grid lg:grid-cols-[1.3fr_0.9fr] gap-10 lg:gap-20">
                <div>
                    <h2>Warm, confidential counselling to help you understand yourself</h2>
                    <div className="lead mt-6 grid gap-5">
                        <p>
                            As the Founder &amp; CEO of Mindopiia Counselling Centre, Nisha Shah has
                            created a warm, confidential and supportive space where individuals can
                            understand themselves, heal emotionally and move forward with greater clarity.
                        </p>
                        <p>
                            Her therapeutic approach combines professional psychological insight with
                            compassionate listening, helping individuals navigate anxiety, stress,
                            relationships, emotional challenges and important life transitions.
                        </p>
                    </div>
                </div>
                <div className="bg-teal-mist rounded-[28px] p-7 sm:p-9 self-start">
                    <h3>What you can expect</h3>
                    <CheckList
                        className="mt-5"
                        items={["Confidential counselling", "Non-judgemental space", "Evidence-based, empathy first", "Online & offline sessions", "Personalised support"]}
                    />
                    <div className="mt-5"><TextLink to="/services">See all services</TextLink></div>
                </div>
            </section>

            <section className="bg-marigold">
                <figure className="wrap band">
                    <blockquote className="font-display font-semibold text-[clamp(1.8rem,1.2rem+2.6vw,3.2rem)] leading-[1.12] max-w-[24ch]">
                        “Every person deserves a space where they can fall apart safely, be heard fully,
                        and rebuild gently.”
                    </blockquote>
                    <figcaption className="mt-5 font-semibold">Nisha Shah</figcaption>
                </figure>
            </section>

            <ClosingBand title="Meet Nisha for a first conversation" message={BOOK} action="Book a session">
                The first session is about understanding your concerns, history and goals, at your pace.
            </ClosingBand>
        </>
    );
}
