import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Hosts from './pages/Hosts';
import Services from './pages/Services';
import Recharge from './pages/Recharge';
import About from './pages/About';
import Meetups from './pages/Meetups';
import Contact from './pages/Contact';

// Admin Imports
import AdminLogin from './admin/Login';
import AdminLayout from './admin/AdminLayout';
import Dashboard from './admin/pages/Dashboard';
import HostsAdmin from './admin/pages/HostsAdmin';
import ServicesAdmin from './admin/pages/ServicesAdmin';
import RechargeAdmin from './admin/pages/RechargeAdmin';
import MeetupsAdmin from './admin/pages/MeetupsAdmin';
import ContactsAdmin from './admin/pages/ContactsAdmin';
import SettingsAdmin from './admin/pages/SettingsAdmin';
import PagesAdmin from './admin/pages/PagesAdmin';
import CustomPage from './pages/CustomPage';
import { Toaster } from 'react-hot-toast';
import WhatsAppButton from './components/WhatsAppButton';

function App() {
  return (
    <>
      <Toaster position="top-right" toastOptions={{
        style: { background: '#1F2937', color: '#fff', borderRadius: '12px', fontWeight: '500' }
      }} />
      <WhatsAppButton />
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
        <Route path="p/:slug" element={<CustomPage />} />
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
        <Route path="settings" element={<SettingsAdmin />} />
        <Route path="pages" element={<PagesAdmin />} />
      </Route>
    </Routes>
    </>
  );
}

export default App;
