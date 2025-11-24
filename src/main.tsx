import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './style.css'
import emailjs from '@emailjs/browser'

// Initialize EmailJS with your user ID
// You'll need to replace 'YOUR_USER_ID' with your actual EmailJS user ID
emailjs.init('YOUR_USER_ID');

ReactDOM.createRoot(document.getElementById('app')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)