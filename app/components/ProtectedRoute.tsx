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
      <div className="min-h-screen flex items-center justify-center bg-[#F5F7FA]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-[#F4B400] border-t-transparent rounded-full animate-spin" />
          <p className="text-[#0A2342]/60 text-sm font-medium">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && userData && !allowedRoles.includes(userData.role)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F5F7FA]">
        <div className="text-center max-w-md mx-auto px-4">
          <span className="text-6xl block mb-4">🚫</span>
          <h2 className="text-2xl font-black text-[#0A2342] mb-2">Unauthorized</h2>
          <p className="text-[#0A2342]/60 mb-6">
            You do not have the required permissions to access this page.
          </p>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md bg-[#0A2342] text-white px-6 py-2.5 text-sm font-semibold hover:bg-[#D62828] transition-colors"
          >
            Go Home
          </a>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
