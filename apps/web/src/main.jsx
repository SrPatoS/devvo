import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClientProvider } from '@tanstack/react-query'
import { GoogleOAuthProvider } from '@react-oauth/google'
import './index.css'
import './design-system/tokens.css'
import './design-system/components.css'
import './design-system/site-bridge.css'
import './features/app/app-system.css'
import './features/auth/auth-system.css'
import './features/learning/learning-system.css'
import App from './App.jsx'
import { AuthProvider } from './features/auth/auth-context'
import { queryClient } from './lib/query-client'

const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID

const application = (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <App />
    </AuthProvider>
  </QueryClientProvider>
)

const rootContent = googleClientId ? (
  <GoogleOAuthProvider clientId={googleClientId}>{application}</GoogleOAuthProvider>
) : application

createRoot(document.getElementById('root')).render(
  <StrictMode>{rootContent}</StrictMode>,
)
