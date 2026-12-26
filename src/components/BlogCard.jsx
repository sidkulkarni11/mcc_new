import { Link } from "react-router-dom";

export default function BlogCard({ blog, heading = "h3" }) {
    const H = heading;

    return (
        <Link to={`/blogs/${blog.slug}`} className="group block">
            <img
                src={blog.img}
                alt=""
                width="800"
                height="800"
                loading="lazy"
                className="w-full aspect-square object-cover rounded-[22px] border border-line"
            />
            <H className="mt-4 !text-[1.3rem] !leading-tight group-hover:underline underline-offset-4 decoration-marigold decoration-2">{blog.title}</H>
            <p className="text-muted mt-1.5 text-base">{blog.desc}</p>
        </Link>
    );
}
