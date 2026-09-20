import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Home from './components/Home.jsx'
import APITester from './components/APITester.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Home/>
    <APITester/>
  </StrictMode>,
)