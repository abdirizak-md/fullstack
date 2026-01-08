import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Toaster } from 'react-hot-toast'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from './App.jsx'
import { UserProvider } from './hooks/useUser.jsx'
import './index.css'
import DashboardPage from './pages/DashboardPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import Files from './pages/Files.jsx'

const router = createBrowserRouter([
  {
    path: "/",
    element: <App/>,

    children: [
      {
        path: "/register",
        element: <RegisterPage/>
      },
      
      {
        path: "/login",
        element: <LoginPage/>
      },
      {
        path: "/dashboard",
        element: <DashboardPage/>
      },
      {
        path: "/files",
        element: <Files/>
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UserProvider>
    <Toaster />
    <RouterProvider router={router} />      
    </UserProvider>
  </StrictMode>,
)
