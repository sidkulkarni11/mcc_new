import { useEffect, useRef, useState } from "react";
import { CalendarDays, Clock, X } from "lucide-react";
import talk from "../assets/img/workshop-talk.webp";
import { CheckList, ClosingBand, PageHead, WhatsAppButton } from "../components/ui.jsx";
import { wa } from "../data/site.js";

const WORKSHOPS = [
    {
        id: 1,
        title: "Personality Development Workshop",
        subtitle: "Confidence • Communication • Self-image",
        duration: "60–90 mins",
        mode: "Offline / Online",
        for: "Students",
        highlights: [
            "Confidence building activities",
            "Communication skills",
            "Self-awareness & mindset",
        ],
    },
    {
        id: 2,
        title: "Stress Management & Emotional Regulation",
        subtitle: "Practical tools for calm & clarity",
        duration: "60–120 mins",
        mode: "Offline / Online",
        for: "Corporate",
        highlights: [
            "Stress triggers & patterns",
            "Grounding techniques",
            "Healthy coping strategies",
        ],
    },
    {
        id: 3,
        title: "Parenting & Child Behaviour Guidance",
        subtitle: "Supportive parenting, stronger bonding",
        duration: "60–90 mins",
        mode: "Offline / Online",
        for: "Parents",
        highlights: [
            "Behaviour understanding",
            "Boundaries with love",
            "Communication at home",
        ],
    },
    {
        id: 4,
        title: "Mental Health Awareness Session",
        subtitle: "Breaking stigma, building support",
        duration: "45–90 mins",
        mode: "Offline / Online",
        for: "Institutes",
        highlights: [
            "Signs & symptoms awareness",
            "How to support someone",
            "When & where to seek help",
        ],
    },
    {
        id: 5,
        title: "Career Guidance & Goal Setting",
        subtitle: "Direction • Clarity • Motivation",
        duration: "60–120 mins",
        mode: "Offline / Online",
        for: "Students",
        highlights: [
            "Career mapping",
            "Goal setting framework",
            "Decision-making clarity",
        ],
    },
    {
        id: 6,
        title: "Self-Esteem & Self-Worth Workshop",
        subtitle: "Heal inner talk, grow self-respect",
        duration: "60–90 mins",
        mode: "Offline / Online",
        for: "Women",
        highlights: [
            "Confidence & self-worth",
            "Boundaries & self-respect",
            "Emotional resilience",
        ],
    },
];

const AUDIENCES = ["All", "Students", "Parents", "Corporate", "Institutes", "Women"];

const enquiry = (w) => `Hello Mindopiia 👋

I want to enquire about workshops.

📌 Workshop: ${w?.title || "Mindopiia Workshops"}
🎥 Mode: ${w?.mode || "Offline / Online"}

Please share details, charges & available slots.`;

