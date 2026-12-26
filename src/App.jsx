import { lazy, Suspense } from "react";
import { Link, Route, Routes, useLocation } from "react-router-dom";

/* ---------------- LAYOUT ---------------- */
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import BookBar from "./components/BookBar.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";

import { useSeo } from "./hooks/useSeo.js";

/* ---------------- PAGES ---------------- */
import Home from "./pages/Home.jsx";

const About = lazy(() => import("./pages/About.jsx"));
const Services = lazy(() => import("./pages/Services.jsx"));
const Approaches = lazy(() => import("./pages/Approaches.jsx"));
const CareerCounselling = lazy(() => import("./pages/CareerCounselling.jsx"));
const Reviews = lazy(() => import("./pages/Reviews.jsx"));
const Volunteer = lazy(() => import("./pages/Volunteer.jsx"));
const FAQ = lazy(() => import("./pages/FAQ.jsx"));
const Workshops = lazy(() => import("./pages/Workshops.jsx"));
const Careers = lazy(() => import("./pages/Careers.jsx"));
const Blogs = lazy(() => import("./pages/Blogs.jsx"));
const BlogDetails = lazy(() => import("./pages/BlogDetails.jsx"));
const DigitalProducts = lazy(() => import("./pages/DigitalProducts.jsx"));
const Competitions = lazy(() => import("./pages/Competitions.jsx"));
const Assessment = lazy(() => import("./pages/Assessment.jsx"));
const BecomeCounsellor = lazy(() => import("./pages/BecomeCounsellor.jsx"));
const AdminDecoder = lazy(() => import("./pages/AdminDecoder.jsx"));

/* Pages where the phone booking bar would get in the way. */
const NO_BOOK_BAR = ["/assessment", "/admindecoder"];

export default function App() {
    const { pathname } = useLocation();
    useSeo(pathname);

    return (
        <>
            <ScrollToTop />
            <Navbar />
            <main id="main">
                <Suspense fallback={<div className="min-h-screen bg-blush" />}>
                    <Routes>
                        <Route path="/" element={<Home />} />

                        <Route path="/about" element={<About />} />
                        <Route path="/services" element={<Services />} />
                        <Route path="/approaches" element={<Approaches />} />
                        <Route path="/career-counselling" element={<CareerCounselling />} />
                        <Route path="/reviews" element={<Reviews />} />
                        <Route path="/faq" element={<FAQ />} />

                        <Route path="/assessment" element={<Assessment />} />
                        <Route path="/blogs" element={<Blogs />} />
                        <Route path="/blogs/:slug" element={<BlogDetails />} />
                        <Route path="/digital-products" element={<DigitalProducts />} />
                        <Route path="/workshops" element={<Workshops />} />
                        <Route path="/events" element={<Competitions />} />

                        <Route path="/become-counsellor" element={<BecomeCounsellor />} />
                        <Route path="/careers" element={<Careers />} />
                        <Route path="/volunteer" element={<Volunteer />} />

                        <Route path="/admindecoder" element={<AdminDecoder />} />
                        <Route path="*" element={<NotFound />} />
                    </Routes>
                </Suspense>
            </main>
            <Footer />
            {!NO_BOOK_BAR.includes(pathname) && <BookBar />}
        </>
    );
}

function NotFound() {
    return (
        <section className="bg-blush">
            <div className="wrap py-28">
                <h1>We couldn’t find that page</h1>
                <p className="lead mt-4">The link may be old or mistyped.</p>
                <Link to="/" className="btn btn-main mt-8">Go to the home page</Link>
            </div>
        </section>
    );
}
