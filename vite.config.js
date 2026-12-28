import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import cascadeLayers from '@csstools/postcss-cascade-layers'

// The oldest browsers the site must open in: an iPhone 5s or 6 stops at iOS 12.
// Without this, Vite writes code those phones can't read, and they show an empty page.
const oldPhones = ['es2018', 'safari12', 'chrome64']

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  // Tailwind puts every style inside @layer, which iPhones before iOS 15.4 skip completely.
  css: { postcss: { plugins: [cascadeLayers()] } },
  build: { target: oldPhones, cssTarget: oldPhones },
})
