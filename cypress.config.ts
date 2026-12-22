import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    baseUrl: 'https://bugbank.netlify.app',
    viewportWidth: 1280,
    viewportHeight: 800,
    experimentalRunAllSpecs: true,
    setupNodeEvents(_on, _config) {
      // implement node event listeners here
    },
  },
});
