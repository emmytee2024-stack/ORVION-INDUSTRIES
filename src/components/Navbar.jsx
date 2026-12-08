import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Menu, Moon, Sun, X } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Brand from './Brand';
import { ROUTES } from '../config/siteLinks';

const developerLinks = [
  { label: 'Developer overview', to: ROUTES.developers },
  { label: 'Integration areas', to: ROUTES.developerAreas },
  { label: 'Contact the team', to: ROUTES.contact },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [developersOpen, setDevelopersOpen] = useState(false);
  const [theme, setTheme] = useState(() => window.localStorage.getItem('orivon-theme') || 'dark');
  const location = useLocation();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    window.localStorage.setItem('orivon-theme', theme);
  }, [theme]);

  useEffect(() => {
    setMenuOpen(false);
    setDevelopersOpen(false);
  }, [location.pathname, location.hash]);

  const closeMenus = () => {
    setMenuOpen(false);
    setDevelopersOpen(false);
  };

  const toggleTheme = () => setTheme((current) => current === 'dark' ? 'light' : 'dark');

  return (
    <header className="site-header">
      <div className="container nav-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          <NavLink className="nav-link" to={ROUTES.home}>Home</NavLink>
          <NavLink className="nav-link" to={ROUTES.about}>Story</NavLink>
          <NavLink className="nav-link" to={ROUTES.pricing}>Pricing</NavLink>
          <NavLink className="nav-link" to={ROUTES.selfHosting}>Self-hosted</NavLink>
          <div className="nav-dropdown-wrap">
            <button
              className="nav-link nav-dropdown-trigger"
              type="button"
              aria-expanded={developersOpen}
              aria-controls="developers-menu"
              onClick={() => setDevelopersOpen((open) => !open)}
            >
              Developers <ChevronDown size={13} strokeWidth={1.7} />
            </button>
            <AnimatePresence>
              {developersOpen && (
                <motion.div
                  id="developers-menu"
                  className="nav-dropdown"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.18 }}
                >
                  {developerLinks.map(({ label, to }) => (
                    <Link to={to} key={label} onClick={closeMenus}>
                      {label}<ArrowUpRight size={13} />
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>
        <div className="nav-actions">
          <button
            className="theme-toggle"
            type="button"
            aria-label="Toggle theme"
            aria-pressed={theme === 'light'}
            onClick={toggleTheme}
          >
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          </button>
          <Link className="button button-small button-secondary nav-free" to={ROUTES.suite}>Explore</Link>
          <Link className="button button-small button-primary nav-cta" to={ROUTES.contact}>Contact Sales</Link>
          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            className="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
          >
            <Link to={ROUTES.home} onClick={closeMenus}>Home <ArrowUpRight size={15} /></Link>
            <Link to={ROUTES.about} onClick={closeMenus}>Story <ArrowUpRight size={15} /></Link>
            <Link to={ROUTES.pricing} onClick={closeMenus}>Pricing <ArrowUpRight size={15} /></Link>
            <Link to={ROUTES.selfHosting} onClick={closeMenus}>Self-hosted <ArrowUpRight size={15} /></Link>
            <Link to={ROUTES.developers} onClick={closeMenus}>Developers <ArrowUpRight size={15} /></Link>
            <Link to={ROUTES.integrations} onClick={closeMenus}>Integrations <ArrowUpRight size={15} /></Link>
            <Link to={ROUTES.contact} onClick={closeMenus}>Contact Sales <ArrowUpRight size={15} /></Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
