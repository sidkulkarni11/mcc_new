import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ChevronDown, Menu, X } from "lucide-react";
import logo from "../assets/img/mcc-logo.webp";
import { CallButton, WhatsAppButton } from "./ui.jsx";

const MENU = [
    { path: "/about", label: "About Nisha" },
    {
        label: "Counselling",
        items: [
            { path: "/services", label: "All services" },
            { path: "/approaches", label: "Approaches" },
            { path: "/career-counselling", label: "Career counselling" },
            { path: "/faq", label: "FAQ" },
        ],
    },
    { path: "/assessment", label: "Self-assessment" },
    {
        label: "Learn",
        items: [
            { path: "/blogs", label: "Blogs" },
            { path: "/digital-products", label: "Workbooks" },
            { path: "/workshops", label: "Workshops" },
            { path: "/events", label: "Events" },
        ],
    },
    {
        label: "Join us",
        items: [
            { path: "/become-counsellor", label: "Counsellor training" },
            { path: "/careers", label: "Internships" },
            { path: "/volunteer", label: "Volunteer" },
        ],
    },
    { path: "/reviews", label: "Reviews" },
];

export default function Navbar() {
    const { pathname } = useLocation();
    // Keyed by route, so every menu closes itself when the page changes.
    return <Bar key={pathname} pathname={pathname} />;
}

function Bar({ pathname }) {
    const [sheet, setSheet] = useState(false);
    const [group, setGroup] = useState(null);
    const nav = useRef(null);

    useEffect(() => {
        const onKey = (e) => {
            if (e.key === "Escape") {
                setSheet(false);
                setGroup(null);
            }
        };
        const onDown = (e) => {
            if (!nav.current?.contains(e.target)) setGroup(null);
        };
        window.addEventListener("keydown", onKey);
        window.addEventListener("pointerdown", onDown);
        return () => {
            window.removeEventListener("keydown", onKey);
            window.removeEventListener("pointerdown", onDown);
        };
    }, []);

    useEffect(() => {
        document.body.style.overflow = sheet ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [sheet]);

    const desktopLink = ({ isActive }) =>
        `px-3 py-3 rounded-lg text-[16px] font-medium hover:bg-teal-mist ${
            isActive ? "text-teal font-semibold underline underline-offset-8 decoration-2 decoration-marigold" : ""
        }`;

    return (
        <div ref={nav} className="sticky top-0 z-50 bg-white border-b border-line">
            <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:p-3 focus:bg-white">
                Skip to content
            </a>
            <div className="wrap flex items-center justify-between gap-4 h-[72px]">
                <Link to="/" className="flex items-center" aria-label="Mindopiia Counselling Centre, home">
                    <img src={logo} alt="" width="149" height="49" className="h-[46px] w-auto" />
                </Link>

                <nav className="hidden xl:flex items-center whitespace-nowrap" aria-label="Main">
                    {MENU.map((m) =>
                        m.items ? (
                            <div key={m.label} className="relative">
                                <button
                                    type="button"
                                    aria-expanded={group === m.label}
                                    onClick={() => setGroup(group === m.label ? null : m.label)}
                                    className={`flex items-center gap-1 px-3 py-3 rounded-lg text-[16px] hover:bg-teal-mist ${
                                        m.items.some((i) => i.path === pathname) ? "text-teal font-semibold" : "font-medium"
                                    }`}
                                >
                                    {m.label}
                                    <ChevronDown size={17} aria-hidden="true" className={group === m.label ? "rotate-180" : ""} />
                                </button>
                                {group === m.label && (
                                    <div className="absolute left-0 top-full mt-2 w-60 bg-white rounded-2xl p-2 border border-line shadow-[0_18px_40px_-16px_rgba(11,55,67,0.35)]">
                                        {m.items.map((i) => (
                                            <NavLink key={i.path} to={i.path} className={(s) => `block ${desktopLink(s)}`}>
                                                {i.label}
                                            </NavLink>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ) : (
                            <NavLink key={m.path} to={m.path} className={desktopLink}>{m.label}</NavLink>
                        )
                    )}
                    <WhatsAppButton className="ml-3 !min-h-[46px] !px-5 text-[16px]">Book a session</WhatsAppButton>
                </nav>

                <button
                    type="button"
                    onClick={() => setSheet(!sheet)}
                    aria-expanded={sheet}
                    aria-controls="mobile-menu"
                    className="xl:hidden flex items-center gap-2 font-semibold h-12 px-3 -mr-3"
                >
                    {sheet ? "Close" : "Menu"}
                    {sheet ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
                </button>
            </div>

            {sheet && (
                <nav
                    id="mobile-menu"
                    aria-label="Main"
                    className="xl:hidden absolute inset-x-0 top-full bg-white overflow-y-auto overscroll-contain h-[calc(100dvh-72px)] pb-10"
                >
                    <div className="wrap pt-3">
                        {MENU.map((m) => (
                            <div key={m.label} className="border-b border-line py-2">
                                {m.items ? (
                                    <>
                                        <p className="pt-2 text-[15px] text-muted">{m.label}</p>
                                        <div className="grid grid-cols-2 gap-x-4">
                                            {m.items.map((i) => <SheetLink key={i.path} {...i} />)}
                                        </div>
                                    </>
                                ) : (
                                    <SheetLink {...m} />
                                )}
                            </div>
                        ))}
                        <div className="grid grid-cols-2 gap-3 mt-6">
                            <WhatsAppButton className="!px-3">Book</WhatsAppButton>
                            <CallButton className="!px-3">Call</CallButton>
                        </div>
                    </div>
                </nav>
            )}
        </div>
    );
}

function SheetLink({ path, label }) {
    return (
        <NavLink
            to={path}
            className={({ isActive }) =>
                `flex items-center min-h-[48px] font-display font-semibold text-[19px] leading-tight ${isActive ? "text-teal underline underline-offset-4 decoration-marigold decoration-2" : ""}`
            }
        >
            {label}
        </NavLink>
    );
}
