import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Waa inuu jiraa:
  base: '/buynest', // XUSUUSO IN MAGACAA REPO-GAAGU KU JIRO, OO AY KU DHAMAYSO SLASH!
})
