import { Routes, Route, Navigate } from 'react-router-dom';
import { Suspense, lazy } from 'react';
import { Toaster } from 'react-hot-toast';
import PageSkeleton from './components/PageSkeleton';
import Layout from './components/Layout';
import AdminLayout from './admin/AdminLayout';

// Public Lazy Imports
const Home = lazy(() => import('./pages/Home'));
const Hosts = lazy(() => import('./pages/Hosts'));
const Services = lazy(() => import('./pages/Services'));
const Recharge = lazy(() => import('./pages/Recharge'));
const About = lazy(() => import('./pages/About'));
const Meetups = lazy(() => import('./pages/Meetups'));
const Contact = lazy(() => import('./pages/Contact'));
const Career = lazy(() => import('./pages/Career'));
const CustomPage = lazy(() => import('./pages/CustomPage'));
const TermsConditions = lazy(() => import('./pages/TermsConditions'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const HelpSupport = lazy(() => import('./pages/HelpSupport'));

// Admin Lazy Imports
const AdminLogin = lazy(() => import('./admin/Login'));
const Dashboard = lazy(() => import('./admin/pages/Dashboard'));
const HostsAdmin = lazy(() => import('./admin/pages/HostsAdmin'));
const ServicesAdmin = lazy(() => import('./admin/pages/ServicesAdmin'));
const RechargeAdmin = lazy(() => import('./admin/pages/RechargeAdmin'));
const MeetupsAdmin = lazy(() => import('./admin/pages/MeetupsAdmin'));
const ContactsAdmin = lazy(() => import('./admin/pages/ContactsAdmin'));
const ContentAdmin = lazy(() => import('./admin/pages/ContentAdmin'));
const PagesAdmin = lazy(() => import('./admin/pages/PagesAdmin'));

function App() {
  return (
    <>
      <Toaster position="top-right" toastOptions={{
        style: { background: '#1a0820', color: '#fff', borderRadius: '14px', fontWeight: '600' }
      }} />
      <Suspense fallback={<PageSkeleton />}>
        <Routes>
          {/* Public Facing Pages */}
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="hosts" element={<Hosts />} />
            <Route path="services" element={<Services />} />
            <Route path="recharge" element={<Recharge />} />
            <Route path="about" element={<About />} />
            <Route path="meetup" element={<Meetups />} />
            <Route path="contact" element={<Contact />} />
            <Route path="career" element={<Career />} />
            <Route path="terms-conditions" element={<TermsConditions />} />
            <Route path="privacy-policy" element={<PrivacyPolicy />} />
            <Route path="help-support" element={<HelpSupport />} />
            <Route path="p/:slug" element={<CustomPage />} />
            <Route path="*" element={<CustomPage />} />
          </Route>

          {/* Admin Protected Block */}
          <Route path="/admin/login" element={<AdminLogin />} />
          
          <Route path="/admin" element={<AdminLayout />}>
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="hosts" element={<HostsAdmin />} />
            <Route path="services" element={<ServicesAdmin />} />
            <Route path="recharge" element={<RechargeAdmin />} />
            <Route path="meetup" element={<MeetupsAdmin />} />
            <Route path="contacts" element={<ContactsAdmin />} />
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="career" element={<Navigate to="/admin/settings?section=career" replace />} />
            <Route path="settings" element={<ContentAdmin />} />
            <Route path="pages" element={<PagesAdmin />} />
          </Route>
        </Routes>
      </Suspense>
    </>
  );
}

export default App;
