import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Theme-aware (react to data-theme via CSS variables)
        background: "var(--background)",
        surface:    "var(--surface)",
        card:       "var(--card)",
        "card-hover": "var(--card-hover)",
        steel:      "var(--steel)",
        foreground: "var(--foreground)",
        muted:      "var(--muted)",
        // Fixed accent palette (identical in both themes)
        offwhite:   "#FDFAF1",
        cream:    { DEFAULT: "#FDFAF1", dark: "#F5EDD8" },
        peach:    { DEFAULT: "#FADFD2", dark: "#F0C4AD" },
        mint:     { DEFAULT: "#C6DECF", dark: "#9FC5B2" },
        lavsoft:  { DEFAULT: "#DEBEEF", dark: "#C49EDF" },
        purple:   { DEFAULT: "#59529C", light: "#7B74BE", dark: "#3E3878" },
        navy:     { DEFAULT: "#02273A", light: "#073348" },
      },
      fontFamily: {
        heading: ["var(--font-bebas)", "sans-serif"],
        body:    ["var(--font-dm-sans)", "sans-serif"],
      },
      borderRadius: {
        btn: "10px",
        "btn-lg": "14px",
        card: "16px",
      },
      boxShadow: {
        "btn-3d":       "0 6px 0 #3E3878, 0 8px 16px rgba(2,39,58,0.5)",
        "btn-3d-hover": "0 3px 0 #3E3878, 0 5px 10px rgba(2,39,58,0.4)",
        "card-glow": "0 0 40px rgba(89,82,156,0.15), 0 0 80px rgba(89,82,156,0.05)",
        "peach-glow": "0 0 30px rgba(250,223,210,0.15)",
        "mint-glow":  "0 0 30px rgba(198,222,207,0.12)",
      },
      animation: {
        "dash-move":   "dash 3s linear infinite",
        "float-up":    "floatUp 0.6s ease-out forwards",
        grain:         "grain 8s steps(10) infinite",
        "slow-spin":   "spin 20s linear infinite",
        "glow-pulse":  "glowPulse 2s ease-in-out infinite",
        "scroll-left": "scrollLeft 30s linear infinite",
        "gradient-shift": "gradientShift 6s ease infinite",
      },
      keyframes: {
        dash: {
          "0%":   { strokeDashoffset: "1000" },
          "100%": { strokeDashoffset: "0" },
        },
        floatUp: {
          "0%":   { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        grain: {
          "0%, 100%": { transform: "translate(0, 0)" },
          "10%": { transform: "translate(-2%, -3%)" },
          "20%": { transform: "translate(3%, 2%)" },
          "30%": { transform: "translate(-1%, 4%)" },
          "40%": { transform: "translate(4%, -1%)" },
          "50%": { transform: "translate(-3%, 3%)" },
          "60%": { transform: "translate(2%, -4%)" },
          "70%": { transform: "translate(-4%, 2%)" },
          "80%": { transform: "translate(3%, -2%)" },
          "90%": { transform: "translate(-2%, 4%)" },
        },
        glowPulse: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(222,190,239,0.2)" },
          "50%":       { boxShadow: "0 0 50px rgba(222,190,239,0.45)" },
        },
        scrollLeft: {
          "0%":   { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        gradientShift: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%":      { backgroundPosition: "100% 50%" },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "brand-gradient": "linear-gradient(135deg, #FDFAF1 0%, #FADFD2 25%, #C6DECF 50%, #DEBEEF 70%, #59529C 85%, #02273A 100%)",
        "brand-soft": "linear-gradient(135deg, #FADFD2 0%, #DEBEEF 50%, #59529C 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
