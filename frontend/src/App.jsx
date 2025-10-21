import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import ShiftRegister from './pages/ShiftRegister'
import Admin from './pages/dashboards/Admin'
import Contractor from './pages/dashboards/Contractor'
import Vendor from './pages/dashboards/Vendor'
import Supervisor from './pages/dashboards/Supervisor'
import ProtectedRoute from './components/ProtectedRoute'
import Register from './pages/Register'

export default function App(){
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/shift-register" element={
          <ProtectedRoute>
            <ShiftRegister />
          </ProtectedRoute>
        } />
        <Route path="/admin/*" element={<ProtectedRoute allowedRoles={['admin']}><Admin/></ProtectedRoute>} />
        <Route path="/contractor/*" element={<ProtectedRoute allowedRoles={['contractor']}><Contractor/></ProtectedRoute>} />
        <Route path="/vendor/*" element={<ProtectedRoute allowedRoles={['vendor']}><Vendor/></ProtectedRoute>} />
        <Route path="/supervisor/*" element={<ProtectedRoute allowedRoles={['supervisor']}><Supervisor/></ProtectedRoute>} />
        <Route path="/403" element={<div style={{padding:20}}><h2>403 — Forbidden</h2></div>} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
