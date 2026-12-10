import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const practiceRoot = path.resolve(here, '..', 'bank', 'practice');

// Local development reads the existing generated bank in place; it does not copy or edit it.
function localQuestionBank() {
  return {
    name: 'madmedics-local-question-bank',
    configureServer(server) {
      server.middlewares.use('/bank/practice', (req, res, next) => {
        const pathname = decodeURIComponent((req.url || '/').split('?')[0]);
        const target = path.resolve(practiceRoot, `.${pathname}`);
        if (!target.startsWith(practiceRoot + path.sep) && target !== practiceRoot) return next();
        fs.readFile(target, (error, data) => {
          if (error) return next();
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.setHeader('Cache-Control', 'no-cache');
          res.end(data);
        });
      });
    }
  };
}

export default defineConfig({
  plugins: [react(), localQuestionBank()],
  server: { host: '127.0.0.1', port: 5173, strictPort: true }
});
