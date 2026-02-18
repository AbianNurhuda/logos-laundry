import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { OrderProvider } from './context/OrderContext.jsx'
import { AdminProvider } from './context/AdminContext.jsx'
import ErrorBoundary from './components/ErrorBoundary.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary>
      <AdminProvider>
        <OrderProvider>
          <App />
        </OrderProvider>
      </AdminProvider>
    </ErrorBoundary>
  </StrictMode>,
)
