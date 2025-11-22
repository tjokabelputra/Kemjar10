import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom"
import React from "react"
import ReactDOM from 'react-dom/client'
import Login from "./page/LogIn"
import Signup from "./page/Signup"
import Dashboard from "./page/Dashboard"
import InfoDetail from "./page/InfoDetail"
import './index.css'

const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/citizen/login" replace/>
  },
  {
    path: "/citizen/login",
    element: <Login />
  },
  {
    path: "/citizen/signup",
    element: <Signup />
  },
  {
    path: "/citizen/dashboard",
    element: <Dashboard />
  },
  {
    path: "/citizen/detail",
    element: <InfoDetail />
  }
])

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
)