import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx';
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import AdminPage from './Components/admin/AdminPage.jsx';
import AdminLogin from './Components/admin/AdminLogin.jsx';
// import { fetchAdminInformation } from "./helpers/handleAdmin.js"

// await fetchAdminInformation()
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />
  }, {
    path: "/admin",
    element: <AdminPage />
  }
  , {
    path: "/login",
    element: <AdminLogin />
  }
])
createRoot(document.getElementById('root')).render(
  <>
    <RouterProvider router={router} />
  </>
)
