import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Relative asset URLs, so dist/ works from any path (GitHub Pages project
  // sites, claude.ai artifacts, a plain folder).
  base: './',
});
