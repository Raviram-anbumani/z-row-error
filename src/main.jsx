import React from 'react'
import ReactDOM from 'react-dom/client'
import { Toaster } from "react-hot-toast";
import App from './App'
import './index.css'

ReactDOM.createRoot(
  document.getElementById('root')
).render(
  <React.StrictMode>
    <>
      <App />
          <Toaster
            position="top-center"
            toastOptions={{
              duration: 3500,
              style: {
                background: "#111",
                color: "#fff",
                border: "1px solid rgba(255,255,255,.08)",
                borderRadius: "14px",
                padding: "14px 18px"
              },

              success: {
                iconTheme: {
                  primary: "#ff3b3b",
                  secondary: "#fff"
                }
              },

              error: {
                iconTheme: {
                  primary: "#ff3b3b",
                  secondary: "#fff"
                }
              }
            }}
          />
    </>
  </React.StrictMode>
)