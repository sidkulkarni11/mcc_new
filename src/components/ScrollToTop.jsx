import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/* Starts each page at the top, or at the section named after # in the link. */
export default function ScrollToTop() {
    const { pathname, hash } = useLocation();

    useEffect(() => {
        if (!hash) {
            window.scrollTo(0, 0);
            return;
        }
        // Pages load on demand, so the section can appear a moment later.
        let tries = 0;
        let timer;
        const find = () => {
            const target = document.getElementById(hash.slice(1));
            if (target) {
                target.scrollIntoView();
                // Settle again once the fonts are in, as text height can change.
                document.fonts?.ready.then(() => target.scrollIntoView());
            }
            else if (tries++ < 20) timer = setTimeout(find, 50);
        };
        find();
        return () => clearTimeout(timer);
    }, [pathname, hash]);

    return null;
}
