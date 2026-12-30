import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <div className="labs-demo-notice" role="status">LAB DEMO — Mock wallet approval workflow; no real keys, funds or cryptographic protection.</div><div className="labs-demo-app"><App /></div>
  </React.StrictMode>
)
