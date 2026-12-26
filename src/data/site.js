/* One place for contact details and links used across the site. */
export const SITE = {
    name: "Mindopiia Counselling Centre",
    whatsapp: "917977482411",
    phones: [
        { label: "+91 79774 82411", href: "tel:+917977482411" },
        { label: "+91 97738 42512", href: "tel:+919773842512" },
    ],
    email: "mindopiapsychologist@gmail.com",
    googleReviews: "https://share.google/0Dn3tY3siaBiGYuht",
    social: {
        centre: "https://www.instagram.com/mindopiiacounsellingcentre",
        nisha: "https://www.instagram.com/mindopiia_psychologist",
        facebook: "https://www.facebook.com/mindopiiacounsellingcentre/",
    },
};

export const wa = (message) =>
    `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;

export const BOOK_MESSAGE =
    "Hello, I would like to book a therapy appointment with Mindopiia.";

/* Free, 24x7 support in India. Shown wherever someone may need urgent help. */
export const HELPLINES = [
    { name: "Tele MANAS", number: "14416", note: "free mental health support, 24x7" },
    { name: "Emergency", number: "112", note: "if you or someone else is in danger" },
];
