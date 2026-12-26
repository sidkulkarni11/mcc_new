import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import { SITE } from "../data/site.js";

const LINKS = [
    ["Counselling", [["/services", "Services"], ["/approaches", "Approaches"], ["/career-counselling", "Career counselling"], ["/assessment", "Self-assessment"], ["/faq", "FAQ"]]],
    ["Explore", [["/about", "About Nisha"], ["/blogs", "Blogs"], ["/digital-products", "Workbooks"], ["/workshops", "Workshops"], ["/events", "Events"], ["/reviews", "Reviews"]]],
    ["Join us", [["/become-counsellor", "Counsellor training"], ["/careers", "Internships"], ["/volunteer", "Volunteer"]]],
];

export default function Footer() {
    return (
        <footer className="on-dark bg-teal-deep text-white">
            <div className="wrap pt-14 pb-10 grid gap-12 lg:grid-cols-[1.1fr_1.6fr]">
                <div>
                    <p className="font-display font-bold text-2xl leading-tight">{SITE.name}</p>
                    <p className="mt-2 text-[#cfe1e5]">Counselling in Dahisar West, Mumbai, and online</p>
                    <div className="mt-6 grid gap-1">
                        {SITE.phones.map((p) => (
                            <a key={p.href} href={p.href} className="font-display font-semibold text-xl py-1.5 hover:underline w-fit">{p.label}</a>
                        ))}
                        <a href={`mailto:${SITE.email}`} className="py-1.5 hover:underline break-all w-fit">{SITE.email}</a>
                    </div>
                    <div className="mt-5 grid gap-1">
                        <Social href={SITE.social.centre} icon={FaInstagram}>@mindopiiacounsellingcentre</Social>
                        <Social href={SITE.social.nisha} icon={FaInstagram}>@mindopiia_psychologist</Social>
                        <Social href={SITE.social.facebook} icon={FaFacebookF}>/mindopiiacounsellingcentre</Social>
                    </div>
                </div>
                <nav aria-label="Footer" className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-10">
                    {LINKS.map(([title, items]) => (
                        <div key={title}>
                            <p className="font-display font-semibold text-lg">{title}</p>
                            <ul className="mt-2">
                                {items.map(([to, label]) => (
                                    <li key={to}>
                                        <Link to={to} className="block py-2 text-[#cfe1e5] hover:text-white hover:underline">{label}</Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </nav>
            </div>
            <div className="border-t border-white/20">
                <div className="wrap py-6 text-[15px] text-[#cfe1e5]">
                    <p>© {new Date().getFullYear()} Mindopiia Counselling Centre</p>
                </div>
            </div>
        </footer>
    );
}

function Social({ href, icon, children }) {
    const Icon = icon;
    return (
        <a href={href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 py-1.5 text-[#cfe1e5] hover:text-white w-fit break-all">
            <Icon aria-hidden="true" className="shrink-0" /> {children}
        </a>
    );
}
