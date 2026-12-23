import type { Config } from "tailwindcss";

// The tokens are hex, so opacity modifiers (bg-primary/80) need color-mix.
const color = (token: string) =>
  (({ opacityValue }: { opacityValue?: string }) =>
    !opacityValue || opacityValue.startsWith("var(")
      ? `var(--${token})`
      : `color-mix(in srgb, var(--${token}) calc(${opacityValue} * 100%), transparent)`) as unknown as string;

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        sans: ["IBM Plex Sans", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        mono: ["IBM Plex Mono", "ui-monospace", "Consolas", "monospace"],
      },
      // Brand guide scale: 13 (tags), 14, 16, 20, 24, 32 and 36 to 56 px
      fontSize: {
        xs: ["0.8125rem", "1.4"],
        sm: ["0.875rem", "1.6"],
        base: ["1rem", "1.6"],
        xl: ["1.25rem", "1.5"],
        "2xl": ["1.5rem", "1.25"],
        "3xl": ["2rem", "1.15"],
        "4xl": ["clamp(2.25rem, 1.5rem + 3vw, 3.5rem)", "1.15"],
      },
      colors: {
        border: color("border"),
        input: color("input"),
        ring: color("ring"),
        background: color("background"),
        foreground: color("foreground"),
        primary: {
          DEFAULT: color("primary"),
          hover: color("primary-hover"),
          foreground: color("primary-foreground"),
        },
        secondary: {
          DEFAULT: color("secondary"),
          foreground: color("secondary-foreground"),
        },
        destructive: {
          DEFAULT: color("destructive"),
          foreground: color("destructive-foreground"),
        },
        muted: {
          DEFAULT: color("muted"),
          foreground: color("muted-foreground"),
        },
        accent: {
          DEFAULT: color("accent"),
          foreground: color("accent-foreground"),
        },
        popover: {
          DEFAULT: color("popover"),
          foreground: color("popover-foreground"),
        },
        card: {
          DEFAULT: color("card"),
          foreground: color("card-foreground"),
        },
        link: color("link"),
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
} satisfies Config;
