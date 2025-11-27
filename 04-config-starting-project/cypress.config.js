import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:5173/',
    setupNodeEvents(on, config) {
      // implement node event listeners here
      on('task', {
        seedDatabase(filename) {
          // run some code outside the browser when listner called
          // e.g. edit a file her
          return filename;
        }
      });
    },
  },
});
