import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'

function PublicRoutes() {
  return localStorage.getItem("uuid") ? (
    <Outlet />
  ) : (
    <Navigate to="/signin" />
  )
}

export default PublicRoutes