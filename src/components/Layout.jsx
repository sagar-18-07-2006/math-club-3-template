import { NavLink, Link } from 'react-router-dom';
import { Moon, Sun, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { navLinks } from '../data/siteData.js';

export default function Layout({ children, theme, toggleTheme, onNavigate }) {
  const [open, setOpen] = useState(false);
  const handleClick = (path) => {
    setOpen(false);
    onNavigate(path);
  };
  return (
    <>
      <header className="navbar">
        <Link className="brand" to="/" onClick={(e) => { e.preventDefault(); handleClick('/'); }}>
          <span className="brand-mark">∫</span>
          <span><strong>Math Club</strong><small>IIIT Raichur</small></span>
        </Link>
        <nav className={open ? 'nav-links open' : 'nav-links'}>
          {navLinks.map(link => (
            <NavLink key={link.path} to={link.path} onClick={(e) => { e.preventDefault(); handleClick(link.path); }}>
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="nav-actions">
          <button className="icon-btn" onClick={toggleTheme} aria-label="Toggle theme">{theme === 'dark' ? <Sun size={18}/> : <Moon size={18}/>}</button>
          <button className="icon-btn mobile-menu" onClick={() => setOpen(!open)} aria-label="Open menu">{open ? <X/> : <Menu/>}</button>
        </div>
      </header>
      <main>{children}</main>
      <footer className="footer">
        <div><strong>Mathematics Club, IIIT Raichur</strong><p>Exploring proofs, patterns, problems, and beautiful abstractions.</p></div>
        <div className="footer-links">{navLinks.slice(0, 6).map(link => <Link key={link.path} to={link.path}>{link.label}</Link>)}</div>
        <p className="credit">Developed by the Mathematics Club web team.</p>
      </footer>
    </>
  );
}
