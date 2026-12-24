import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [tailwindcss(), react()],
  base: '/',
  ssr: {
    // Mee-bundelen bij de pre-render: dit pakket werkt anders niet in Node
    noExternal: ['react-syntax-highlighter'],
  },
});
