import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import WhatsAppFloat from './WhatsAppFloat';

const SiteLayout = () => (
  <div className="flex min-h-screen flex-col bg-white font-sans text-mnink">
    <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-xl focus:bg-white focus:px-4 focus:py-2 focus:font-bold">Skip to content</a>
    <Header />
    <main id="main" className="w-full flex-grow overflow-x-clip">
      <Outlet />
    </main>
    <Footer />
    <WhatsAppFloat />
  </div>
);

export default SiteLayout;
