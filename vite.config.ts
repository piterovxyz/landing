import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: ['test.piterov.xyz'],
  },
  preview: {
    allowedHosts: ['test.piterov.xyz'],
  },
});
