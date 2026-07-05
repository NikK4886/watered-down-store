import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Relative paths make the production build work from a GitHub Pages subfolder.
  base: './',
});
