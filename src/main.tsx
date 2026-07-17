import "./lib/crypto.ts";
import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// Register service worker for Progressive Web App (PWA) offline capabilities
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js")
      .then((registration) => {
        console.log("[Service Worker] Registered successfully with scope:", registration.scope);
      })
      .catch((error) => {
        console.error("[Service Worker] Registration failed:", error);
      });
  });

  // Handle updates immediately and refresh page once the new Service Worker activates and claims control
  let refreshing = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!refreshing) {
      refreshing = true;
      console.log("[Service Worker] Controller updated. Refreshing page to apply updates...");
      window.location.reload();
    }
  });
}

