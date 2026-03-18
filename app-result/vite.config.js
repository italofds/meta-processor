import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { viteSingleFile } from "vite-plugin-singlefile"
import path from 'path'

export default defineConfig({
  plugins: [vue(), viteSingleFile()],
  build: {
    outDir: path.resolve(__dirname, '../app-main/public/templates'),
    emptyOutDir: true,
  }
})