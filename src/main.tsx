import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from '@/app/app';
import { AuthProvider } from '@/app/context/AuthContext';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </StrictMode>
);
