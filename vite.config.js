import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { existsSync } from 'node:fs';

export default defineConfig({
  plugins: [react()],
  define: { 'import.meta.env.VITE_BOING_VIDEO_AVAILABLE': JSON.stringify(existsSync(new URL('./public/img/work/boing/boing-gameplay.mp4', import.meta.url))) },
});
