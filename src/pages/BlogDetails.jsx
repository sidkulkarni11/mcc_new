import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import BlogCard from "../components/BlogCard.jsx";
import Breathing from "../components/Breathing.jsx";
import { ClosingBand } from "../components/ui.jsx";
import blogs from "../data/blogData.js";

/* Turns the plain text in blogData.js into paragraphs and lists. */
function Content({ text }) {
    return text.trim().split(/\n\s*\n/).map((block, i) => {
        const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
        const lead = lines.length > 1 && lines[0].endsWith(":") ? lines.shift() : null;
        const numbered = lines.every((l) => /^\d+\.\s/.test(l));

        if (!lead && lines.length === 1) return <p key={i}>{lines[0]}</p>;

        const List = numbered ? "ol" : "ul";
        return (
            <div key={i}>
                {lead && <p className="font-semibold mb-3">{lead}</p>}
                <List className={`grid gap-3 rounded-[22px] bg-teal-mist p-6 sm:p-7 ${numbered ? "list-decimal pl-11 sm:pl-12 marker:font-bold marker:text-teal" : ""}`}>
                    {lines.map((l) => <li key={l}>{l.replace(/^\d+\.\s/, "")}</li>)}
                </List>
            </div>
        );
    });
}

export default function BlogDetails() {
    const { slug } = useParams();
    const blog = blogs.find((b) => b.slug === slug);
    if (!blog) {
        return (
            <section className="wrap py-28">
                <h1>We couldn’t find that blog</h1>
                <Link to="/blogs" className="btn btn-main mt-8">See all blogs</Link>
            </section>
        );
    }

    const at = blogs.indexOf(blog);
    const next = [1, 2, 3].map((n) => blogs[(at + n) % blogs.length]);

    return (
        <>
            <article>
                <header className="bg-blush">
                    <div className="wrap py-8 md:py-12 grid lg:grid-cols-[1.2fr_0.8fr] gap-8 lg:gap-14 items-center">
                        <div>
                            <Link to="/blogs" className="inline-flex items-center gap-2 py-2 font-semibold hover:underline underline-offset-4">
                                <ArrowLeft size={20} aria-hidden="true" /> All blogs
                            </Link>
                            <h1 className="mt-4">{blog.title}</h1>
                            <p className="lead mt-4 !text-ink/80">{blog.desc}</p>
                        </div>
                        <img src={blog.img} alt={`Summary card: ${blog.title}`} width="800" height="800" className="w-full max-w-[420px] mx-auto rounded-[24px]" />
                    </div>
                </header>
                <div className="wrap band !max-w-[760px] grid gap-6 text-[1.1rem] leading-[1.7]">
                    <Content text={blog.content} />
                </div>
                {slug === "box-breathing" && (
                    <section className="on-dark bg-teal">
                        <div className="wrap band grid gap-8 justify-items-center text-center">
                            <h2>Try it now</h2>
                            <Breathing />
                        </div>
                    </section>
                )}
            </article>
            <section className="wrap band">
                <h2>Read next</h2>
                <div className="mt-8 grid gap-x-7 gap-y-10 sm:grid-cols-3">
                    {next.map((b) => <BlogCard key={b.slug} blog={b} />)}
                </div>
            </section>
            <ClosingBand title="Want help putting this into practice?">
                Techniques help in the moment. Talking to a psychologist can help with what’s underneath.
            </ClosingBand>
        </>
    );
}
