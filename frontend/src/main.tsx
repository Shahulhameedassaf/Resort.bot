import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

console.log("Starting React App...");

try {
  const rootElement = document.getElementById('root');
  if (!rootElement) {
    console.error("Root element not found!");
  } else {
    createRoot(rootElement).render(
      <StrictMode>
        <App />
      </StrictMode>,
    )
    console.log("React App Rendered");
  }
} catch (error) {
  console.error("React Crash:", error);
}
