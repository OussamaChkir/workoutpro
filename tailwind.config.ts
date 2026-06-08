import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#0A0A0A",
        foreground: "#E8E0D0",
        card: "#111111",
        "card-foreground": "#E8E0D0",
        popover: "#111111",
        "popover-foreground": "#E8E0D0",
        primary: "#FF4D00",
        "primary-foreground": "#0A0A0A",
        secondary: "#1A1A1A",
        "secondary-foreground": "#E8E0D0",
        muted: "#1A1A1A",
        "muted-foreground": "#777777",
        accent: "#FF8800",
        "accent-foreground": "#0A0A0A",
        destructive: "#EF4444",
        "destructive-foreground": "#FFFFFF",
        border: "#242424",
        input: "#2A2A2A",
        ring: "#FF4D00",
        bluefit: "#0066FF",
        greenfit: "#22C55E",
        pinkfit: "#FF00AA",
      },
      borderRadius: {
        lg: "0.5rem",
        md: "0.375rem",
        sm: "0.25rem",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 28px rgb(255 77 0 / 18%)",
      },
    },
  },
  plugins: [],
};

export default config;
