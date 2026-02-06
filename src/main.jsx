// Här är huvudfilen där React-applikationen startar. 
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import "./styles/global.css"

// Här renderar vi huvudkomponenten App inuti ett StrictMode-element.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
