import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react']
  },
  server: {
    hmr: {
      timeout: 5000
    },
    watch: {
      usePolling: true,
      interval: 1000
    },
    proxy: {
      '/api': {
        target: 'https://server.secrab.store/wp-json/wp/v2',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
        headers: {
          'Authorization': `Basic ${Buffer.from('ck_0c44f51c43b4b8909f0b0063536740d28c5eda5e:cs_10cbacb3234de89cd12b1f0e6a3695b8ccd83e0a').toString('base64')}`,
        },
        configure: (proxy) => {
          proxy.on('error', (err) => {
            console.log('proxy error', err);
          });
        }
      },
      '/swftbox': {
        target: 'https://staging.integrator.swftbox.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/swftbox/, ''),
        configure: (proxy) => {
          proxy.on('error', (err) => {
            console.log('proxy error', err);
          });
        }
      }
    }
  },
  preview: {
    port: 5173,
    strictPort: true,
    host: true,
    cors: true
  }
});