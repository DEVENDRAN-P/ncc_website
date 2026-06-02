import { Navigate } from 'react-router-dom';
import { useAuth } from '@/app/context/AuthContext';
import type { Role } from '@/lib/firestoreService';

interface Props {
  children: React.ReactNode;
  allowedRoles?: Role[];
}

export default function ProtectedRoute({ children, allowedRoles }: Props) {
  const { user, userData, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC]">
        <div className="w-10 h-10 border-4 border-[#D4A017] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!user || !userData) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(userData.role)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC]">
        <div className="text-center max-w-md mx-auto px-4">
          <span className="text-6xl block mb-4">🚫</span>
          <h2 className="text-2xl font-black text-[#0B2E59] mb-2">Unauthorized</h2>
          <p className="text-[#0B2E59]/60 mb-6">
            You do not have the required permissions to access this page.
          </p>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md bg-[#0B2E59] text-white px-6 py-2.5 text-sm font-semibold hover:bg-[#D32F2F] transition-colors"
          >
            Go Home
          </a>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
