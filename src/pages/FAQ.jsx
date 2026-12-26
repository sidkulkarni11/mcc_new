import { Plus } from "lucide-react";
import { ClosingBand, PageHead } from "../components/ui.jsx";

const FAQS = [
    ["What happens in the first counselling session?", "Your first session is focused on understanding your concerns, history, emotional patterns, and goals. It’s a safe, non-judgmental conversation to help you feel comfortable and supported."],
    ["Where is Mindopiia Counselling Centre?", "Our counselling centre is in Dahisar West, Mumbai. If you live elsewhere or prefer to stay home, you can choose online counselling."],
    ["How do I know which therapy approach is right for me?", "Your psychologist will guide you based on your concerns (whether it’s anxiety, overthinking, trauma, self-esteem, or relationship issues) using evidence-based methods tailored for you."],
    ["Do you provide online sessions?", "Yes! Mindopiia offers online sessions across India and internationally through secure video platforms for your convenience."],
    ["Is counselling confidential?", "Absolutely. Everything you share is confidential and protected ethically and legally. Your privacy is our top priority."],
    ["How long does each session last?", "Each session is approximately 50–60 minutes, depending on the individual need and therapeutic process."],
    ["How many sessions will I need?", "This varies per person. Some feel better in 3–5 sessions, while deeper healing work may require more time."],
    ["Do you offer child and adolescent therapy?", "Yes. We provide specialized therapy for children and teens including emotional regulation, behaviour support, confidence building, and school-related concerns."],
    ["Do you offer marriage counselling?", "Yes. Nisha Shah offers marriage and couples counselling to help you rebuild trust, communicate better and resolve conflicts."],
    ["Do you offer psychological testing?", "Yes. We offer IQ testing, personality assessment, aptitude testing and learning disability assessment."],
    ["How can I book a session?", "All sessions are booked through WhatsApp. You can message us directly, and we will guide you through timing and availability."],
];

export default function FAQ() {
    return (
        <>
            <PageHead title="Counselling questions, answered">
                Clear, compassionate answers to help you understand your therapy journey better.
            </PageHead>
            <section className="wrap band !max-w-[880px]">
                {FAQS.map(([q, a], i) => (
                    <details key={q} open={i === 0} className="group border-b border-line">
                        <summary className="flex items-center justify-between gap-5 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                            <h2 className="!text-[1.3rem] !leading-snug">{q}</h2>
                            <Plus size={24} aria-hidden="true" className="shrink-0 text-teal transition-transform group-open:rotate-45" />
                        </summary>
                        <p className="pb-6 pr-8 text-muted">{a}</p>
                    </details>
                ))}
            </section>
            <ClosingBand title="Still have a question?">
                Message or call us. There’s no commitment in asking.
            </ClosingBand>
        </>
    );
}
