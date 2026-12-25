import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';
export default defineConfig({plugins:[react()],base:'./',build:{rollupOptions:{input:Object.fromEntries(['index','services','programs','about','contact'].map(name=>[name,fileURLToPath(new URL(name+'.html',import.meta.url))]))}}});
