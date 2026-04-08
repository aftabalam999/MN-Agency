import { Navigate, Outlet, Link, useNavigate, useLocation } from 'react-router-dom';

const AdminLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const adminInfo = JSON.parse(localStorage.getItem('adminInfo'));

  if (!adminInfo || !adminInfo.token) {
    return <Navigate to="/admin/login" replace />;
  }

  const logout = () => {
    localStorage.removeItem('adminInfo');
    navigate('/admin/login');
  };

  const navLinks = [
    { name: 'Dashboard', path: '/admin/dashboard' },
    { name: 'Hosts', path: '/admin/hosts' },
    { name: 'Services', path: '/admin/services' },
    { name: 'Recharge Plans', path: '/admin/recharge' },
    { name: 'Blog', path: '/admin/blog' },
    { name: 'Messages', path: '/admin/contacts' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col fixed h-full z-10">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-2xl font-extrabold text-primary tracking-tight">MN Control</h2>
        </div>
        <nav className="flex-grow p-4 space-y-2">
          {navLinks.map(link => (
            <Link 
              key={link.path} 
              to={link.path} 
              className={`block px-4 py-3 rounded-xl font-medium transition-colors ${location.pathname === link.path ? 'bg-primary/10 text-primary' : 'text-text-secondary hover:bg-gray-50 hover:text-text-primary'}`}
            >
              {link.name}
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-gray-100">
          <button onClick={logout} className="w-full text-left px-4 py-2 rounded-xl text-red-600 font-medium hover:bg-red-50 transition-colors">Logout</button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow ml-64 p-8">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
