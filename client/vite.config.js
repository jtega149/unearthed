import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    outDir: '../server/public',
    emptyOutDir: true
  },
  server: {
    proxy: {
      '/gifts': {
        target: 'http://localhost:3001'
      }
    }
  }
})

/*
    This file is used to configure Vite.
    The build configuration specifies that the output directory for the built files should be 
        '../server/public', which is where the server will serve static files from. The emptyOutDir 
        option ensures that the output directory is cleared before each build.

    The server configuration sets up a proxy for API requests to 
        '/gifts', forwarding them to 'http://localhost:3001', which is 
        where the Express server is running. 
    This allows the client to make API requests to the server without encountering CORS issues during development.
*/