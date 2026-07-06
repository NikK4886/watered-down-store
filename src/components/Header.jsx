import { useState } from 'react';
import { useStore } from '../context/StoreContext';
import logoImage from '../assets/images/logo.png';

export default function Header({ route, navigate }) {
  const { cartCount, searchQuery, setSearchQuery, showToast } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);

  const submitSearch = (event) => {
    event.preventDefault();
    navigate('/shop');
    setMenuOpen(false);
  };

  const handleSearchChange = (event) => {
    const rawValue = event.target.value;
    const cleanValue = rawValue.replace(/[^a-zA-Z0-9\s-]/g, '');
    if (rawValue !== cleanValue) {
      showToast('Special characters were removed. Search using letters, numbers, spaces, or hyphens.', 'error');
    }
    setSearchQuery(cleanValue);
  };

  const navItems = [
    ['/', 'Home'],
    ['/shop', 'Shop'],
    ['/shop?category=Sports%20Hydration', 'Athletes'],
    ['/help', 'Help'],
  ];

  return (
    <header className="site-header">
      <div className="header-main content-shell">
        <button className="brand" type="button" onClick={() => navigate('/')}>
          <img className="brand-logo" src={logoImage} alt="Watered Down bottle mascot logo" />
          <span>
            <strong>WATERED DOWN</strong>
            <small>HYDRATION DEVICES</small>
          </span>
        </button>

        <button
          className="menu-button"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          Menu
        </button>

        <nav id="primary-navigation" className={menuOpen ? 'nav-links nav-links--open' : 'nav-links'}>
          {navItems.map(([path, label]) => (
            <button
              className={route === path ? 'nav-link nav-link--active' : 'nav-link'}
              type="button"
              key={path}
              onClick={() => {
                navigate(path);
                setMenuOpen(false);
              }}
            >
              {label}
            </button>
          ))}
        </nav>

        <form className="header-search" role="search" onSubmit={submitSearch}>
          <label className="sr-only" htmlFor="site-search">
            Search products
          </label>
          <input
            id="site-search"
            type="search"
            value={searchQuery}
            onChange={handleSearchChange}
            placeholder="Search hydration devices"
          />
          <button type="submit">Search</button>
        </form>

        <button className="cart-button" type="button" onClick={() => navigate('/cart')}>
          <span aria-hidden="true">🛒</span>
          Cart
          <span className="cart-count" aria-label={`${cartCount} items in cart`}>
            {cartCount}
          </span>
        </button>
      </div>
    </header>
  );
}
