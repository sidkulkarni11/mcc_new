import portrait from "../assets/img/nisha-portrait.webp";
import { CallButton, Thread, WhatsAppButton } from "./ui.jsx";

export default function Hero() {
    return (
        <section className="bg-blush relative overflow-hidden">
            <div className="wrap relative grid lg:grid-cols-[1.12fr_0.88fr] lg:gap-10 lg:min-h-[620px]">
                <div className="pt-9 sm:pt-14 lg:pt-12 lg:pb-6 lg:self-center">
                    <h1>Talk it through with a psychologist in Mumbai</h1>
                    <p className="lead mt-5 !text-ink/80">
                        Nisha Shah offers confidential counselling for adults, couples, teens and
                        children, at our centre in Dahisar West and online.
                    </p>
                    <div className="mt-7 grid grid-cols-[1.7fr_1fr] sm:flex gap-3">
                        <WhatsAppButton className="!px-4 sm:!px-7">Book a session</WhatsAppButton>
                        <CallButton className="!px-4 sm:!px-7">Call</CallButton>
                    </div>
                    <p className="mt-5 font-medium">
                        12+ years of experience. Rated 4.8 out of 5 on Google.
                    </p>
                    {/* The line has its own space below the text, so it can't run over it. */}
                    <div className="hidden lg:block relative h-[165px] mt-5" aria-hidden="true">
                        <Thread draw color="#0F4C5C" width={3.5} className="absolute top-0 -left-4 !w-[1060px] max-w-none pointer-events-none" />
                    </div>
                </div>

                <div className="relative mt-8 lg:mt-0 lg:self-end">
                    <img
                        src={portrait}
                        alt="Nisha Shah seated at the desk in the counselling room"
                        width="810"
                        height="964"
                        fetchPriority="high"
                        className="relative z-10 w-full max-w-[470px] mx-auto lg:mr-0 h-[380px] sm:h-[480px] lg:h-[570px] object-cover object-[50%_20%] rounded-t-[999px]"
                    />
                </div>
            </div>
        </section>
    );
}
