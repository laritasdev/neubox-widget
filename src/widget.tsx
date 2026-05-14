import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
import type { WidgetInitConfig } from './types/widget'

declare global {
  interface Window {
    initNewsletterWidget: (params: WidgetInitConfig) => void
  }
}

window.initNewsletterWidget = ({
    targetId,
    apiUrl = 'https://neubox.com/newsletter',
    source = 'homepage',
    theme = 'light'
}: WidgetInitConfig) => {
    const container = document.getElementById(targetId);
    
    if (!container) {
        console.error(`No se encontró un elemento con id "${targetId}". Asegúrate de que el id sea correcto.`);
        return;
    }

    ReactDOM.createRoot(container).render(
        <React.StrictMode>
            <App apiUrl={apiUrl} source={source} theme={theme}/>
        </React.StrictMode>
    )
}