import { render } from 'react'
import App from './App.jsx'
import '../css/app.css'
import '../css/style.css'
import { createRoot } from 'react-dom/client'

createRoot(document.getElementById('app')).render(
    <App />
)
