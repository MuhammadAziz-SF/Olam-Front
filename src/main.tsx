import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { QueryClientProvider } from '@tanstack/react-query';
import App from './App.tsx';
import { SettingsProvider } from './context/SettingsContext';
import { queryClient } from './lib/queryClient';
import './index.css';
import './design.css';

document.querySelectorAll('[data-static-seo]').forEach((element) => element.remove());

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <SettingsProvider>
        
          <App />
        
      </SettingsProvider>
    </QueryClientProvider>
  </StrictMode>
);
