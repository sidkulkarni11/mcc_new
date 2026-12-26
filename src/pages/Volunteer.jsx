import { Award, BookOpen, HandHeart } from "lucide-react";
import group from "../assets/img/community-group.webp";
import { ClosingBand, PageHead, Topics, WhatsAppButton } from "../components/ui.jsx";

const MSG = `I want to volunteer with Mindopiia 💙
I’m passionate about mental-health awareness and would love to be part of your school drives, community outreach programs, rural support and wellness campaigns.

Please guide me with the process and upcoming opportunities.`;

const WHY = [
    { icon: HandHeart, title: "Impact lives", desc: "Support children, families and communities through emotional-wellness initiatives." },
    { icon: BookOpen, title: "Learn psychology", desc: "Gain hands-on experience in emotional wellness, community support & behavioural awareness." },
    { icon: Award, title: "Earn certification", desc: "Receive an official Mindopiia Volunteer Certificate after active participation." },
];

export default function Volunteer() {
    return (
        <>
            <PageHead
                title="Volunteer for mental health awareness"
                image={group}
                imageAlt="Volunteers and community members together after a session"
                actions={<WhatsAppButton message={MSG}>Become a volunteer</WhatsAppButton>}
            >
                Join Mindopiia’s school drives, community outreach programs,
                rural initiatives and psychological wellness campaigns.
            </PageHead>
            <section className="wrap band">
                <h2 className="mb-9">Why volunteer?</h2>
                <Topics items={WHY} />
            </section>
            <section className="bg-blush-soft">
                <div className="wrap band grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
                    <div>
                        <h2>Your message is ready to send</h2>
                        <p className="lead mt-4">Tap the button and WhatsApp opens with this message. Add your name and anything else you’d like us to know.</p>
                        <WhatsAppButton message={MSG} className="mt-7">Send on WhatsApp</WhatsAppButton>
                    </div>
                    <p className="bg-white rounded-[24px] rounded-br-md p-6 sm:p-8 whitespace-pre-line">{MSG}</p>
                </div>
            </section>
            <ClosingBand title="Ready to join the movement?" message={MSG} action="Become a volunteer">
                Be part of a purpose-driven community making a real emotional impact.
            </ClosingBand>
        </>
    );
}
