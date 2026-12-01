import { defineConfig } from 'vitest/config'
import { sveltekit } from '@sveltejs/kit/vite'
import adapter from '@sveltejs/adapter-static'
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte'
import 'dotenv/config'

const isDev = process.argv.includes('dev')

export default defineConfig({
	plugins: [
		sveltekit({
			preprocess: vitePreprocess(),
			adapter: adapter(),
			embedded: true,
			paths: {
				base: isDev ? '' : process.env.BASE_PATH,
				assets: isDev ? '' : process.env.ASSETS_PATH,
			},
			compilerOptions: {
				customElement: !isDev,
				experimental: {
					async: true,
				},
			},
		}),
	],
	css: {
		preprocessorOptions: {
			scss: {
				api: 'modern',
			},
		},
	},
})
