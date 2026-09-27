import React from "react";
import { Link } from "react-router-dom";
import {
    FaWhatsapp,
    FaStar,
    FaShieldAlt,
    FaHeart,
    FaCheckCircle
} from "react-icons/fa";

import therapistImg from "../assets/nishaclinic.png";

export default function About() {

    const whatsappMessage = encodeURIComponent(
        "Hello, I would like to book a therapy session with Ms. Nisha Shah."
    );

    const whatsappLink =
        `https://wa.me/917977482411?text=${whatsappMessage}`;

    return (
        <section
            id="about"
            className="
                relative overflow-hidden
                bg-gradient-to-b
                from-[#F8FAFF]
                via-[#F4F7FF]
                to-[#EEF3FF]
                border-t border-slate-200/60
                pt-20 sm:pt-24 lg:pt-28
                pb-16 sm:pb-20 lg:pb-28
                px-4 sm:px-6 lg:px-8
            "
        >
            {/* Decorative Background */}
            <div
                className="
                    pointer-events-none
                    absolute -top-28 -left-28
                    w-[300px] h-[300px]
                    sm:w-[430px] sm:h-[430px]
                    rounded-full
                    bg-[#CFE0FF]
                    blur-[90px]
                    opacity-60
                "
            />

            <div
                className="
                    pointer-events-none
                    absolute -bottom-36 -right-28
                    w-[350px] h-[350px]
                    sm:w-[520px] sm:h-[520px]
                    rounded-full
                    bg-[#E5D7FF]
                    blur-[100px]
                    opacity-55
                "
            />

            <div
                className="
                    relative z-10
                    max-w-7xl mx-auto
                    grid grid-cols-1
                    lg:grid-cols-[0.95fr_1.05fr]
                    gap-10 sm:gap-14 lg:gap-20
                    items-center
                "
            >

                {/* ================= IMAGE ================= */}

                <div className="flex justify-center lg:justify-start">
                    <div className="relative w-full max-w-[470px]">

                        {/* Glow */}
                        <div
                            className="
                                absolute -inset-3 sm:-inset-5
                                rounded-[2rem]
                                bg-gradient-to-br
                                from-[#0D3B66]/25
                                via-[#AFC8FF]/20
                                to-[#8A5BFF]/20
                                blur-2xl
                            "
                        />

                        {/* Main Image Card */}
                        <div
                            className="
                                relative
                                rounded-[1.7rem] sm:rounded-[2rem]
                                border border-white/80
                                bg-white/70
                                backdrop-blur-xl
                                shadow-[0_30px_80px_-30px_rgba(13,59,102,0.35)]
                                p-1.5 sm:p-2
                                overflow-hidden
                            "
                        >
                            <div
                                className="
                                    relative
                                    overflow-hidden
                                    rounded-[1.45rem] sm:rounded-[1.7rem]
                                "
                            >
                                <img
                                    src={therapistImg}
                                    alt="Nisha Shah - Founder and Lead Psychologist at Mindopiia Counselling Centre"
                                    className="
                                        w-full
                                        h-[390px]
                                        xs:h-[430px]
                                        sm:h-[520px]
                                        lg:h-[570px]
                                        object-cover
                                        object-top
                                    "
                                />

                                {/* Gradient overlay */}
                                <div
                                    className="
                                        absolute inset-0
                                        bg-gradient-to-t
                                        from-[#071D33]/45
                                        via-transparent
                                        to-transparent
                                        pointer-events-none
                                    "
                                />

                                {/* Mobile Bottom Identity */}
                                <div
                                    className="
                                        absolute
                                        left-4 right-4 bottom-4
                                        rounded-2xl
                                        bg-white/90
                                        backdrop-blur-xl
                                        border border-white
                                        shadow-xl
                                        p-4
                                        sm:hidden
                                    "
                                >
                                    <p className="font-bold text-[#0D2440] text-lg">
                                        Nisha Shah
                                    </p>

                                    <p className="text-sm text-gray-600 mt-0.5">
                                        Founder & Lead Psychologist
                                    </p>
                                </div>
                            </div>

                            {/* Premium Badge */}
                            <div
                                className="
                                    absolute
                                    top-4 left-4
                                    hidden sm:block
                                "
                            >
                                <span
                                    className="
                                        inline-flex items-center gap-2
                                        px-4 py-2
                                        rounded-full
                                        bg-white/90
                                        backdrop-blur-xl
                                        border border-white
                                        shadow-lg
                                        text-sm
                                        font-semibold
                                        text-[#0D3B66]
                                    "
                                >
                                    <FaStar className="text-amber-500" />
                                    Founder • Lead Psychologist
                                </span>
                            </div>
                        </div>

                        {/* Floating Experience Card */}
                        <div
                            className="
                                hidden sm:flex
                                absolute
                                -bottom-6
                                -right-5 lg:-right-8
                                items-center gap-3
                                bg-white
                                rounded-2xl
                                shadow-[0_20px_50px_-15px_rgba(13,59,102,0.35)]
                                border border-gray-100
                                px-5 py-4
                            "
                        >
                            <div
                                className="
                                    w-11 h-11
                                    rounded-xl
                                    bg-[#EAF1FF]
                                    flex items-center justify-center
                                    text-[#0D3B66]
                                "
                            >
                                <FaStar />
                            </div>

                            <div>
                                <p className="font-bold text-[#0D2440]">
                                    12+ Years
                                </p>

                                <p className="text-xs text-gray-500">
                                    Professional Experience
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ================= CONTENT ================= */}

                <div className="text-center lg:text-left">

                    {/* Eyebrow */}
                    <div className="flex justify-center lg:justify-start">
                        <span
                            className="
                                inline-flex items-center gap-2
                                px-4 py-2
                                rounded-full
                                bg-[#0D3B66]/8
                                border border-[#0D3B66]/10
                                text-[#0D3B66]
                                font-semibold
                                text-xs sm:text-sm
                                tracking-wide
                            "
                        >
                            <FaHeart className="text-[#8A5BFF]" />
                            MEET OUR FOUNDER & CEO
                        </span>
                    </div>

                    <h2
                        className="
                            mt-5
                            text-[2.4rem]
                            sm:text-5xl
                            lg:text-[3.5rem]
                            leading-[1.05]
                            font-extrabold
                            tracking-tight
                            text-[#0A2340]
                        "
                    >
                        Nisha Shah
                    </h2>

                    <h3
                        className="
                            mt-3
                            text-base sm:text-lg lg:text-xl
                            font-semibold
                            text-[#5B6575]
                        "
                    >
                        Lead Psychologist & Mental Wellness Expert
                    </h3>

                    <div
                        className="
                            mt-6
                            flex flex-wrap
                            justify-center lg:justify-start
                            gap-2.5 sm:gap-3
                        "
                    >
                        <Chip
                            icon={<FaShieldAlt />}
                            text="Evidence-based"
                        />

                        <Chip
                            icon={<FaHeart />}
                            text="Empathy-first"
                        />

                        <Chip
                            icon={<FaStar />}
                            text="12+ years experience"
                        />
                    </div>

                    {/* Description */}
                    <div
                        className="
                            mt-7
                            space-y-4
                            max-w-2xl
                            mx-auto lg:mx-0
                        "
                    >
                        <p
                            className="
                                text-[15px] sm:text-lg
                                leading-7 sm:leading-8
                                text-gray-600
                            "
                        >
                            As the Founder & CEO of{" "}
                            <span className="font-bold text-[#0D2440]">
                                Mindopiia Counselling Centre
                            </span>
                            , Nisha Shah has created a warm, confidential and
                            supportive space where individuals can understand
                            themselves, heal emotionally and move forward with
                            greater clarity.
                        </p>

                        <p
                            className="
                                text-[15px] sm:text-lg
                                leading-7 sm:leading-8
                                text-gray-600
                            "
                        >
                            Her therapeutic approach combines professional
                            psychological insight with compassionate listening,
                            helping individuals navigate anxiety, stress,
                            relationships, emotional challenges and important
                            life transitions.
                        </p>
                    </div>

                    {/* Trust Points */}
                    <div
                        className="
                            mt-7
                            grid grid-cols-1 sm:grid-cols-2
                            gap-3
                            max-w-2xl
                            mx-auto lg:mx-0
                        "
                    >
                        <TrustItem text="Confidential counselling" />
                        <TrustItem text="Non-judgemental space" />
                        <TrustItem text="Online & offline sessions" />
                        <TrustItem text="Personalised support" />
                    </div>

                    {/* Quote */}
                    <div
                        className="
                            mt-8 sm:mt-9
                            relative
                            rounded-2xl sm:rounded-3xl
                            border border-white
                            bg-white/75
                            backdrop-blur-xl
                            shadow-[0_20px_55px_-25px_rgba(13,59,102,0.25)]
                            p-5 sm:p-7
                            text-left
                            overflow-hidden
                        "
                    >
                        <div
                            className="
                                absolute
                                top-0 left-0
                                w-1.5 h-full
                                bg-gradient-to-b
                                from-[#0D3B66]
                                to-[#8A5BFF]
                            "
                        />

                        <p
                            className="
                                text-sm sm:text-base
                                leading-7
                                text-gray-600
                                italic
                            "
                        >
                            “Every person deserves a space where they can
                            fall apart safely, be heard fully, and rebuild
                            gently.”
                        </p>

                        <p
                            className="
                                mt-4
                                text-[#0D3B66]
                                font-bold
                            "
                        >
                            — Nisha Shah
                        </p>
                    </div>

                    {/* CTA */}
                    <div
                        className="
                            mt-8 sm:mt-10
                            flex flex-col sm:flex-row
                            gap-3 sm:gap-4
                            justify-center lg:justify-start
                        "
                    >
                        <a
                            href={whatsappLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="
                                group
                                w-full sm:w-auto
                                inline-flex items-center justify-center
                                gap-3
                                px-7 sm:px-8
                                py-4
                                rounded-2xl sm:rounded-full
                                bg-gradient-to-r
                                from-[#0D3B66]
                                to-[#174F82]
                                text-white
                                text-base sm:text-lg
                                font-semibold
                                shadow-[0_15px_35px_-12px_rgba(13,59,102,0.55)]
                                hover:-translate-y-0.5
                                hover:shadow-xl
                                transition-all duration-300
                            "
                        >
                            <FaWhatsapp className="text-xl" />
                            Book a Session
                        </a>

                        <Link
                            to="/services"
                            className="
                                w-full sm:w-auto
                                inline-flex items-center justify-center
                                px-7 sm:px-8
                                py-4
                                rounded-2xl sm:rounded-full
                                text-base sm:text-lg
                                font-semibold
                                border border-[#0D3B66]/20
                                text-[#0D3B66]
                                bg-white/80
                                shadow-sm
                                hover:bg-white
                                hover:-translate-y-0.5
                                transition-all duration-300
                            "
                        >
                            View Services
                        </Link>
                    </div>

                    <p
                        className="
                            mt-5
                            text-xs sm:text-sm
                            text-gray-500
                            text-center lg:text-left
                        "
                    >
                        Confidential • Compassionate • Online & Offline Sessions
                    </p>
                </div>
            </div>
        </section>
    );
}


/* ================= COMPONENTS ================= */

function Chip({ icon, text }) {
    return (
        <span
            className="
                inline-flex items-center gap-2
                px-3.5 sm:px-4
                py-2
                rounded-full
                bg-white/90
                border border-gray-100
                shadow-sm
                text-xs sm:text-sm
                font-semibold
                text-gray-700
            "
        >
            <span className="text-[#0D3B66]">
                {icon}
            </span>

            {text}
        </span>
    );
}


function TrustItem({ text }) {
    return (
        <div
            className="
                flex items-center
                justify-center lg:justify-start
                gap-2.5
                text-sm
                font-medium
                text-gray-600
                bg-white/50
                rounded-xl
                px-3 py-2.5
            "
        >
            <FaCheckCircle className="text-[#0D3B66] shrink-0" />
            {text}
        </div>
    );
}