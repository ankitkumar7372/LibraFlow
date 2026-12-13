import React from 'react'
import { Route, Routes, Navigate } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import ProtectedRoutes from './shared/ProtectedRoutes'

// Admin Components
import AdminLayout from './Admin/AdminLayout'
import AdminDadhboardPage from './Admin/AdminDadhboardPage'
import AdminUsersPage from './Admin/AdminUsersPage'
import AdminBookPage from './Admin/AdminBookPage'
import AdminFinePage from './Admin/AdminFinePage'

// User Components
import UserDashboadPage from './user/UserDashboadPage'
import UserLayout from './user/UserLayout'
import UserBookPage from './user/UserBookPage'
import UserEditProfilePage from './user/UserEditProfilePage'



export default function App() {
  return (
    <Routes>

      {/* Public Routes */}

      <Route path="/" element={<Home />} />
      <Route path="/Login" element={<Login />} />
      <Route path="/Signup" element={<Signup />} />


      {/* Admin Protected Routes */}

      <Route element={<ProtectedRoutes allowedRole="admin" />}>
        <Route path="/admin" element={<AdminLayout />}>

          <Route
            index
            element={<Navigate to="/admin/dashboard" replace />}
          />

          <Route
            path="dashboard"
            element={<AdminDadhboardPage />}
          />

          <Route
            path="books"
            element={<AdminBookPage />}
          />

          <Route
            path="users"
            element={<AdminUsersPage />}
          />
          
          <Route
            path="fines"
            element={<AdminFinePage />}
          />

        </Route>
      </Route>


      {/* User Protected Routes */}

      <Route element={<ProtectedRoutes allowedRole="user" />}>
        <Route path="/user" element={<UserLayout />}>

        <Route index element={<Navigate to="/user/dashboard" replace />}/>

        <Route path="dashboard" element={<UserDashboadPage />}/>
        
        <Route path="books" element={<UserBookPage/>}/>

        <Route path="profile" element={<UserEditProfilePage />} />
        
        </Route>
      </Route>

    </Routes>
  )
}
