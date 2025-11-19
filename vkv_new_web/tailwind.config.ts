import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // AeroLight / SolarTech color palette
        'background-main': '#FAFBFD',
        'background-light': '#F2F4F7',
        'background-lighter': '#F7F8FA',
        'text-primary': '#1E2328',
        'text-secondary': '#6A7280',
        'text-muted': '#9AA3AB',
        'border': '#E5E9EF',
        'border-metallic': '#C7CCD1',
        'accent-primary': '#66C84E',
        'accent-error': '#E5484D',
        'accent-success': '#22C55E',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        container: '1320px',
      },
    },
  },
  plugins: [],
};

export default config;

