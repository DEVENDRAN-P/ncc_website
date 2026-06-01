import { useState, useEffect } from 'react';
import { Menu, X, LogIn, User } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from '@/components/ui/sheet';
import { useAuth } from '@/app/context/AuthContext';

const NAV_LINKS = [
  { label: 'Home',         href: '/' },
  { label: 'About NCC',    href: '/about' },
  { label: 'Activities',   href: '/activities' },
  { label: 'Achievements', href: '/achievements' },
  { label: 'Gallery',      href: '/gallery' },
  { label: 'Alumni',       href: '/alumni' },
  { label: 'Contact',      href: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { user, userData, logout } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === '/') return location.pathname === '/';
    return location.pathname.startsWith(href);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0A2342]/95 backdrop-blur-md shadow-lg shadow-black/20'
          : 'bg-[#0A2342]/80 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 flex-shrink-0">
            <img src="/cit-logo.svg" alt="CIT" className="h-8 w-auto" />
            <span className="text-white font-bold text-lg tracking-wider">CIT NCC</span>
          </Link>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`transition-colors duration-200 text-sm font-medium tracking-wide ${
                  isActive(link.href)
                    ? 'text-[#F4B400]'
                    : 'text-white/85 hover:text-[#F4B400]'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop right side */}
          <div className="hidden lg:flex items-center gap-3">
            {user ? (
              <>
                <Link
                  to="/admin"
                  className="flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors"
                >
                  <User className="w-3.5 h-3.5" />
                  {userData?.displayName || 'Admin'}
                </Link>
                <button
                  onClick={logout}
                  className="text-white/50 hover:text-white text-xs font-medium transition-colors"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="flex items-center gap-1.5 text-white/70 hover:text-[#F4B400] text-sm font-medium transition-colors"
              >
                <LogIn className="w-4 h-4" />
                Login
              </Link>
            )}
            <Link
              to="/join"
              className="inline-flex items-center justify-center rounded-md bg-[#D62828] hover:bg-[#b52020] text-white text-sm font-medium h-9 px-4 py-2 shadow-md transition-colors"
            >
              Join NCC
            </Link>
          </div>

          {/* Mobile hamburger */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <button className="text-white p-1.5 rounded-md hover:bg-white/10 transition-colors">
                {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="bg-[#0A2342] border-l border-white/10 w-64 p-0"
            >
              <div className="flex flex-col h-full">
                {/* Mobile header */}
                <div className="flex items-center gap-2 px-6 py-5 border-b border-white/10">
                  <img src="/cit-logo.svg" alt="CIT" className="h-7 w-auto" />
                  <span className="text-white font-bold text-lg">CIT NCC</span>
                </div>

                {/* Mobile links */}
                <nav className="flex flex-col px-4 py-4 gap-1 flex-1">
                  {NAV_LINKS.map((link) => (
                    <SheetClose asChild key={link.href}>
                      <Link
                        to={link.href}
                        onClick={() => setOpen(false)}
                        className={`block px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                          isActive(link.href)
                            ? 'text-[#F4B400] bg-[#F4B400]/10'
                            : 'text-white/85 hover:text-[#F4B400] hover:bg-white/5'
                        }`}
                      >
                        {link.label}
                      </Link>
                    </SheetClose>
                  ))}
                </nav>

                {/* Mobile auth & join */}
                <div className="px-4 py-4 border-t border-white/10 space-y-2">
                  {user ? (
                    <>
                      <div className="text-white/50 text-xs px-3 mb-2">
                        Signed in as <span className="text-white/80">{userData?.displayName || user.email}</span>
                      </div>
                      <SheetClose asChild>
                        <Link
                          to="/admin"
                          onClick={() => setOpen(false)}
                          className="flex items-center gap-2 w-full px-3 py-2 rounded-lg text-sm font-medium text-white/85 hover:text-[#F4B400] hover:bg-white/5 transition-colors"
                        >
                          <User className="w-4 h-4" />
                          Dashboard
                        </Link>
                      </SheetClose>
                      <SheetClose asChild>
                        <button
                          onClick={() => { logout(); setOpen(false); }}
                          className="flex items-center gap-2 w-full px-3 py-2 rounded-lg text-sm font-medium text-white/50 hover:text-white hover:bg-white/5 transition-colors"
                        >
                          Logout
                        </button>
                      </SheetClose>
                    </>
                  ) : (
                    <SheetClose asChild>
                      <Link
                        to="/login"
                        onClick={() => setOpen(false)}
                        className="flex items-center gap-2 w-full px-3 py-2 rounded-lg text-sm font-medium text-white/85 hover:text-[#F4B400] hover:bg-white/5 transition-colors"
                      >
                        <LogIn className="w-4 h-4" />
                        Login
                      </Link>
                    </SheetClose>
                  )}
                  <SheetClose asChild>
                    <Link
                      to="/join"
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-center w-full rounded-md bg-[#D62828] hover:bg-[#b52020] text-white text-sm font-medium h-10 px-4 transition-colors"
                    >
                      Join NCC
                    </Link>
                  </SheetClose>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
