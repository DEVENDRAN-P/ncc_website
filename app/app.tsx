import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import '@/index.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from '@/components/ui/toaster';
import CITNCCLoader from '@/app/components/CITNCCLoader';
import Navbar from '@/app/components/Navbar';
import FooterSection from '@/app/components/FooterSection';
import ProtectedRoute from '@/app/components/ProtectedRoute';
import HomePage from '@/app/pages/HomePage';
import AboutNccPage from '@/app/pages/AboutNccPage';
import ActivitiesPage from '@/app/pages/ActivitiesPage';
import AchievementsPage from '@/app/pages/AchievementsPage';
import GalleryPage from '@/app/pages/GalleryPage';
import AlumniPage from '@/app/pages/AlumniPage';
import ContactPage from '@/app/pages/ContactPage';
import JoinSection from '@/app/components/JoinSection';
import LoginPage from '@/app/pages/LoginPage';
import AdminDashboard from '@/app/pages/AdminDashboard';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-white">
      <ScrollToTop />
      <Navbar />
      {children}
      <FooterSection />
    </div>
  );
}

export default function App() {
  const [showLoader, setShowLoader] = useState(true);

  return (
    <>
      {showLoader && <CITNCCLoader onComplete={() => setShowLoader(false)} />}
      <BrowserRouter>
        <Toaster />
        <Routes>
        <Route path="/" element={<Layout><HomePage /></Layout>} />
        <Route path="/about" element={<Layout><AboutNccPage /></Layout>} />
        <Route path="/activities" element={<Layout><ActivitiesPage /></Layout>} />
        <Route path="/achievements" element={<Layout><AchievementsPage /></Layout>} />
        <Route path="/gallery" element={<Layout><GalleryPage /></Layout>} />
        <Route path="/alumni" element={<Layout><AlumniPage /></Layout>} />
        <Route path="/contact" element={<Layout><ContactPage /></Layout>} />
        <Route path="/join" element={<Layout><div className="pt-16"><JoinSection /></div></Layout>} />
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/officer"
          element={
            <ProtectedRoute allowedRoles={['admin', 'officer']}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute allowedRoles={['admin', 'officer', 'cadet']}>
              <div className="pt-20 text-center p-8">
                <p className="text-[#0B2E59]/60">Cadet dashboard coming soon.</p>
              </div>
            </ProtectedRoute>
          }
        />
      </Routes>
      </BrowserRouter>
    </>
  );
}
