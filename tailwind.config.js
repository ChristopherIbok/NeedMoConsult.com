/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: ["class"],
    content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
  theme: {
  	extend: {
            fontFamily: {
                sans: ['Figtree', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'Noto Sans', 'sans-serif'],
            },
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		},
  		colors: {
  			/* NeedMo brand. The values live in src/index.css */
  			'brand': 'rgb(var(--brand) / <alpha-value>)',
  			'brand-hover': 'rgb(var(--brand-hover) / <alpha-value>)',
  			'onbrand': 'rgb(var(--onbrand) / <alpha-value>)',
  			'panel': 'rgb(var(--panel) / <alpha-value>)',
  			'panel-hover': 'rgb(var(--panel-hover) / <alpha-value>)',
  			'night': 'rgb(var(--night) / <alpha-value>)',
  			'night-2': 'rgb(var(--night-2) / <alpha-value>)',
  			'night-3': 'rgb(var(--night-3) / <alpha-value>)',
  			'ink': 'rgb(var(--ink) / <alpha-value>)',
  			'ink-soft': 'rgb(var(--ink-soft) / <alpha-value>)',
  			'ink-mute': 'rgb(var(--ink-mute) / <alpha-value>)',
  			'sand': 'rgb(var(--sand) / <alpha-value>)',
  			'sand-light': 'rgb(var(--sand-light) / <alpha-value>)',
  			'sand-line': 'rgb(var(--sand-line) / <alpha-value>)',
  			neutral: {"50": "#FBF7EE", "100": "#F6EFDF", "200": "#EDE2CB", "300": "#DCCDB0", "400": "rgb(var(--n-400) / <alpha-value>)", "500": "rgb(var(--n-500) / <alpha-value>)", "600": "#6A5946", "700": "#614833", "800": "#4A3526", "900": "#3A281B", "950": "#2E1F14"},
  			background: 'hsl(var(--background))',
  			foreground: 'hsl(var(--foreground))',
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			primary: {
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			accent: {
  				DEFAULT: 'hsl(var(--accent))',
  				foreground: 'hsl(var(--accent-foreground))'
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))'
  			},
  			border: 'hsl(var(--border))',
  			input: 'hsl(var(--input))',
  			ring: 'hsl(var(--ring))',
  			chart: {
  				'1': 'hsl(var(--chart-1))',
  				'2': 'hsl(var(--chart-2))',
  				'3': 'hsl(var(--chart-3))',
  				'4': 'hsl(var(--chart-4))',
  				'5': 'hsl(var(--chart-5))'
  			},
  			sidebar: {
  				DEFAULT: 'hsl(var(--sidebar-background))',
  				foreground: 'hsl(var(--sidebar-foreground))',
  				primary: 'hsl(var(--sidebar-primary))',
  				'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
  				accent: 'hsl(var(--sidebar-accent))',
  				'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
  				border: 'hsl(var(--sidebar-border))',
  				ring: 'hsl(var(--sidebar-ring))'
  			}
  		},
  		keyframes: {
  			'accordion-down': {
  				from: {
  					height: '0'
  				},
  				to: {
  					height: 'var(--radix-accordion-content-height)'
  				}
  			},
  			'accordion-up': {
  				from: {
  					height: 'var(--radix-accordion-content-height)'
  				},
  				to: {
  					height: '0'
  				}
  			}
  		},
  		animation: {
  			'accordion-down': 'accordion-down 0.2s ease-out',
  			'accordion-up': 'accordion-up 0.2s ease-out'
  		}
  	}
  },
  plugins: [require("tailwindcss-animate")],
}