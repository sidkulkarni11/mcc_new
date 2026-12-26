export default {
    content: ["./index.html", "./src/**/*.{js,jsx}"],
    theme: {
        extend: {
            colors: {
                ink: "#10313B",
                muted: "#48626C",
                teal: { DEFAULT: "#0F4C5C", deep: "#0B3743", mist: "#E3EFF1" },
                blush: { DEFAULT: "#F8D5CF", soft: "#FDF0ED" },
                marigold: "#F6B23C",
                line: "#D3DEE1",
            },
            fontFamily: {
                display: ['"Anek Latin"', "system-ui", "sans-serif"],
                sans: ["Figtree", "system-ui", "sans-serif"],
            },
        },
    },
    plugins: [],
};
