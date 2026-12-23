import { Navigate, Outlet, Link, useNavigate } from 'react-router-dom';
import useContent from '../hooks/useContent';
import Logo from '../components/Logo';

// Admin pages: a top bar and the page below it. Signed-out visitors go to the login page.
const AdminLayout = () => {
  const navigate = useNavigate();
  const { global } = useContent();

  let adminInfo = null;
  try { adminInfo = JSON.parse(localStorage.getItem('adminInfo')); } catch { adminInfo = null; }
  if (!adminInfo?.token) return <Navigate to="/admin/login" replace />;

  const logout = () => {
    localStorage.removeItem('adminInfo');
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-[#f8f3fc]">
      <header className="sticky top-0 z-30 border-b border-mnline bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 md:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <Logo global={global} to="/admin" small />
            <span className="hidden rounded-full bg-mnlav px-3 py-1 text-sm font-bold text-mnviolet sm:inline">Admin</span>
          </div>
          <div className="flex items-center gap-1">
            <Link to="/" target="_blank" className="inline-flex min-h-[44px] items-center rounded-xl px-3 font-semibold text-text-secondary hover:bg-mnlav">View website ↗</Link>
            <button onClick={logout} className="min-h-[44px] rounded-xl px-3 font-semibold text-red-600 hover:bg-red-50">Log out</button>
          </div>
        </div>
      </header>
      <main className="mx-auto min-w-0 max-w-7xl p-4 md:p-8">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
