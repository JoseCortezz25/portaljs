import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  resolve: {
    alias: {
      'portaljs': resolve(__dirname, '../package/src/index.ts')
    }
  }
});
