import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// If deploying to GitHub Pages under a repo subpath, set base to "/your-repo-name/"
export default defineConfig({
  plugins: [react()],
  base: '/vibe-coding-practice/',
});
