import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import LandingPage from './components/loadingPage'
import AnalysePage from './components/analysePage.jsx'
import APIdoc from './components/APIdoc.jsx'
import ReactDOM from 'react-dom/client'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <LandingPage />,
      },
      {
        path: 'analysePage',
        element: <AnalysePage />,
      },
      {
        path: 'APIdoc',
        element: <APIdoc />,
      }

    ]
  }
])
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
)
