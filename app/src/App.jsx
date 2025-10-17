import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom'
import { LoginPage } from './pages/SignIn'
import  { SignupPage } from './pages/SignUp'
import Dashboard from './pages/Dashboard'
import PublicRoutes from './routes/PublicRoutes'
import AuthRoutes from './routes/AuthRoutes'
import Profile from './pages/Profile'
import HomePage from './pages/dashbaord/HomePage'

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <main>
          <Routes>
            <Route element={<AuthRoutes />}>
              <Route path="/signin" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            </Route>
            <Route element={<PublicRoutes />} > 
              <Route path='/' element={<Dashboard />} >
                <Route index element={<HomePage />} />
              </Route>
              <Route path="/profile" element={<Profile />} />    
            </Route>
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}