export default function Workshops() {
    const [audience, setAudience] = useState("All");
    const [booking, setBooking] = useState(null); // null, or { workshop }

    const shown = WORKSHOPS.filter((w) => audience === "All" || w.for === audience);

    return (
        <>
            <PageHead
                title="Mental health workshops in Mumbai and online"
                image={talk}
                imageAlt="A Mindopiia workshop in progress with a seated audience"
                imageClass="object-[28%_50%]"
                actions={
                    <>
                        <button type="button" className="btn btn-main" onClick={() => setBooking({ workshop: null })}>
                            <CalendarDays size={20} aria-hidden="true" /> Book a workshop
                        </button>
                        <WhatsAppButton message={enquiry(null)} variant="soft">Enquire on WhatsApp</WhatsAppButton>
                    </>
                }
            >
                Human, practical sessions for schools, colleges, corporate teams, communities and parents, focused on emotional
                wellbeing, confidence, communication and mental health awareness.
            </PageHead>

            <section className="wrap band">
                <h2>Choose a workshop</h2>
                <p className="lead mt-3">Interactive, activity-based and evidence-informed. Offline across Mumbai, or online.</p>
                <div className="scroller mt-6 -mx-5 px-5" role="group" aria-label="Filter by audience">
                    {AUDIENCES.map((a) => (
                        <button key={a} type="button" className="chip" aria-pressed={a === audience} onClick={() => setAudience(a)}>{a}</button>
                    ))}
                </div>

                <div className="mt-8" aria-live="polite">
                    {shown.map((w) => (
                        <article key={w.id} className="border-t-[1.5px] border-line py-9 grid gap-6 lg:grid-cols-[1.2fr_1fr_auto] lg:gap-12 lg:items-center">
                            <div>
                                <h3 className="!text-[1.7rem]">{w.title}</h3>
                                <p className="text-muted mt-1.5">{w.subtitle}</p>
                                <p className="mt-4 flex items-center gap-2.5"><Clock size={19} className="text-teal shrink-0" aria-hidden="true" /> {w.duration}, {w.mode.toLowerCase()}</p>
                                <p className="mt-1.5 font-medium">For {w.for === "Corporate" ? "corporate teams" : w.for.toLowerCase()}</p>
                            </div>
                            <CheckList items={w.highlights} />
                            <div className="grid grid-cols-2 lg:grid-cols-1 gap-3">
                                <button type="button" className="btn btn-main !px-5" onClick={() => setBooking({ workshop: w })}>Book</button>
                                <WhatsAppButton message={enquiry(w)} variant="soft" className="!px-5">Enquire</WhatsAppButton>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            <ClosingBand title="Want a customised workshop for your organisation?" message={enquiry(null)} action="Enquire now">
                We can design sessions based on your audience, time duration and requirements, from
                awareness talks to activity-based workshops.
            </ClosingBand>

            {booking && <BookingDialog workshop={booking.workshop} onClose={() => setBooking(null)} />}
        </>
    );
}

function BookingDialog({ workshop, onClose }) {
    const ref = useRef(null);
    const title = workshop?.title || "Workshop Booking";

    useEffect(() => {
        const dialog = ref.current;
        if (!dialog.open) dialog.showModal();
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = "";
        };
    }, []);

    const submit = (e) => {
        e.preventDefault();
        const f = Object.fromEntries(new FormData(e.currentTarget));
        const text = `Hello Mindopiia 👋

I want to book a workshop.

📌 Workshop: ${title}
🎥 Mode: ${f.mode}

👤 Name: ${f.name.trim()}
📞 Phone: ${f.phone.trim()}
📧 Email: ${f.email || "N/A"}
📅 Preferred Date: ${f.date || "Not decided"}
📝 Message: ${f.message || "N/A"}

Please share available slots & charges.`;
        window.open(wa(text), "_blank", "noopener,noreferrer");
        onClose();
    };

    return (
        <dialog
            ref={ref}
            onClose={onClose}
            onClick={(e) => e.target === ref.current && onClose()}
            aria-labelledby="booking-title"
            className="p-0 bg-white text-ink w-full max-w-none sm:max-w-xl max-h-[92dvh] mb-0 sm:mb-auto rounded-t-[28px] sm:rounded-[28px]"
        >
            <form onSubmit={submit} className="p-5 sm:p-8 grid gap-4">
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <h2 id="booking-title" className="!text-[1.7rem]">Book a workshop</h2>
                        {workshop && <p className="text-muted mt-1">{title}</p>}
                    </div>
                    <button type="button" onClick={onClose} aria-label="Close" className="h-12 w-12 -mr-2 -mt-1 grid place-items-center rounded-full hover:bg-teal-mist shrink-0">
                        <X size={24} />
                    </button>
                </div>
                <Field id="wb-name" label="Full name" name="name" autoComplete="name" required pattern=".*\S.*" title="Please enter your name" />
                <Field id="wb-phone" label="Phone number" name="phone" type="tel" autoComplete="tel" required pattern=".*[0-9].*" title="Please enter your phone number" />
                <Field id="wb-email" label="Email (optional)" name="email" type="email" autoComplete="email" />
                <div className="grid sm:grid-cols-2 gap-4">
                    <Field id="wb-date" label="Preferred date (optional)" name="date" type="date" />
                    <div>
                        <label className="label" htmlFor="wb-mode">Mode</label>
                        <select id="wb-mode" name="mode" className="field" defaultValue="Online">
                            <option>Offline</option>
                            <option>Online</option>
                        </select>
                    </div>
                </div>
                <div>
                    <label className="label" htmlFor="wb-message">Message (optional)</label>
                    <textarea id="wb-message" name="message" rows={3} className="field" />
                </div>
                <button type="submit" className="btn btn-main w-full mt-1">Continue on WhatsApp</button>
                <p className="text-[15px] text-muted">WhatsApp will open with your booking message, ready to send.</p>
            </form>
        </dialog>
    );
}

function Field({ id, label, ...input }) {
    return (
        <div>
            <label className="label" htmlFor={id}>{label}</label>
            <input id={id} className="field" {...input} />
        </div>
    );
}
