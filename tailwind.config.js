var config = {
    darkMode: ["class"],
    content: ["./index.html", "./src/**/*.{ts,tsx}"],
    theme: {
        extend: {
            colors: {
                canvas: "hsl(var(--canvas))",
                panel: "hsl(var(--panel))",
                surface: "hsl(var(--surface))",
                ink: "hsl(var(--ink))",
                muted: "hsl(var(--muted))",
                accent: "hsl(var(--accent))",
                success: "hsl(var(--success))",
                danger: "hsl(var(--danger))",
                ring: "hsl(var(--ring))"
            },
            boxShadow: {
                glass: "0 20px 60px -20px rgba(15, 23, 42, 0.35)",
                card: "0 24px 40px -24px rgba(15, 23, 42, 0.4)"
            },
            backgroundImage: {
                "aurora-light": "radial-gradient(circle at top left, rgba(249, 115, 22, 0.25), transparent 35%), radial-gradient(circle at top right, rgba(14, 165, 233, 0.18), transparent 28%), linear-gradient(180deg, rgba(255,255,255,0.94) 0%, rgba(244,247,251,0.98) 100%)",
                "aurora-dark": "radial-gradient(circle at top left, rgba(251, 146, 60, 0.18), transparent 30%), radial-gradient(circle at top right, rgba(56, 189, 248, 0.16), transparent 30%), linear-gradient(180deg, rgba(7, 12, 22, 0.96) 0%, rgba(11, 18, 32, 1) 100%)"
            },
            borderRadius: {
                xl2: "1.5rem"
            },
            fontFamily: {
                sans: ["Manrope", "system-ui", "sans-serif"],
                display: ["Sora", "Manrope", "sans-serif"]
            }
        }
    },
    plugins: []
};
export default config;
