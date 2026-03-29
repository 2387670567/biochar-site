import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'  // <--- 确保这一行存在！
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)