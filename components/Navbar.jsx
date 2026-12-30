'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSelector } from 'react-redux';
// START FEATURE FLAG CHANGE - Navigation Hidden
import { FEATURE_FLAGS } from '@/lib/featureFlags';
// END FEATURE FLAG CHANGE

const EMPLOYEE_LOGIN_URL = 'https://swais.in/employee-timesheet/login';

// The header shows only these top-level entries. A new page goes into the
// group it belongs to, so the bar itself never grows past this list.
// An item with `flag` is shown only while FEATURE_FLAGS[flag] is true.
const NAV = [
  {
    name: 'Platform',
    children: [
      { name: 'Platform Overview', path: '/platform', description: 'What SWAIS builds', icon: 'grid' },
      { name: 'Saraswati', path: '/saraswati', description: 'School management + AI', icon: 'school' },
      { name: 'Solutions', path: '/solutions', description: 'What we offer', icon: 'layers' },
      { name: 'Industries', path: '/industries', description: 'Who we serve', icon: 'building' },
    ],
  },
  { name: 'Academy', path: '/academy' },
  {
    name: 'Resources',
    children: [
      { name: 'Insights', path: '/insights', description: 'Articles and updates', icon: 'bulb' },
      { name: 'Titbits', path: '/titbits', description: 'Quick facts and highlights', icon: 'bolt' },
      { name: 'Media Assets', path: '/mediaassets', description: 'Logos, photos, press kit', icon: 'image' },
    ],
  },
  {
    name: 'Company',
    children: [
      { name: 'About Us', path: '/company', description: 'Who we are', icon: 'info' },
      { name: 'Collaborations', path: '/collaborations', description: 'Our partners', icon: 'users' },
      // START FEATURE FLAG CHANGE - Navigation Hidden
      { name: 'Accreditation', path: '/accreditation', description: 'Certifications and approvals', icon: 'award', flag: 'accreditation' },
      // END FEATURE FLAG CHANGE
    ],
  },
  { name: 'Contact', path: '/contact' },
];

const ICONS = {
  grid: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></>,
  school: <><path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c3 3 9 3 12 0v-5" /></>,
  layers: <><polygon points="12 2 2 7 12 12 22 7 12 2" /><polyline points="2 17 12 22 22 17" /><polyline points="2 12 12 17 22 12" /></>,
  building: <path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4" />,
  bulb: <><path d="M9 18h6M10 22h4" /><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14" /></>,
  bolt: <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />,
  image: <><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" /><polyline points="21 15 16 10 5 21" /></>,
  info: <><circle cx="12" cy="12" r="10" /><line x1="12" y1="16" x2="12" y2="12" /><line x1="12" y1="8" x2="12.01" y2="8" /></>,
  users: <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
  award: <><circle cx="12" cy="8" r="7" /><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" /></>,
};

function Icon({ name, className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONS[name]}
    </svg>
  );
}

function LockIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

