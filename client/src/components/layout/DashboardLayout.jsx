import Sidebar from './Sidebar';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { LogOut, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import ConfirmModal from '../ui/ConfirmModal';
import LoadingOverlay from '../ui/LoadingOverlay';
import ThemeToggle from '../ui/ThemeToggle';

export default function DashboardLayout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [confirmLogout, setConfirmLogout] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    if (!mobileNavOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => { if (e.key === 'Escape') setMobileNavOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey); };
  }, [mobileNavOpen]);

  const roleLabel = user?.role === 'donor' ? 'Donor' : user?.role === 'receiver' ? 'NGO / Receiver' : 'Administrator';

  return (
    <div className="flex min-h-screen dashboard-bg">
      <Sidebar role={user?.role} />
      <div className="flex-1 flex flex-col">
        <header className="sticky top-0 z-30 glass m-3 mb-0 rounded-2xl px-6 py-3 flex items-center justify-between shadow-sm">
          <button aria-label="Open menu" className="md:hidden p-2 rounded-lg hover:bg-white/60 transition mr-2" onClick={() => setMobileNavOpen(true)}>
            <Menu size={20} className="text-gray-700" />
          </button>
          <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition">
            <div className="w-8 h-8 rounded-xl bg-[#245C45] text-white flex items-center justify-center font-bold text-sm shadow-md">F</div>
            <div>
              <h1 className="font-semibold text-gray-900 text-lg leading-tight">FreshRoute</h1>
              <p className="text-xs text-gray-500">{roleLabel} dashboard</p>
            </div>
          </Link>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <div className="flex items-center gap-2 pl-3 border-l border-gray-200">
              <div className="w-8 h-8 rounded-full bg-[#245C45]/15 text-[#245C45] flex items-center justify-center font-semibold text-sm">
                {(user?.name || 'U').charAt(0).toUpperCase()}
              </div>
              <button aria-label="Log out" onClick={() => setConfirmLogout(true)} className="text-gray-500 hover:text-gray-800 p-2 rounded-lg hover:bg-white/60 transition"><LogOut size={18} /></button>
            </div>
          </div>
        </header>
        <main className="p-4 md:p-6 flex-1 overflow-x-auto">{children}</main>
      </div>
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 md:hidden" onClick={() => setMobileNavOpen(false)}>
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute left-0 top-0 h-full w-72 p-3" onClick={(e) => e.stopPropagation()}>
            <Sidebar role={user?.role} mobile onClose={() => setMobileNavOpen(false)} />
            <button aria-label="Close menu" className="absolute top-4 right-4 p-2 rounded-lg bg-white/80" onClick={() => setMobileNavOpen(false)}>
              <X size={18} />
            </button>
          </div>
        </div>
      )}
      <ConfirmModal open={confirmLogout} title="Log out?" message="Are you sure you want to log out?" danger onConfirm={() => { setConfirmLogout(false); setLoggingOut(true); setTimeout(() => { logout(); navigate('/', { replace: true }); }, 200); }} onCancel={() => setConfirmLogout(false)} />
      <LoadingOverlay show={loggingOut} message="Logging out..." />
    </div>
  );
}
