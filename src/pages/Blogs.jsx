import BlogCard from "../components/BlogCard.jsx";
import { PageHead } from "../components/ui.jsx";
import blogs from "../data/blogData.js";

export default function Blogs() {
    return (
        <>
            <PageHead title="Techniques to calm anxiety and stress">
                Evidence-based mental health techniques for everyday use, from breathing exercises to grounding.
            </PageHead>
            <section className="wrap band grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                {blogs.map((blog) => <BlogCard key={blog.slug} blog={blog} heading="h2" />)}
            </section>
        </>
    );
}
