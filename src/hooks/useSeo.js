import { useEffect } from "react";
import { DOMAIN, SEO } from "../data/seo.js";

/* Sets the title, description and search tags when the page changes. */
export function useSeo(pathname) {
    useEffect(() => {
        const path = pathname.replace(/\/+$/, "") || "/";
        const page = SEO[path];
        const [title, description] = page ?? ["Mindopiia Counselling Centre", ""];
        const set = (selector, attr, value) => document.querySelector(selector)?.setAttribute(attr, value);

        document.title = title;
        set('meta[name="robots"]', "content", page ? "index, follow" : "noindex, nofollow");
        set('link[rel="canonical"]', "href", DOMAIN + path);
        set('meta[property="og:url"]', "content", DOMAIN + path);
        set('meta[property="og:title"]', "content", title);
        if (description) {
            set('meta[name="description"]', "content", description);
            set('meta[property="og:description"]', "content", description);
        }
    }, [pathname]);
}
