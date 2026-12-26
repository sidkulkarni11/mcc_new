import room from "../assets/img/nisha-room.webp";
import { CheckList, TextLink } from "./ui.jsx";

export default function WhyUs() {
    return (
        <section className="bg-blush-soft">
            <div className="wrap band grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                <img
                    src={room}
                    alt="Nisha Shah in the counselling room, with a sofa, lamps and bookshelves behind"
                    width="1536"
                    height="1024"
                    loading="lazy"
                    className="w-full rounded-[28px]"
                />
                <div>
                    <h2>A calm, private counselling centre in Dahisar West</h2>
                    <blockquote className="mt-5 font-display text-[1.35rem] leading-snug">
                        “Every person deserves a space where they can fall apart safely, be heard
                        fully, and rebuild gently.”
                        <footer className="mt-2 font-sans text-base text-muted">Nisha Shah, Founder &amp; Psychologist</footer>
                    </blockquote>
                    <CheckList
                        className="mt-7"
                        items={[
                            "Confidential: every session remains private and safe",
                            "Evidence-based: approaches rooted in proven psychology",
                            "Personalised: a therapeutic journey tailored to your needs",
                        ]}
                    />
                    <div className="mt-5"><TextLink to="/about">More about psychologist Nisha Shah</TextLink></div>
                </div>
            </div>
        </section>
    );
}
