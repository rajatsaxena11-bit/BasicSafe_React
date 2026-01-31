import { Routes, Route } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import SOS from './pages/SOS'
import Admin from './pages/Admin'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'


export default function App() {
return (
<>
<Navbar />
<Routes>
<Route path="/" element={<Login />} />
<Route path="/register" element={<Register />} />


<Route element={<ProtectedRoute />}>
<Route path="/dashboard" element={<Dashboard />} />
<Route path="/sos" element={<SOS />} />
<Route path="/admin" element={<Admin />} />
</Route>
</Routes>
</>
)
}