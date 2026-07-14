import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import basicSsl from '@vitejs/plugin-basic-ssl';
import { fruitfyProxyPlugin } from './server/fruitfyProxyPlugin';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');

    // Token Fruitfy fica só no servidor (middleware Vite), nunca no bundle do browser.
    process.env.FRUITFY_API_BASE = env.FRUITFY_API_BASE || process.env.FRUITFY_API_BASE;
    process.env.FRUITFY_API_TOKEN = env.FRUITFY_API_TOKEN || process.env.FRUITFY_API_TOKEN;
    process.env.FRUITFY_STORE_ID = env.FRUITFY_STORE_ID || process.env.FRUITFY_STORE_ID;
    process.env.FRUITFY_PRODUCT_ID = env.FRUITFY_PRODUCT_ID || process.env.FRUITFY_PRODUCT_ID;

    return {
      server: {
        port: 3000,
        host: '0.0.0.0',
      },
      plugins: [react(), basicSsl(), fruitfyProxyPlugin()],
      define: {
        'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      }
    };
});
