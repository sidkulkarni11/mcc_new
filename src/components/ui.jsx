import { Link } from "react-router-dom";
import { Check, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { SITE, HELPLINES, wa, BOOK_MESSAGE } from "../data/site.js";

export function WhatsAppButton({ message = BOOK_MESSAGE, variant = "main", className = "", children }) {
    return (
        <a
            href={wa(message)}
            target="_blank"
            rel="noopener noreferrer"
            className={`btn btn-${variant} ${className}`}
        >
            <FaWhatsapp className="text-xl shrink-0" aria-hidden="true" />
            {children}
        </a>
    );
}

export function CallButton({ variant = "soft", className = "", children = "Call us" }) {
    return (
        <a href={SITE.phones[0].href} className={`btn btn-${variant} ${className}`}>
            <Phone size={19} className="shrink-0" aria-hidden="true" />
            {children}
        </a>
    );
}

/* A line that starts as a knot and relaxes into a calm curve. */
const THREAD = (() => {
    const pts = [];
    const N = 900;
    for (let i = 0; i <= N; i++) {
        const t = i / N;
        // Winds into a ball first, then lets go and travels right.
        const go = Math.max(0, (t - 0.6) / 0.4);
        const loose = Math.max(0, 1 - go / 0.6);
        const a = t * 66;
        const spin = a * 0.21; // turns each loop a little, like winding yarn
        const rx = 66 * Math.pow(loose, 0.8);
        const ry = rx * (0.5 + 0.35 * go);
        const x = 90 + 1115 * Math.pow(go, 1.15)
            + rx * Math.cos(a) * Math.cos(spin) - ry * Math.sin(a) * Math.sin(spin);
        const y = 90 + rx * Math.cos(a) * Math.sin(spin) + ry * Math.sin(a) * Math.cos(spin)
            + 14 * Math.sin((go - 0.4) * 10) * Math.max(0, Math.min(1, (go - 0.3) * 3));
        pts.push(`${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    return `M${pts.join("L")}`;
})();

export function Thread({ color = "#F6B23C", width = 4, draw = false, className = "" }) {
    return (
        <svg
            viewBox="0 0 1200 180"
            className={`thread ${draw ? "thread-draw" : ""} ${className}`}
            aria-hidden="true"
        >
            <path d={THREAD} pathLength="1" stroke={color} strokeWidth={width} />
        </svg>
    );
}

/* Top of every inner page. */
export function PageHead({ title, children, actions, image, imageAlt = "", imageClass = "" }) {
    return (
        <header className="bg-blush relative overflow-hidden">
            <div
                className={`wrap relative grid gap-8 lg:gap-14 ${
                    image ? "lg:grid-cols-[1.1fr_0.9fr] items-end" : ""
                }`}
            >
                <div className={`pt-12 md:pt-20 ${image ? "lg:pb-20" : "pb-32 md:pb-36 lg:pb-24"}`}>
                    <h1 className="max-w-[17ch]">{title}</h1>
                    <div className="lead mt-5 !text-ink/80 !max-w-[46ch]">{children}</div>
                    {actions && <div className="mt-8 flex flex-col sm:flex-row flex-wrap gap-3">{actions}</div>}
                </div>
                {image && (
                    <img
                        src={image}
                        alt={imageAlt}
                        className={`w-full object-cover rounded-t-[28px] h-[260px] sm:h-[340px] lg:h-[430px] ${imageClass}`}
                    />
                )}
            </div>
            {!image && (
                <Thread
                    color="#0F4C5C"
                    width={3}
                    className="absolute bottom-3 left-0 !w-[640px] lg:!w-[40vw] lg:left-auto lg:-right-10 lg:bottom-8 pointer-events-none"
                />
            )}
        </header>
    );
}

export function CheckList({ items, className = "" }) {
    return (
        <ul className={`grid gap-2.5 ${className}`}>
            {items.map((item) => (
                <li key={item} className="flex gap-3">
                    <Check size={20} strokeWidth={2.6} className="text-teal shrink-0 mt-[3px]" aria-hidden="true" />
                    <span>{item}</span>
                </li>
            ))}
        </ul>
    );
}

/* Title and text pairs, set as ruled rows in two or three columns. */
export function Topics({ items, columns = 3 }) {
    return (
        <div className={`rows grid gap-x-10 sm:grid-cols-2 ${columns === 3 ? "lg:grid-cols-3" : ""}`}>
            {items.map(({ icon: Icon, title, desc }) => (
                <div key={title}>
                    {Icon && <Icon size={28} strokeWidth={1.7} className="text-teal mb-3" aria-hidden="true" />}
                    <h3>{title}</h3>
                    <p className="text-muted mt-2">{desc}</p>
                </div>
            ))}
        </div>
    );
}

/* Dark closing section with one clear next step. */
export function ClosingBand({ title, children, message, action = "Message us on WhatsApp", call = true }) {
    return (
        <section className="on-dark bg-teal relative overflow-hidden">
            <div className="wrap band relative z-10">
                <h2 className="max-w-[20ch]">{title}</h2>
                <p className="lead mt-4">{children}</p>
                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                    <WhatsAppButton message={message} variant="gold">{action}</WhatsAppButton>
                    {call && <CallButton variant="ghost" />}
                </div>
            </div>
            <Thread className="hidden xl:block absolute !w-[720px] -right-24 bottom-10 opacity-90" />
        </section>
    );
}

export function UrgentHelp({ title, children, footer, className = "" }) {
    return (
        <aside className={`rounded-2xl bg-blush-soft p-5 sm:p-6 text-left ${className}`} style={{ boxShadow: "inset 0 0 0 2px #0F4C5C" }}>
            <h3>{title}</h3>
            {children}
            <div className="mt-4 grid sm:grid-cols-2 gap-3">
                {HELPLINES.map((h) => (
                    <a key={h.number} href={`tel:${h.number}`} className="btn btn-main !justify-start !rounded-xl !px-4 text-left">
                        <Phone size={20} className="shrink-0" aria-hidden="true" />
                        <span>
                            Call {h.number}
                            <span className="block font-normal text-[14px] mt-0.5">{h.name}: {h.note}</span>
                        </span>
                    </a>
                ))}
            </div>
            {footer}
        </aside>
    );
}

export function TextLink({ to, children }) {
    return <Link to={to} className="link inline-block py-2">{children}</Link>;
}
