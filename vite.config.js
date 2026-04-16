import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  resolve: {
    alias: {
      '@babel/runtime/helpers/esm/extends': path.resolve(__dirname, 'node_modules/@babel/runtime/helpers/extends.js'),
      '@babel/runtime/helpers/esm/inheritsLoose': path.resolve(__dirname, 'node_modules/@babel/runtime/helpers/inheritsLoose.js'),
      '@babel/runtime/helpers/esm/assertThisInitialized': path.resolve(__dirname, 'node_modules/@babel/runtime/helpers/assertThisInitialized.js'),
    }
  },
  plugins: [react()],
})
