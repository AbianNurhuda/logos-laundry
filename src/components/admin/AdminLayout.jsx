import { useState } from 'react';
import { Link, useLocation, Outlet } from 'react-router-dom';
import { LayoutDashboard, ClipboardList, LogOut, WashingMachine, Settings, ChevronLeft, Menu } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';

const AdminLayout = () => {
  const { adminName, logout } = useAdmin();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const menuItems = [
    { label: 'Dashboard', icon: LayoutDashboard, path: '/admin/dashboard' },
    { label: 'Layanan', icon: WashingMachine, path: '/admin/services' },
    { label: 'Pesanan', icon: ClipboardList, path: '/admin/orders' },
    { label: 'Pengaturan', icon: Settings, path: '/admin/settings' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-brand-dark text-white flex flex-col transition-all duration-300 fixed h-full z-40`}>
        {/* Logo */}
        <div className="flex items-center gap-3 px-5 h-20 border-b border-white/10">
          <div className="bg-brand-primary p-2 rounded-xl shrink-0">
            <WashingMachine size={22} />
          </div>
          {sidebarOpen && (
            <span className="text-lg font-bold tracking-tight whitespace-nowrap">LOGOS Laundry</span>
          )}
        </div>

        {/* Menu */}
        <nav className="flex-1 py-6 px-3 space-y-1">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-3 py-3 rounded-xl font-medium transition-all duration-200 ${
                isActive(item.path)
                  ? 'bg-brand-primary text-white shadow-lg shadow-brand-primary/30'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <item.icon size={20} className="shrink-0" />
              {sidebarOpen && <span>{item.label}</span>}
            </Link>
          ))}
        </nav>

        {/* Bottom */}
        <div className="p-3 border-t border-white/10 space-y-2">
          <button
            onClick={logout}
            className="flex items-center gap-3 px-3 py-3 rounded-xl text-gray-400 hover:text-red-400 hover:bg-red-400/10 transition-all duration-200 w-full font-medium"
          >
            <LogOut size={20} className="shrink-0" />
            {sidebarOpen && <span>Keluar</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className={`flex-1 ${sidebarOpen ? 'ml-64' : 'ml-20'} transition-all duration-300`}>
        {/* Top Bar */}
        <header className="bg-white border-b border-gray-100 h-20 flex items-center justify-between px-8 sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-gray-100 rounded-xl text-gray-500 transition-colors"
            >
              {sidebarOpen ? <ChevronLeft size={20} /> : <Menu size={20} />}
            </button>
            <div>
              <h2 className="text-lg font-bold text-gray-800">
                {menuItems.find(m => isActive(m.path))?.label || 'Admin'}
              </h2>
              <p className="text-xs text-gray-400">Selamat datang, {adminName}</p>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
