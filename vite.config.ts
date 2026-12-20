import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';
export default defineConfig({
  plugins: [react()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        streamShelf: fileURLToPath(new URL('./projects/streamshelf/index.html', import.meta.url)),
        streamShelfPrivacy: fileURLToPath(
          new URL('./projects/streamshelf/privacy-policy/index.html', import.meta.url),
        ),
        stasivo: fileURLToPath(new URL('./projects/stasivo/index.html', import.meta.url)),
        stasivoPrivacy: fileURLToPath(
          new URL('./projects/stasivo/privacy-policy/index.html', import.meta.url),
        ),
        perfectlyAverage: fileURLToPath(
          new URL('./projects/perfectly-average/index.html', import.meta.url),
        ),
        privacyPolicy: fileURLToPath(
          new URL('./projects/perfectly-average/privacy-policy/index.html', import.meta.url),
        ),
        layovio: fileURLToPath(new URL('./projects/layovio/index.html', import.meta.url)),
        daytandem: fileURLToPath(new URL('./projects/daytandem/index.html', import.meta.url)),
        literaryTranslator: fileURLToPath(
          new URL('./projects/local-llm-literary-translator/index.html', import.meta.url),
        ),
        folio: fileURLToPath(new URL('./projects/folio/index.html', import.meta.url)),
        linkdock: fileURLToPath(new URL('./projects/linkdock/index.html', import.meta.url)),
        formWorkoutStudio: fileURLToPath(
          new URL('./projects/form-workout-studio/index.html', import.meta.url),
        ),
        resonance: fileURLToPath(new URL('./projects/resonance/index.html', import.meta.url)),
        cutline: fileURLToPath(new URL('./projects/cutline/index.html', import.meta.url)),
      },
    },
  },
});
