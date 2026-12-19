import { Routes, Route, Navigate } from 'react-router-dom';
import { Suspense, lazy } from 'react';
import { Toaster } from 'react-hot-toast';
import SiteLayout from './site/SiteLayout';
import Home from './site/Home';

const Policy = lazy(() => import('./site/Policy'));
const AdminLayout = lazy(() => import('./admin/AdminLayout'));
const AdminLogin = lazy(() => import('./admin/Login'));
const ContentAdmin = lazy(() => import('./admin/pages/ContentAdmin'));

const Loading = () => <div className="min-h-screen bg-[#f6e3fb]" />;

function App() {
  return (
    <>
      <Toaster position="top-right" toastOptions={{ style: { background: '#2c2541', color: '#fff', borderRadius: '14px', fontWeight: '600' } }} />
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route path="/" element={<SiteLayout />}>
            <Route index element={<Home />} />
            <Route path="terms-conditions" element={<Policy contentKey="terms" />} />
            <Route path="privacy-policy" element={<Policy contentKey="privacy" />} />
            <Route path="child-safety-policy" element={<Policy contentKey="child_safety" />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>

          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<ContentAdmin />} />
            <Route path="*" element={<Navigate to="/admin" replace />} />
          </Route>
        </Routes>
      </Suspense>
    </>
  );
}

export default App;
