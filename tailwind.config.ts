import type { Config } from "tailwindcss";
import { heroui } from "@heroui/react";

const config: Config = {
	content: [
		"./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/components/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/app/**/*.{js,ts,jsx,tsx,mdx}",
		// Updated to heroui path
		"./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}",
	],
	theme: {
		extend: {
			fontFamily: {
				sans:    ["'Inter'", "ui-sans-serif", "system-ui", "sans-serif"],
				inter:   ["'Inter'", "sans-serif"],
				poppins: ["'Inter'", "sans-serif"],
				luxury:  ["'Inter'", "sans-serif"],
				elegant: ["'Inter'", "sans-serif"],
			},
			colors: {
				transparent: "transparent",
				current: "currentColor",

				/* ========== SterlingByte Technologies Limited Brand Foundation ========== */
				// The deep navy blue seen in the "Maintenance" banner
				brand: {
					navy: "#002D5B",
					blue: "#004B93", // Standard blue for buttons/icons
					light: "#E6F0F9", // Light blue for hover states/bg
				},

				background: "#FFFFFF", // Main site background
				surface: "#FFFFFF", // Product cards
				panel: "#FDFBFA", // The soft off-white/beige "Services" section
				dark: "#0A0A0A", // For high-contrast text and footers

				shop: {
					DEFAULT: "#4A4743",
					dark: "#2e2c2a",
					light: "#ebebea",
				},

				primary: {
					100: "#4A4743",
					200: "#3a3836",
					300: "#2e2c2a",
					400: "#222120",
					DEFAULT: "#4A4743",
				},

				// Tech-focused Grays
				gray: {
					50: "#F9FAFB",
					100: "#F3F4F6",
					200: "#E5E7EB",
					300: "#D1D5DB",
					400: "#9CA3AF",
					500: "#6B7280",
					600: "#4B5563",
					700: "#374151",
					800: "#1F2937",
					900: "#111827",
				},

				// Standard E-commerce feedback colors
				success: {
					light: "#E6F9F0",
					DEFAULT: "#10B981",
					dark: "#059669",
				},
				danger: {
					light: "#FEF2F2",
					DEFAULT: "#EF4444",
					dark: "#DC2626",
				},

				// Luxury design accents
				luxury: {
					gold: "#D4AF37",
					cream: "#F5F1E8",
					charcoal: "#2B2B2B",
					sage: "#8B9E83",
				},

				// Accents
				accent: "#4A4743",
				price: "#1a1a1a", // Dark for price text
				whatsapp: "#25D366",
			},

			/* ========== Luxury Design Enhancements ========== */
			boxShadow: {
				"elevation-1": "0 2px 4px rgba(0, 0, 0, 0.04)",
				"elevation-2": "0 4px 8px rgba(0, 0, 0, 0.06)",
				"elevation-3": "0 8px 16px rgba(0, 0, 0, 0.08)",
				"elevation-4": "0 12px 24px rgba(0, 0, 0, 0.1)",
				"elevation-luxury": "0 20px 40px rgba(0, 0, 0, 0.12)",
				"card-hover": "0 16px 32px rgba(0, 0, 0, 0.15)",
				"luxury-glow": "0 0 40px rgba(212, 175, 55, 0.1)",
			},

			borderRadius: {
				sm: "4px",
				base: "8px",
				lg: "12px",
				xl: "16px",
				"2xl": "20px",
				luxury: "24px",
			},

			spacing: {
				...require("tailwindcss/defaultTheme").spacing,
				"12.5": "3.125rem",
				"15": "3.75rem",
				"17": "4.25rem",
				"18": "4.5rem",
				"22": "5.5rem",
			},

			fontSize: {
				"2xs": ["10px", { lineHeight: "14px" }],
				xs: ["12px", { lineHeight: "16px" }],
				sm: ["14px", { lineHeight: "20px" }],
				base: ["16px", { lineHeight: "24px" }],
				lg: ["18px", { lineHeight: "28px" }],
				xl: ["20px", { lineHeight: "30px" }],
				"2xl": ["24px", { lineHeight: "32px" }],
				"3xl": ["30px", { lineHeight: "36px" }],
				"4xl": ["36px", { lineHeight: "44px" }],
				"5xl": ["48px", { lineHeight: "52px" }],
				"6xl": ["60px", { lineHeight: "68px" }],
				luxury: ["64px", { lineHeight: "72px" }],
			},

			letterSpacing: {
				luxury: "0.05em",
				elegant: "0.02em",
			},

			animation: {
				"spin-slow": "spin 8s linear infinite",
				"fade-in": "fadeIn 0.5s ease-in-out",
				"slide-in-top": "slideInTop 0.3s ease-out",
				"slide-in-left": "slideInLeft 0.3s ease-out",
				"scale-in": "scaleIn 0.2s ease-out",
				"shimmer": "shimmer 2s infinite",
			},

			keyframes: {
				fadeIn: {
					"0%": { opacity: "0" },
					"100%": { opacity: "1" },
				},
				slideInTop: {
					"0%": { transform: "translateY(-10px)", opacity: "0" },
					"100%": { transform: "translateY(0)", opacity: "1" },
				},
				slideInLeft: {
					"0%": { transform: "translateX(-10px)", opacity: "0" },
					"100%": { transform: "translateX(0)", opacity: "1" },
				},
				scaleIn: {
					"0%": { transform: "scale(0.95)", opacity: "0" },
					"100%": { transform: "scale(1)", opacity: "1" },
				},
				shimmer: {
					"0%": { backgroundPosition: "-1000px 0" },
					"100%": { backgroundPosition: "1000px 0" },
				},
			},

			transitionDuration: {
				"300": "300ms",
				"400": "400ms",
			},

			transitionTimingFunction: {
				"smooth": "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
				"ease-in-out-smooth": "cubic-bezier(0.4, 0, 0.2, 1)",
			},
		},
		screens: {
			xs: "400px",
			xmd: "800px",
			slg: "999px",
			...require("tailwindcss/defaultTheme").screens,
		},
	},
	darkMode: "class",
	plugins: [
		heroui({
			themes: {
				light: {
					colors: {
						primary: {
							DEFAULT: "#4A4743",
							foreground: "#FFFFFF",
						},
						focus: "#2e2c2a",
					},
				},
			},
		}),
	],
};
export default config;
