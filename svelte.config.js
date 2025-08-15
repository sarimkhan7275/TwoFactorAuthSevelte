import { vitePreprocess } from '@sveltejs/vite-plugin-svelte'

/** @type {import("@sveltejs/vite-plugin-svelte").SvelteConfig} */
export default {
  // Consult https://svelte.dev/docs#compile-time-svelte-preprocess
  // for more information about preprocessors
  preprocess: vitePreprocess(),
}


    // svelte.config.js
    // import preprocess from 'svelte-preprocess';
    // import tailwindcss from 'tailwindcss';
    // import autoprefixer from 'autoprefixer';

    // const config = {
    //   preprocess: preprocess({
    //     postcss: {
    //       plugins: [
    //         tailwindcss,
    //         autoprefixer,
    //       ],
    //     },
    //   }),
    //   // ... other SvelteKit config
    // };

    // export default config;