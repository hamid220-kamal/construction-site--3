import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        about: resolve(__dirname, 'about.html'),
        contact: resolve(__dirname, 'contact.html'),
        portfolio: resolve(__dirname, 'portfolio.html'),
        residential: resolve(__dirname, 'residential.html'),
        commercial: resolve(__dirname, 'commercial.html'),
        architecture: resolve(__dirname, 'architecture.html'),
        interiors: resolve(__dirname, 'interiors.html'),
        pmc: resolve(__dirname, 'pmc.html'),
      }
    }
  }
});
