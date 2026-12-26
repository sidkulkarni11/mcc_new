import { Star } from "lucide-react";
import { ClosingBand, PageHead } from "../components/ui.jsx";
import { SITE } from "../data/site.js";

const RATING = 4.8;
const PLACE_ID = "ChIJ_40P7jyx5zsR0pXOvYvpTGg";
const WRITE_URL = `https://search.google.com/local/writereview?placeid=${PLACE_ID}`;
const MAP_URL = `https://www.google.com/maps?q=${encodeURIComponent("MINDOPIIA Dahisar West Mumbai")}&output=embed`;

export default function Reviews() {
    return (
        <>
            <PageHead title="Reviews of our counselling centre">
                Genuine feedback shared by people who trusted us with their mental wellbeing.
            </PageHead>
            <section className="wrap band grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                <div>
                    <p className="font-display font-bold text-teal leading-none text-[clamp(6rem,4rem+9vw,11rem)]">{RATING}</p>
                    <div className="flex gap-1.5 mt-3" role="img" aria-label={`${RATING} out of 5 stars`}>
                        {[1, 2, 3, 4, 5].map((n) => <Star key={n} size={32} className="text-marigold" fill="currentColor" strokeWidth={0} />)}
                    </div>
                    <p className="lead mt-4">out of 5 on Google</p>
                </div>
                <div>
                    <h2>Why Google reviews?</h2>
                    <p className="lead mt-4">
                        Google reviews are public, unedited and transparent. They help future clients
                        make informed decisions while allowing us to grow responsibly and ethically.
                    </p>
                    <div className="mt-7 flex flex-col sm:flex-row gap-3">
                        <a href={SITE.googleReviews} target="_blank" rel="noopener noreferrer" className="btn btn-main">Read Google reviews</a>
                        <a href={WRITE_URL} target="_blank" rel="noopener noreferrer" className="btn btn-soft">Write a review</a>
                    </div>
                </div>
            </section>
            <section className="bg-teal-mist">
                <div className="wrap band grid lg:grid-cols-[0.8fr_1.2fr] gap-8 lg:gap-14 items-center">
                    <div>
                        <h2>Visit us in Dahisar West</h2>
                        <p className="lead mt-4">
                            Our counselling space in Dahisar West, Mumbai is designed to feel safe, calm and welcoming.
                        </p>
                    </div>
                    <iframe title="Map showing Mindopiia in Dahisar West, Mumbai" src={MAP_URL} loading="lazy" className="w-full h-[340px] lg:h-[420px] rounded-[24px] border-0 bg-white" />
                </div>
            </section>
            <ClosingBand title="Ready to talk to someone?">Message us and we’ll find a time that works for you.</ClosingBand>
        </>
    );
}
