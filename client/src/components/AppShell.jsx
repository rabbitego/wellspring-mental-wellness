import React, { useState } from 'react';
import { NavLink, Link, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Compass,
  MessageCircleHeart,
  Activity,
  BookOpen,
  Library,
  Users,
  Settings,
  LogOut,
  HeartHandshake,
  Menu,
  X,
} from 'lucide-react';
import { logout } from '../store/slices/authSlice';
import CrisisModal from './CrisisModal';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Overview', icon: Compass },
  { to: '/chat', label: 'Sage AI Chat', icon: MessageCircleHeart },
  { to: '/mood', label: 'Mood Tracker', icon: Activity },
  { to: '/journal', label: 'Journal', icon: BookOpen },
  { to: '/resources', label: 'Resource Hub', icon: Library },
  { to: '/community', label: 'Community', icon: Users },
];

export default function AppShell({ children }) {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [crisisOpen, setCrisisOpen] = useState(false);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  const initials = (user?.name || 'M')
    .split(' ')
    .map((s) => s[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const renderNav = (onClickItem) => (
    <nav className="space-y-1 flex-1">
      {NAV_ITEMS.map(({ to, label, icon: Icon }) => {
        const active = location.pathname.startsWith(to);
        return (
          <NavLink
            key={to}
            to={to}
            onClick={onClickItem}
            className="relative flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors"
          >
            {active && (
              <motion.span
                layoutId="sidebar-active-pill"
                transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                className="absolute inset-0 bg-pine rounded-xl shadow-sm"
              />
            )}
            <Icon
              className={`w-[18px] h-[18px] relative z-10 ${
                active ? 'text-ochre-soft' : 'text-ink-muted'
              }`}
            />
            <span className={`relative z-10 ${active ? 'text-paper' : 'text-ink-soft hover:text-ink'}`}>
              {label}
            </span>
          </NavLink>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen flex bg-linen paper-grain">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 shrink-0 flex-col justify-between border-r border-stoneLine bg-paper/90 backdrop-blur-sm p-5 sticky top-0 h-screen">
        <div className="flex flex-col flex-1 min-h-0">
          <Link to="/dashboard" className="flex items-center gap-2.5 px-1.5 mb-8 group">
            <div className="w-9 h-9 rounded-xl bg-pine flex items-center justify-center p-1.5 shadow-sm group-hover:scale-105 transition-transform">
              <img src="/images/logo.png" alt="Wellspring" className="w-full h-full object-contain brightness-0 invert" />
            </div>
            <div>
              <p className="font-editorial text-2xl leading-none text-ink">Wellspring</p>
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-ink-muted mt-0.5">
                Calm Sanctuary
              </p>
            </div>
          </Link>

          {renderNav()}

          <div className="mt-6 space-y-2 pt-4 border-t border-stoneLine">
            <button
              onClick={() => setCrisisOpen(true)}
              className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-clay-soft text-clay-dark text-xs font-semibold hover:bg-clay hover:text-paper transition-colors"
            >
              <HeartHandshake className="w-4 h-4" />
              Need immediate help?
            </button>

            <NavLink
              to="/settings"
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2 rounded-xl text-sm transition-colors ${
                  isActive ? 'bg-stoneSoft text-ink font-medium' : 'text-ink-soft hover:bg-linen'
                }`
              }
            >
              <Settings className="w-4 h-4 text-ink-muted" />
              Settings
            </NavLink>
          </div>
        </div>

        <div className="pt-4 mt-2 border-t border-stoneLine flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-full bg-pine-mist text-pine font-semibold text-xs flex items-center justify-center shrink-0">
              {initials}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-ink truncate">{user?.name}</p>
              <p className="text-[11px] text-ink-muted truncate">{user?.email}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            title="Sign out"
            className="p-2 rounded-lg text-ink-muted hover:bg-clay-soft hover:text-clay transition-colors shrink-0"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </aside>

      {/* Mobile Header + Drawer */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="lg:hidden sticky top-0 z-30 flex items-center justify-between px-4 py-3 bg-paper/90 backdrop-blur-md border-b border-stoneLine">
          <Link to="/dashboard" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-pine flex items-center justify-center p-1.5">
              <img src="/images/logo.png" alt="" className="w-full h-full object-contain brightness-0 invert" />
            </div>
            <span className="font-editorial text-xl text-ink">Wellspring</span>
          </Link>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCrisisOpen(true)}
              className="p-2 rounded-full bg-clay-soft text-clay"
              aria-label="Crisis helplines"
            >
              <HeartHandshake className="w-4 h-4" />
            </button>
            <button
              onClick={() => setMobileOpen(true)}
              className="p-2 rounded-full hover:bg-stoneSoft text-ink"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </header>

        <AnimatePresence>
          {mobileOpen && (
            <div className="fixed inset-0 z-50 lg:hidden">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setMobileOpen(false)}
                className="absolute inset-0 bg-ink/40 backdrop-blur-sm"
              />
              <motion.aside
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ type: 'spring', stiffness: 320, damping: 32 }}
                className="relative w-72 max-w-[82vw] h-full bg-paper p-5 flex flex-col justify-between shadow-2xl"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-editorial text-2xl text-ink">Wellspring</span>
                    <button
                      onClick={() => setMobileOpen(false)}
                      className="p-2 rounded-full hover:bg-stoneSoft"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  {renderNav(() => setMobileOpen(false))}
                  <NavLink
                    to="/settings"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-3 px-3.5 py-2.5 mt-2 rounded-xl text-sm text-ink-soft hover:bg-linen"
                  >
                    <Settings className="w-4 h-4 text-ink-muted" /> Settings
                  </NavLink>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-stoneSoft text-ink text-sm font-medium"
                >
                  <LogOut className="w-4 h-4" /> Sign out
                </button>
              </motion.aside>
            </div>
          )}
        </AnimatePresence>

        <main className="flex-1 px-4 py-6 sm:px-8 sm:py-8 max-w-7xl w-full mx-auto">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            {children}
          </motion.div>
        </main>
      </div>

      <CrisisModal open={crisisOpen} onClose={() => setCrisisOpen(false)} />
    </div>
  );
}
