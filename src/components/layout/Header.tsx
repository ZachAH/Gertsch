import { useEffect, useState } from 'react';
import { Menu, Trees, X } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Button } from '../ui/Button';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 30);

    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-forest-950/95 shadow-lg shadow-black/30 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="content-width px-6 sm:px-8 lg:px-12">
        <div className="flex h-20 items-center justify-between border-b border-white/10">
          <Link to="/" className="flex items-center gap-3 text-white">
            <span className="flex h-11 w-11 items-center justify-center rounded-sm border border-white/15 bg-white/5">
              <Trees className="h-5 w-5 text-ember" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ember">Commercial Forestry</p>
              <p className="text-lg font-extrabold uppercase tracking-tight">Gertsch All Seasons LLC</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `text-sm font-semibold uppercase tracking-[0.12em] transition ${
                    isActive ? 'text-ember' : 'text-white/80 hover:text-white'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Button to="/contact" className="px-4 py-2.5 text-xs">
              Discuss Your Project
            </Button>
          </nav>

          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setIsOpen((value) => !value)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-white/15 bg-white/5 text-white lg:hidden"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {isOpen ? (
          <div className="border-b border-white/10 bg-forest-950/95 py-6 lg:hidden">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `text-sm font-semibold uppercase tracking-[0.12em] ${
                      isActive ? 'text-ember' : 'text-white/80'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <Button to="/contact" className="mt-2 w-full" onClick={() => setIsOpen(false)}>
                Discuss Your Project
              </Button>
            </div>
          </div>
        ) : null}
      </div>
    </header>
  );
}
