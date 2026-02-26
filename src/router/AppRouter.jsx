import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import { LanguageProvider } from '../context/LanguageContext';
import { ThemeProvider } from '../context/ThemeContext';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import ProtectedRoute from '../components/common/ProtectedRoute';
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';
import Home from '../pages/Home';
import Map from '../pages/Map';
import Perfil from '../pages/Perfil';
import MisCitas from '../pages/MisCitas';
import Agenda from '../pages/Agenda';
import WorkerDashboard from '../pages/WorkerDashboard';
import AdminDashboard from '../pages/AdminDashboard';

const AppRouter = () => {
  return (
    <AuthProvider>
      <LanguageProvider>
        <ThemeProvider>
          <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col transition-colors">
            <Navbar />
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/" element={<Home />} />
              <Route path="/map" element={<Map />} />
              <Route
                path="/perfil"
                element={
                  <ProtectedRoute roles={['client', 'admin']}>
                    <Perfil />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/mis-citas"
                element={
                  <ProtectedRoute roles={['client', 'admin']}>
                    <MisCitas />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/worker"
                element={
                  <ProtectedRoute roles={['client', 'admin']}>
                    <WorkerDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/agenda"
                element={
                  <ProtectedRoute roles={['client', 'admin']}>
                    <Agenda />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin"
                element={
                  <ProtectedRoute roles={['admin']}>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
            <Footer />
          </div>
        </ThemeProvider>
      </LanguageProvider>
    </AuthProvider>
  );
};

export default AppRouter;
