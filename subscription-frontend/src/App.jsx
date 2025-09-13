import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Sidebar from './components/layout/Sidebar'
import { AuthProvider } from './context/AuthContext'
import { ThemeProvider } from './context/ThemeContext'
import ProtectedRoute from './routes/ProtectedRoute'
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import UserDashboard from './pages/user/Dashboard'
import Plans from './pages/user/Plans'
import Subscription from './pages/user/Subscription'
import AdminOverview from './pages/admin/Overview'
import ManagePlans from './pages/admin/Plans'
import DiscountsStub from './pages/admin/Discounts'
import Analytics from './pages/admin/Analytics'

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <div className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
            <Navbar />
            <div className="mx-auto flex max-w-7xl gap-6 px-4 py-6">
              <Sidebar />
              <main className="min-h-[70vh] flex-1">
                <Routes>
                  <Route path="/" element={<Navigate to="/dashboard" replace />} />
                  <Route path="/auth/login" element={<Login />} />
                  <Route path="/auth/register" element={<Register />} />

                  <Route element={<ProtectedRoute roles={["user","admin"]} />}> 
                    <Route path="/dashboard" element={<UserDashboard />} />
                    <Route path="/plans" element={<Plans />} />
                    <Route path="/subscriptions" element={<Subscription />} />
                  </Route>

                  <Route element={<ProtectedRoute roles={["admin"]} />}> 
                    <Route path="/admin" element={<AdminOverview />} />
                    <Route path="/admin/plans" element={<ManagePlans />} />
                    <Route path="/admin/discounts" element={<DiscountsStub />} />
                    <Route path="/admin/analytics" element={<Analytics />} />
                  </Route>

                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </main>
            </div>
          </div>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App
