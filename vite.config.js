import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Served from the root of https://kapod.show (Azure Static Web Apps).
export default defineConfig({
  base: '/',
  plugins: [react()],
});
