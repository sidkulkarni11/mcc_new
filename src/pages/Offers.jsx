import { CallButton, WhatsAppButton } from "../components/ui.jsx";

const OFFERS = [
    {
        title: "Career Testing & Counselling",
        desc: "Discover suitable career options through professional career testing and counselling.",
        message: "Hello, I would like to know more about the Career Testing and Counselling offer.",
        tone: "bg-marigold",
    },
    {
        title: "Counselling Special Offer",
        desc: "Take the first step towards emotional wellness with professional counselling support.",
        message: "Hello, I would like to know more about the current counselling offer.",
        tone: "bg-blush",
    },
];

export default function Offers() {
    return (
        <section id="offers" className="wrap band">
            <h2>Current offers</h2>
            <div className="mt-8 grid md:grid-cols-2 gap-5">
                {OFFERS.map((o) => (
                    <article key={o.title} className={`${o.tone} rounded-[28px] p-6 sm:p-9 flex flex-col`}>
                        <h3 className="!text-[clamp(1.6rem,1.3rem+1.2vw,2.2rem)]">{o.title}</h3>
                        <p className="mt-3 mb-7 max-w-[42ch]">{o.desc}</p>
                        <div className="mt-auto flex flex-wrap gap-3">
                            <WhatsAppButton message={o.message} className="!px-5">Ask for details</WhatsAppButton>
                            <CallButton className="!shadow-none !px-5">Call</CallButton>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}
