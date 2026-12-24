import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [tailwindcss(), react()],
  base: '/',
  ssr: {
    // Mee-bundelen bij de pre-render: deze pakketten werken anders niet in (oudere) Node
    noExternal: ['react-syntax-highlighter', 'react-helmet-async'],
  },
});
