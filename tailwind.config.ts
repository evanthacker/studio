import type {Config} from 'tailwindcss';

export default {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        // Main Font: Poppins
        headline: ['Poppins', 'sans-serif'],
        // Secondary Font: Open Sans / Roboto
        body: ['Open Sans', 'Roboto', 'sans-serif'],
        code: ['monospace'],
      },
      colors: {
        // --- BRAND COLORS (Updated for IRIS Dashboard) ---
        // Primary: Institutional Deep Blue (Header, Sidebar Top, Buttons)
        primary: {
          DEFAULT: '#134470', // IRIS Deep Blue
          foreground: 'hsl(var(--primary-foreground))',
        },
        // Secondary: Light Accent Blue/Gray (Active Link Background)
        secondary: {
          DEFAULT: '#E6EDF3', // Light Background for active states/interaction
          foreground: 'hsl(var(--secondary-foreground))',
        },
        // Accent: Neutral Medium Gray (Borders, Muted Text, Divider lines)
        accent: {
          DEFAULT: '#A1A9B3', // Muted Gray for UI elements (closer to light border color)
          foreground: 'hsl(var(--accent-foreground))',
        },
        // NOTE: The 'dark-brand' utility was removed as it used a transparent gray and was redundant.
        // --- EXISTING COLORS (using CSS variables) ---
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        chart: {
          '1': 'hsl(var(--chart-1))',
          '2': 'hsl(var(--chart-2))',
          '3': 'hsl(var(--chart-3))',
          '4': 'hsl(var(--chart-4))',
          '5': 'hsl(var(--chart-5))',
        },
        sidebar: {
          // Background of the link section (white/light gray)
          DEFAULT: 'hsl(var(--sidebar-background))',
          // Text color for non-active links (dark text)
          foreground: 'hsl(var(--sidebar-foreground))',
          // IRIS Deep Blue for the logo/header block
          primary: '#134470',
          'primary-foreground': '#ffffff',
          // Light Blue/Gray for active link background/hover
          accent: '#E6EDF3',
          // IRIS Deep Blue text for active link
          'accent-foreground': '#134470',
          border: 'hsl(var(--sidebar-border))',
          ring: 'hsl(var(--sidebar-ring))',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        'accordion-down': {
          from: {
            height: '0',
          },
          to: {
            height: 'var(--radix-accordion-content-height)',
          },
        },
        'accordion-up': {
          from: {
            height: 'var(--radix-accordion-content-height)',
          },
          to: {
            height: '0',
          },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
} satisfies Config;
