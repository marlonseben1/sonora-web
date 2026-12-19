import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  // Imports a partir de src/ sem prefixo (modules/..., shared/...), pelos paths do tsconfig.
  resolve: { tsconfigPaths: true },
});
