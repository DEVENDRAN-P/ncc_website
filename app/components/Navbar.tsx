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
import BrandText from './BrandText';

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

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const isActive = (href: string) => {
    if (href === '/') return location.pathname === '/';
    return location.pathname.startsWith(href);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm'
          : 'bg-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" onClick={scrollToTop} className="flex items-center gap-3 flex-shrink-0">
            <div className="w-9 h-9 rounded-full flex items-center justify-center overflow-hidden">
              <img src="/cit-logo.png" alt="CIT" className="w-7 h-7 object-contain" />
            </div>
            <div className="w-9 h-9 rounded-full flex items-center justify-center overflow-hidden">
              <img src="/ncc-logo-.png" alt="NCC" className="w-7 h-7 object-contain" />
            </div>
            <div className="hidden sm:block">
              <BrandText className="font-bold text-base tracking-tight" />
              <p className="text-[#6B7280] text-[10px] leading-tight -mt-0.5">Chennai Institute of Technology</p>
            </div>
          </Link>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={scrollToTop}
                className={`relative px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                  isActive(link.href)
                    ? 'text-[#0B2E59]'
                    : 'text-[#6B7280] hover:text-[#0B2E59]'
                }`}
              >
                {link.label}
                {isActive(link.href) && (
                  <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#D4A017] rounded-full" />
                )}
              </Link>
            ))}
          </div>

          {/* Desktop right side */}
          <div className="hidden lg:flex items-center gap-3">
            {user ? (
              <>
                <Link
                  to="/admin"
                  className="flex items-center gap-1.5 bg-[#0B2E59] hover:bg-[#0B2E59]/90 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors"
                >
                  <User className="w-3.5 h-3.5" />
                  {userData?.displayName || 'Admin'}
                </Link>
                <button
                  onClick={logout}
                  className="text-[#6B7280] hover:text-[#D32F2F] text-xs font-medium transition-colors"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="text-[#6B7280] hover:text-[#0B2E59] text-sm font-medium transition-colors"
              >
                Login
              </Link>
            )}
            <Link
              to="/join"
              className="inline-flex items-center justify-center rounded-lg bg-[#0B2E59] hover:bg-[#0B2E59]/90 text-white text-sm font-semibold h-9 px-5 transition-colors"
            >
              Join NCC
            </Link>
          </div>

          {/* Mobile hamburger */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <button className="text-[#0B2E59] p-1.5 rounded-md hover:bg-gray-100 transition-colors">
                {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-white border-l border-gray-100 w-72 p-0">
              <div className="flex flex-col h-full">
                  <div className="flex items-center gap-3 px-6 py-5 border-b border-gray-100">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center overflow-hidden">
                    <img src="/cit-logo.png" alt="CIT" className="w-6 h-6 object-contain" />
                  </div>
                  <div className="w-8 h-8 rounded-full flex items-center justify-center overflow-hidden">
                    <img src="/ncc-logo-.png" alt="NCC" className="w-6 h-6 object-contain" />
                  </div>
                  <BrandText className="font-bold text-base" />
                </div>

                <nav className="flex flex-col px-4 py-4 gap-0.5 flex-1">
                  {NAV_LINKS.map((link) => (
                    <SheetClose asChild key={link.href}>
                      <Link
                        to={link.href}
                        onClick={() => { setOpen(false); scrollToTop(); }}
                        className={`block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                          isActive(link.href)
                            ? 'text-[#0B2E59] bg-[#0B2E59]/5'
                            : 'text-[#6B7280] hover:text-[#0B2E59] hover:bg-gray-50'
                        }`}
                      >
                        {link.label}
                      </Link>
                    </SheetClose>
                  ))}
                </nav>

                <div className="px-4 py-4 border-t border-gray-100 space-y-2">
                  {user ? (
                    <>
                      <div className="text-[#6B7280] text-xs px-3 mb-2">
                        Signed in as <span className="text-[#0B2E59] font-medium">{userData?.displayName || user.email}</span>
                      </div>
                      <SheetClose asChild>
                        <Link
                          to="/admin"
                          onClick={() => setOpen(false)}
                          className="flex items-center gap-2 w-full px-3 py-2.5 rounded-lg text-sm font-medium text-[#0B2E59] hover:bg-gray-50 transition-colors"
                        >
                          <User className="w-4 h-4" />
                          Dashboard
                        </Link>
                      </SheetClose>
                      <SheetClose asChild>
                        <button
                          onClick={() => { logout(); setOpen(false); }}
                          className="flex items-center gap-2 w-full px-3 py-2.5 rounded-lg text-sm font-medium text-[#6B7280] hover:text-[#D32F2F] hover:bg-gray-50 transition-colors"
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
                        className="flex items-center gap-2 w-full px-3 py-2.5 rounded-lg text-sm font-medium text-[#6B7280] hover:text-[#0B2E59] hover:bg-gray-50 transition-colors"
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
                      className="flex items-center justify-center w-full rounded-lg bg-[#0B2E59] hover:bg-[#0B2E59]/90 text-white text-sm font-semibold h-10 px-4 transition-colors"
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
