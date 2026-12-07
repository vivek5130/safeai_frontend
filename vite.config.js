import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: { port: 5173 },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          charts: ['recharts'],
          calendar: ['react-day-picker', 'date-fns'],
          ui: ['@radix-ui/react-popover', '@radix-ui/react-select', 'lucide-react']
        }
      }
    }
  }
});