function Chevron({ open }) {
  return (
    <svg className={`w-3.5 h-3.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

const isActivePath = (pathname, path) => (path === '/' ? pathname === '/' : pathname === path || pathname.startsWith(`${path}/`));

export default function Navbar() {
  const pathname = usePathname();
  const { user } = useSelector(state => state.user);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState(null);         // desktop dropdown
  const [mobileOpenGroup, setMobileOpenGroup] = useState(null); // mobile accordion
  const navRef = useRef(null);
  const closeTimer = useRef(null);

  const isLoggedIn = !!user;
  const isSuperAdmin = isLoggedIn && (user?.role === 'SUPER_ADMIN' || user?.role === 'HEAD');

  // START FEATURE FLAG CHANGE - Navigation Hidden
  const nav = NAV.map(entry =>
    entry.children
      ? { ...entry, children: entry.children.filter(child => !child.flag || FEATURE_FLAGS[child.flag]) }
      : entry
  ).filter(entry => !entry.children || entry.children.length > 0);
  // END FEATURE FLAG CHANGE

  // Close every menu when the page changes (adjusting state during render,
  // as React recommends, rather than in an effect).
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpenGroup(null);
    setMobileMenuOpen(false);
    setMobileOpenGroup(null);
  }

  // Close the desktop dropdown on a click outside the header or on Esc.
  useEffect(() => {
    if (!openGroup) return undefined;
    const onClick = e => {
      if (navRef.current && !navRef.current.contains(e.target)) setOpenGroup(null);
    };
    const onKey = e => {
      if (e.key !== 'Escape') return;
      const trigger = navRef.current?.querySelector(`[data-group-trigger="${openGroup}"]`);
      setOpenGroup(null);
      trigger?.focus();
    };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [openGroup]);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  // Stop the page behind the full-screen mobile menu from scrolling.
  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, [mobileMenuOpen]);

  const canHover = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches;

  const openOnHover = name => {
    if (!canHover()) return;
    clearTimeout(closeTimer.current);
    setOpenGroup(name);
  };
  const closeOnLeave = () => {
    if (!canHover()) return;
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenGroup(null), 150);
  };

  const menuItems = name =>
    Array.from(navRef.current?.querySelectorAll(`[data-group-menu="${name}"] [role="menuitem"]`) ?? []);

  const onTriggerKeyDown = (e, name) => {
    if (e.key !== 'ArrowDown') return;
    e.preventDefault();
    setOpenGroup(name);
    requestAnimationFrame(() => menuItems(name)[0]?.focus());
  };

  const onMenuKeyDown = (e, name) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    const items = menuItems(name);
    const i = items.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') items[(i + 1) % items.length]?.focus();
    else if (i <= 0) navRef.current?.querySelector(`[data-group-trigger="${name}"]`)?.focus();
    else items[i - 1].focus();
  };

  const handleLogin = () => {
    // /login is served by a separate app behind nginx, so a client-side
    // router.push stays inside this app; a full page load reaches it.
    window.location.href = '/login';
  };

  return (
    <nav ref={navRef} className="sticky top-0 z-50 bg-[#0a0a0f]/80 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 h-16 lg:h-20">
          <Link href="/" className="shrink-0 group flex items-center gap-2" aria-label="SWAIS home">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-purple-500 flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
              </svg>
            </div>
            <span className="font-bold text-2xl tracking-tight text-gradient">SWAIS</span>
          </Link>

          {/* Desktop navigation */}
          <div className="hidden lg:flex items-center gap-0 xl:gap-1">
            {nav.map(entry => {
              if (!entry.children) {
                return (
                  <Link key={entry.name} href={entry.path} className={`nav-btn ${isActivePath(pathname, entry.path) ? 'active' : ''}`}>
                    {entry.name}
                  </Link>
                );
              }
              const open = openGroup === entry.name;
              const groupActive = entry.children.some(child => isActivePath(pathname, child.path));
              const menuId = `nav-menu-${entry.name.toLowerCase()}`;
              return (
                <div
                  key={entry.name}
                  className="relative"
                  onMouseEnter={() => openOnHover(entry.name)}
                  onMouseLeave={closeOnLeave}
                >
                  <button
                    type="button"
                    data-group-trigger={entry.name}
                    aria-haspopup="true"
                    aria-expanded={open}
                    aria-controls={menuId}
                    onClick={() => setOpenGroup(open ? null : entry.name)}
                    onKeyDown={e => onTriggerKeyDown(e, entry.name)}
                    className={`nav-btn inline-flex items-center gap-1.5 ${open || groupActive ? 'active' : ''}`}
                  >
                    {entry.name}
                    <Chevron open={open} />
                  </button>

                  {/* pt-3 bridges the gap so the menu stays open while the pointer moves down */}
                  <div
                    id={menuId}
                    data-group-menu={entry.name}
                    className={`absolute left-0 top-full pt-3 z-50 transition-all duration-150 ${open ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-1 pointer-events-none invisible'}`}
                  >
                    <div
                      role="menu"
                      aria-label={entry.name}
                      onKeyDown={e => onMenuKeyDown(e, entry.name)}
                      className="w-[300px] p-2.5 rounded-2xl bg-[#12121a]/95 backdrop-blur-xl border border-white/[0.08] shadow-2xl shadow-black/60"
                    >
                      {entry.children.map(child => {
                        const active = isActivePath(pathname, child.path);
                        return (
                          <Link
                            key={child.path}
                            href={child.path}
                            role="menuitem"
                            onClick={() => setOpenGroup(null)}
                            className={`group flex items-start gap-3.5 p-3 rounded-xl border transition-colors outline-none focus-visible:bg-white/[0.06] focus-visible:border-cyan-400/25 ${active ? 'bg-white/[0.06] border-cyan-400/25' : 'border-transparent hover:bg-white/[0.05] hover:border-white/[0.06]'}`}
                          >
                            <span className="mt-0.5 w-8 h-8 shrink-0 rounded-lg flex items-center justify-center bg-cyan-500/10 border border-cyan-400/20 text-cyan-400">
                              <Icon name={child.icon} />
                            </span>
                            <span>
                              <span className={`block text-sm font-semibold leading-tight transition-colors ${active ? 'text-cyan-300' : 'text-white group-hover:text-cyan-300'}`}>
                                {child.name}
                              </span>
                              <span className="block text-xs text-slate-400 mt-1">{child.description}</span>
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="hidden lg:flex gap-2 xl:gap-3 items-center shrink-0">
            {/* Sits on the same line as Get Started. Below xl only the lock
                icon shows, so the bar still fits on small laptops. */}
            <a
              href={EMPLOYEE_LOGIN_URL}
              title="Employee Login"
              aria-label="Employee Login"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-medium text-slate-400 hover:text-slate-200 hover:bg-white/5 transition-colors whitespace-nowrap"
            >
              <LockIcon className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden xl:inline">Employee Login</span>
            </a>
            {isSuperAdmin && (
              <Link
                href="/admin"
                title="Super Admin: User Activation"
                className="group relative inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-amber-500/15 to-amber-300/15 border border-amber-400/40 text-amber-300 hover:text-amber-100 hover:from-amber-500/25 hover:to-amber-300/25 transition-all text-xs font-semibold tracking-wide"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <span className="hidden xl:inline">Admin</span>
              </Link>
            )}
            {isLoggedIn ? (
              <Link href="/dashboard" className="px-5 py-2.5 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 text-white hover:from-cyan-400 hover:to-purple-400 transition-all text-sm font-semibold tracking-wide shadow-lg shadow-cyan-500/20 whitespace-nowrap">
                Go to Dashboard
              </Link>
            ) : (
              <button
                onClick={handleLogin}
                className="px-5 py-2.5 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 text-white hover:from-cyan-400 hover:to-purple-400 transition-all text-sm font-semibold tracking-wide shadow-lg shadow-cyan-500/20 whitespace-nowrap"
              >
                Get Started
              </button>
            )}
          </div>

          <button
            onClick={() => setMobileMenuOpen(prev => !prev)}
            className="lg:hidden p-2 rounded-lg text-slate-400 hover:bg-white/5 transition-colors"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
          >
            {mobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Full-screen mobile menu. It is absolute (not fixed) because the nav's
          backdrop blur would make a fixed child size itself to the nav. */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav"
          className="lg:hidden absolute inset-x-0 top-full h-[calc(100dvh-4rem)] flex flex-col border-t border-white/5 bg-[#0a0a0f]"
        >
          <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-5 space-y-1">
            {nav.map(entry => {
              if (!entry.children) {
                const active = isActivePath(pathname, entry.path);
                return (
                  <Link
                    key={entry.name}
                    href={entry.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block px-4 py-3.5 rounded-xl text-base font-medium transition-colors ${active ? 'text-cyan-400 bg-cyan-500/10' : 'text-slate-200 hover:text-white hover:bg-white/5'}`}
                  >
                    {entry.name}
                  </Link>
                );
              }
              const open = mobileOpenGroup === entry.name;
              const groupActive = entry.children.some(child => isActivePath(pathname, child.path));
              const panelId = `mobile-group-${entry.name.toLowerCase()}`;
              return (
                <div key={entry.name}>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setMobileOpenGroup(open ? null : entry.name)}
                    className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl text-base font-medium transition-colors ${groupActive ? 'text-cyan-400' : 'text-slate-200'} hover:text-white hover:bg-white/5`}
                  >
                    {entry.name}
                    <Chevron open={open} />
                  </button>
                  {open && (
                    <div id={panelId} className="ml-4 pl-3 border-l border-white/10 space-y-1 py-1">
                      {entry.children.map(child => {
                        const active = isActivePath(pathname, child.path);
                        return (
                          <Link
                            key={child.path}
                            href={child.path}
                            onClick={() => setMobileMenuOpen(false)}
                            className={`flex items-center gap-3 px-3 py-3 rounded-xl text-[15px] transition-colors ${active ? 'text-cyan-400 bg-cyan-500/10' : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'}`}
                          >
                            <span className="w-8 h-8 shrink-0 rounded-lg flex items-center justify-center bg-cyan-500/10 border border-cyan-400/20 text-cyan-400">
                              <Icon name={child.icon} />
                            </span>
                            {child.name}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
            {isSuperAdmin && (
              <Link
                href="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 mt-2 px-4 py-3.5 rounded-xl text-sm font-semibold border border-amber-400/40 text-amber-300 bg-amber-500/10 hover:bg-amber-500/20 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                Admin · User Activation
              </Link>
            )}
          </div>

          {/* Pinned footer: stays visible however far the list scrolls. */}
          <div className="shrink-0 px-4 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] border-t border-white/5 bg-[#0a0a0f] space-y-3">
            {isLoggedIn ? (
              <Link
                href="/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full text-center px-5 py-3.5 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 text-white text-base font-semibold shadow-lg shadow-cyan-500/20"
              >
                Go to Dashboard
              </Link>
            ) : (
              <button
                onClick={() => { handleLogin(); setMobileMenuOpen(false); }}
                className="w-full px-5 py-3.5 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 text-white text-base font-semibold shadow-lg shadow-cyan-500/20"
              >
                Get Started
              </button>
            )}
            <a
              href={EMPLOYEE_LOGIN_URL}
              className="flex items-center justify-center gap-1.5 py-1 text-sm font-medium text-slate-400 hover:text-slate-200 transition-colors"
            >
              <LockIcon className="w-3.5 h-3.5" />
              Employee Login
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
