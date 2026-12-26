import { CallButton, WhatsAppButton } from "./ui.jsx";

/* Booking buttons that stay within thumb reach on phones. */
export default function BookBar() {
    return (
        <>
            <div className="h-[76px] bg-teal-deep lg:hidden" aria-hidden="true" />
            <div
                className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-line px-4 pt-2.5 grid grid-cols-[1.7fr_1fr] gap-2.5"
                style={{ paddingBottom: "max(10px, env(safe-area-inset-bottom))" }}
            >
                <WhatsAppButton className="!px-3">Book on WhatsApp</WhatsAppButton>
                <CallButton className="!px-3">Call</CallButton>
            </div>
        </>
    );
}
