import riseCover from "../assets/img/cover-rise.webp";
import childCover from "../assets/img/cover-child-emotions.webp";
import { ClosingBand, PageHead, WhatsAppButton } from "../components/ui.jsx";

const PRODUCTS = [
    { title: "Rise and Thrive", cover: riseCover, desc: "A guided self-help workbook designed to help you gain emotional clarity, inner strength, and healthier coping patterns.", pages: 22, format: "PDF Workbook", price: 350, was: 450, tone: "bg-blush" },
    { title: "Child Emotions Workbook", cover: childCover, desc: "A child-friendly workbook to help kids understand feelings, express emotions safely, and build emotional strength.", pages: 20, format: "PDF Workbook", price: 370, was: 450, tone: "bg-teal-mist" },
];

const onlineText = (p) => `Hello Mindopiia 👋

I want to purchase the workbook: ${p.title}

📌 Delivery Mode: Online (PDF on WhatsApp after payment)
💰 Price: ₹${p.price}

Please share payment details.`;

const offlineText = (p) => `Hello Mindopiia 👋

I want to purchase the workbook: ${p.title}

📌 Delivery Mode: Offline (Physical delivery)
💰 Price: ₹${p.price}
🚚 Note: Delivery charges applicable

Please share delivery charges + payment details.`;

export default function DigitalProducts() {
    return (
        <>
            <PageHead title="Self-help workbooks for adults and children">
                Mental health workbooks to use at home: practical, human and healing. Get the PDF on WhatsApp or
                a printed copy delivered.
            </PageHead>
            <section className="wrap band grid gap-16 lg:gap-20">
                {PRODUCTS.map((p) => (
                    <article key={p.title} className="grid md:grid-cols-[0.85fr_1.15fr] gap-8 lg:gap-16 items-center">
                        <div className={`${p.tone} rounded-[28px] p-8 sm:p-10 grid place-items-center`}>
                            <img src={p.cover} alt={`Cover of ${p.title}`} width="700" height="988" loading="lazy" className="w-[210px] sm:w-[260px] rounded-lg shadow-[0_24px_40px_-18px_rgba(11,55,67,0.5)]" />
                        </div>
                        <div>
                            <h2>{p.title}</h2>
                            <p className="lead mt-3">{p.desc}</p>
                            <p className="mt-3 font-medium">{p.pages} pages, {p.format}</p>
                            <p className="mt-5 flex items-baseline flex-wrap gap-x-3">
                                <span className="font-display font-bold text-5xl">₹{p.price}</span>
                                <s className="text-muted text-xl" aria-label={`Earlier price ₹${p.was}`}>₹{p.was}</s>
                                <span className="font-semibold">Save ₹{p.was - p.price}</span>
                            </p>
                            <div className="mt-6 flex flex-col sm:flex-row gap-3">
                                <WhatsAppButton message={onlineText(p)}>Buy the PDF</WhatsAppButton>
                                <WhatsAppButton message={offlineText(p)} variant="soft">Buy a printed copy</WhatsAppButton>
                            </div>
                            <p className="mt-4 text-muted text-[15px]">
                                PDF: shared on WhatsApp after payment confirmation. Printed: delivery
                                charges may apply based on location.
                            </p>
                        </div>
                    </article>
                ))}
            </section>
            <ClosingBand title="Want a customised workbook for your audience?" message="Hello Mindopiia, I want a customised workbook for my audience." action="Enquire on WhatsApp">
                We can create emotional wellness workbooks for schools, institutes, teens, women’s
                groups and corporate wellness programs.
            </ClosingBand>
        </>
    );
}
