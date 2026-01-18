import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import AccessProvider from './contexts/Access/AccessProvider.jsx';
import AuthProvider from './contexts/Auth/AuthProvider.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AccessProvider>
      <AuthProvider>
        <App />
      </AuthProvider>
    </AccessProvider>
  </StrictMode>,
)