/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		extend: {
			colors: {
				base: 'var(--color-base)',
				surface: 'var(--color-surface)',
				'surface-elevated': 'var(--color-surface-elevated)',
				light: 'var(--color-light)',
				'light-tint': 'var(--color-light-tint)',
				accent: 'var(--color-accent)',
				secondary: 'var(--color-secondary)',
				highlight: 'var(--color-highlight)',
				moonlight: 'var(--color-moonlight)',
				primary: 'var(--color-primary)',
				'primary-muted': 'var(--color-primary-muted)',
				'text-secondary': 'var(--color-text-secondary)',
				'text-dark': 'var(--color-text-dark)',
				glow: 'var(--color-glow)',
				'glow-purple': 'var(--color-glow-purple)',
			},
			fontFamily: {
				title: 'var(--font-title)',
				body: 'var(--font-body)',
			},
			borderColor: {
				DEFAULT: 'var(--color-border)',
			},
			letterSpacing: {
				'wide': '0.025em',
				'wider': '0.05em',
			},
		},
	},
	plugins: [],
}
