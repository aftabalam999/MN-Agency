import { Routes, Route, Navigate } from 'react-router-dom';
import { Suspense, lazy } from 'react';
import { Toaster } from 'react-hot-toast';
import SiteLayout from './site/SiteLayout';
import Home from './site/Home';

const Policy = lazy(() => import('./site/Policy'));
const AppsPage = lazy(() => import('./site/AppsPage'));
const AppPage = lazy(() => import('./site/AppPage'));
const CustomPage = lazy(() => import('./site/CustomPage'));
const BlogPage = lazy(() => import('./site/BlogPage'));
const BlogPost = lazy(() => import('./site/BlogPost'));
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
            <Route path="apps" element={<AppsPage />} />
            <Route path="apps/:slug" element={<AppPage />} />
            <Route path="p/:slug" element={<CustomPage />} />
            <Route path="blog" element={<BlogPage />} />
            <Route path="blog/:slug" element={<BlogPost />} />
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
