import { Clock, MapPin } from "lucide-react";
import { CheckList, ClosingBand, PageHead, WhatsAppButton } from "../components/ui.jsx";

import rashida from "../assets/img/certificate-rashida.webp";
import neha from "../assets/img/certificate-neha.webp";
import pooja from "../assets/img/certificate-pooja.webp";
import vibhuti from "../assets/img/certificate-vibhuti.webp";
import riya from "../assets/img/certificate-riya.webp";

const CERTIFICATES = [rashida, neha, pooja, vibhuti, riya];

const ROLES = [
    {
        id: "psy",
        title: "Psychology Internship",
        subtitle: "For Psychology Students (BA / MA / MSc)",
        type: "Internship",
        mode: "Offline / Online",
        location: "Mumbai + Remote",
        duration: "4–12 weeks",
        highlights: [
            "Exposure to counselling centre operations",
            "Observation-based learning",
            "Workshop support",
            "Client communication basics",
            "Certificate + mentorship",
        ],
        whatsappText:
            "Hello Mindopiia, I want to apply for the Psychology Internship.",
    },
    {
        id: "smm",
        title: "Social Media Internship",
        subtitle: "Instagram • Reels • Content",
        type: "Internship",
        mode: "Remote / Hybrid",
        location: "Remote",
        duration: "4–8 weeks",
        highlights: [
            "Content planning",
            "Reel ideas",
            "Canva creatives",
            "Engagement handling",
            "Portfolio work",
        ],
        whatsappText:
            "Hello Mindopiia, I want to apply for the Social Media Internship.",
    },
    {
        id: "mkt",
        title: "Marketing Internship",
        subtitle: "Growth • Outreach",
        type: "Internship",
        mode: "Hybrid",
        location: "Mumbai",
        duration: "4–10 weeks",
        highlights: [
            "College outreach",
            "Partnerships",
            "Local campaigns",
            "Brand exposure",
            "Recognition",
        ],
        whatsappText:
            "Hello Mindopiia, I want to apply for the Marketing Internship.",
    },
    {
        id: "gd",
        title: "Graphic Design Internship",
        subtitle: "Canva • Posters",
        type: "Internship",
        mode: "Remote",
        location: "Remote",
        duration: "4–8 weeks",
        highlights: [
            "Instagram designs",
            "Workshop creatives",
            "Brand layouts",
            "Portfolio work",
            "Creative freedom",
        ],
        whatsappText:
            "Hello Mindopiia, I want to apply for the Graphic Design Internship.",
    },
    {
        id: "photo",
        title: "Photography Internship",
        subtitle: "Events • Shoots",
        type: "Internship",
        mode: "Offline",
        location: "Mumbai",
        duration: "4–6 weeks",
        highlights: [
            "Event shoots",
            "Brand photography",
            "Editing basics",
            "Exposure",
            "Certificate",
        ],
        whatsappText:
            "Hello Mindopiia, I want to apply for the Photography Internship.",
    },
];

export default function Careers() {
    return (
        <>
            <PageHead title="Psychology and creative internships">
                Learn, grow and gain real-world experience with Mindopiia, in Mumbai or remotely.
            </PageHead>

            <section className="wrap band">
                {ROLES.map((r) => (
                    <article key={r.id} className="border-t-[1.5px] border-line py-9 grid gap-6 lg:grid-cols-[1.1fr_1fr_auto] lg:gap-12 lg:items-center">
                        <div>
                            <h2 className="!text-[1.75rem]">{r.title}</h2>
                            <p className="text-muted mt-1.5">{r.subtitle}</p>
                            <p className="mt-4 flex items-center gap-2.5"><Clock size={19} className="text-teal shrink-0" aria-hidden="true" /> {r.duration}</p>
                            <p className="mt-1.5 flex items-center gap-2.5"><MapPin size={19} className="text-teal shrink-0" aria-hidden="true" /> {r.location} ({r.mode})</p>
                        </div>
                        <CheckList items={r.highlights} />
                        <WhatsAppButton message={r.whatsappText}>Apply</WhatsAppButton>
                    </article>
                ))}
            </section>

            <section className="bg-teal-mist py-[clamp(56px,8vw,104px)]">
                <div className="wrap"><h2>Certificates our interns have earned</h2></div>
                <div className="scroller mt-8 snap-x px-5 sm:px-[max(20px,calc((100vw-1160px)/2))]" tabIndex={0} role="group" aria-label="Internship certificates, scroll sideways">
                    {CERTIFICATES.map((c) => (
                        <img key={c} src={c} alt="Mindopiia certificate of internship" width="900" height="636" loading="lazy" className="snap-center w-[84vw] max-w-[440px] h-auto rounded-xl bg-white" />
                    ))}
                </div>
            </section>

            <ClosingBand title="Not sure which one fits?" message="Hello Mindopiia, I would like to know more about internships.">
                Tell us what you’re studying and what you’d like to learn.
            </ClosingBand>
        </>
    );
}
