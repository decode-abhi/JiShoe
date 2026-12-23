import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
export default defineConfig({ plugins: [react()],
                            server: {
   
    host: '10.10.2.75', 
    port: 3001,
    allowedHosts:"env-0033085.bwscloud.app",
  },
                              
                            })
