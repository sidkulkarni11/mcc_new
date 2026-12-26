import { Link } from "react-router-dom";
import Hero from "../components/Hero.jsx";
import StartHere from "../components/StartHere.jsx";
import Therapies from "../components/Therapies.jsx";
import Breathing from "../components/Breathing.jsx";
import WhyUs from "../components/WhyUs.jsx";
import Offers from "./Offers.jsx";
import BlogCard from "../components/BlogCard.jsx";
import { ClosingBand, TextLink } from "../components/ui.jsx";
import blogs from "../data/blogData.js";

import outdoors from "../assets/img/session-outdoors.webp";
import group from "../assets/img/community-group.webp";
import talk from "../assets/img/workshop-talk.webp";

export default function Home() {
    return (
        <>
            <Hero />
            <StartHere />
            <Therapies />

            <section className="on-dark bg-teal">
                <div className="wrap band grid lg:grid-cols-2 gap-10 items-center">
                    <div>
                        <h2>Feeling anxious? Try this one-minute breathing exercise</h2>
                        <p className="lead mt-4">
                            Box breathing is a simple way to steady your body when anxiety makes
                            everything feel fast. Follow the circle for four rounds.
                        </p>
                        <Link to="/blogs/box-breathing" className="inline-block py-2 mt-3 font-semibold text-white underline underline-offset-4 decoration-marigold decoration-2">
                            How box breathing works
                        </Link>
                    </div>
                    <Breathing />
                </div>
            </section>

            <WhyUs />

            <section className="wrap band">
                <div className="grid lg:grid-cols-[1fr_1.5fr] gap-10 lg:gap-14 items-center">
                    <div>
                        <h2>Mental health workshops across Mumbai</h2>
                        <p className="lead mt-4">
                            Mindopiia runs workshops for schools, colleges, corporate teams,
                            communities and parents, on emotional wellbeing, confidence,
                            communication and mental health awareness.
                        </p>
                        <div className="mt-4 flex flex-col items-start">
                            <TextLink to="/workshops">See the workshops</TextLink>
                            <TextLink to="/volunteer">Volunteer with us</TextLink>
                        </div>
                    </div>
                    <div className="grid grid-cols-[0.8fr_1.2fr] grid-rows-2 gap-3 h-[380px] sm:h-[520px]">
                        <img src={outdoors} alt="Nisha Shah speaking to a seated group of young people" loading="lazy" className="row-span-2 w-full h-full object-cover object-[45%_70%] rounded-[24px]" />
                        <img src={group} alt="A large group photo after a community session" loading="lazy" className="w-full h-full object-cover rounded-[24px]" />
                        <img src={talk} alt="A workshop in progress with a seated audience" loading="lazy" className="w-full h-full object-cover object-[30%_50%] rounded-[24px]" />
                    </div>
                </div>
            </section>

            <section className="bg-teal-mist">
                <div className="wrap band">
                    <div className="grid lg:grid-cols-[1.3fr_1fr] gap-8 lg:gap-16 items-end">
                        <div>
                            <h2>Not sure how you’re doing? Take a self-test</h2>
                            <p className="lead mt-4">
                                Private self-tests for depression, anxiety, relationships, career clarity and
                                more. Each has 25 questions. Send us your code to talk through the result
                                with a psychologist.
                            </p>
                        </div>
                        <Link to="/assessment" className="btn btn-main lg:justify-self-end">Take a self-test</Link>
                    </div>
                </div>
            </section>

            <Offers />

            <section className="wrap pb-[clamp(56px,8vw,104px)]">
                <h2>Simple techniques for anxiety and stress</h2>
                <div className="scroller !gap-5 lg:!gap-6 mt-8 -mx-5 px-5 sm:mx-0 sm:px-0 snap-x">
                    {[2, 5, 6, 7].map((i) => (
                        <div key={blogs[i].slug} className="w-[68vw] sm:w-[280px] lg:w-auto lg:!flex-1 snap-center">
                            <BlogCard blog={blogs[i]} />
                        </div>
                    ))}
                </div>
                <div className="mt-5"><TextLink to="/blogs">Read all the blogs</TextLink></div>
            </section>

            <ClosingBand title="Talk to a psychologist in Mumbai or online">
                Support is one message away. Tell us a little about what’s going on. We’ll guide you through timing and availability.
            </ClosingBand>
        </>
    );
}
