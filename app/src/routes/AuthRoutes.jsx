import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'

function AuthRoutes() {
  return !localStorage.getItem("uuid") ? <Outlet /> : <Navigate to="/" />
}

export default AuthRoutes