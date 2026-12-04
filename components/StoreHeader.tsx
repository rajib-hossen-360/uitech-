'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, Menu, Search, ShoppingCart, User, X } from 'lucide-react';
import { navMenus } from '@/lib/store-data';

type StoreHeaderProps = {
  search: string;
  onSearchChange: (value: string) => void;
  onSelectQuery: (query: string) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenAccount: () => void;
};

export function StoreHeader({
  search,
  onSearchChange,
  onSelectQuery,
  cartCount,
  onOpenCart,
  onOpenAccount,
}: StoreHeaderProps) {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const openMegaMenu = navMenus.find((item) => item.label === activeMenu);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    onSelectQuery(search.trim());
  };

  return (
    <>
      <div className="announcement-bar">
        <div className="container">Shop Thousands of Gadgets &amp; Tech with Free Delivery</div>
      </div>

      <header
        className="site-header"
        onMouseLeave={() => setActiveMenu(null)}
      >
        <div className="header-main">
          <div className="container header-inner">
            <div className="header-left">
              <button
                type="button"
                className="mobile-menu-toggle"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label="Toggle navigation menu"
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <X size={24} /> : <Menu size={24} />}
              </button>

              <Link
                href="/"
                className="header-logo"
                aria-label="Uitech home"
                onClick={() => onSearchChange('')}
              >
                <svg
                  className="header-logo-mark"
                  viewBox="0 0 40 40"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <rect width="40" height="40" rx="9" fill="#00badb" />
                  <path
                    d="M12 11.5V21C12 25.8 15.55 29.2 20 29.2C24.45 29.2 28 25.8 28 21V17"
                    stroke="#ffffff"
                    strokeWidth="3.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="28" cy="11.5" r="2.7" fill="#1e2d7d" />
                </svg>
                <span className="header-logo-text">
                  <strong>
                    Ui<span className="logo-accent">tech</span>
                  </strong>
                  <small>the gadget &amp; tech store</small>
                </span>
              </Link>
            </div>

            <form className="header-search" onSubmit={handleSubmit} role="search">
              <input
                id="header-search-input"
                name="q"
                type="search"
                value={search}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search..."
                aria-label="Search products"
              />
              {search && (
                <button
                  type="button"
                  className="header-search-clear"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search"
                >
                  <X size={16} />
                </button>
              )}
              <button type="submit" className="header-search-submit" aria-label="Search">
                <Search size={20} strokeWidth={2.2} />
              </button>
            </form>

            <div className="header-actions">
              <button type="button" className="header-account" onClick={onOpenAccount}>
                <User size={22} className="header-action-icon-mobile" />
                <span className="header-account-text">
                  <small>Login / Signup</small>
                  <strong>My account</strong>
                </span>
              </button>

              <span className="header-divider" aria-hidden="true" />

              <button type="button" className="header-cart" onClick={onOpenCart} aria-label={`Cart with ${cartCount} items`}>
                <span className="cart-icon-wrap">
                  <ShoppingCart size={23} strokeWidth={1.9} />
                  <span className="cart-count-badge">{cartCount}</span>
                </span>
                <span className="header-cart-label">Cart</span>
              </button>
            </div>
          </div>
        </div>

        <nav className="nav-bar" aria-label="Primary navigation">
          <div className="container nav-bar-inner">
            {navMenus.map((item) => {
              const isActive = activeMenu === item.label;
              return (
                <button
                  key={item.label}
                  type="button"
                  className={`nav-link ${isActive ? 'is-active' : ''}`}
                  onMouseEnter={() => setActiveMenu(item.label)}
                  onClick={() => {
                    onSelectQuery(item.query);
                    setActiveMenu(null);
                  }}
                >
                  <span>{item.label}</span>
                  <ChevronDown size={14} strokeWidth={2.2} />
                </button>
              );
            })}
          </div>

          {openMegaMenu && (
            <div className="mega-menu" role="region" aria-label={`${openMegaMenu.label} menu`}>
              <div className="container mega-menu-grid" style={{ gridTemplateColumns: `repeat(${openMegaMenu.columns.length}, minmax(0, 1fr))` }}>
                {openMegaMenu.columns.map((col) => (
                  <div key={col.heading} className="mega-menu-col">
                    <p className="mega-menu-heading">{col.heading}</p>
                    <ul>
                      {col.links.map((link) => (
                        <li key={link.label}>
                          <button
                            type="button"
                            onClick={() => {
                              onSelectQuery(link.query);
                              setActiveMenu(null);
                            }}
                          >
                            {link.label}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}
        </nav>

        {mobileOpen && (
          <div className="mobile-drawer-overlay" onClick={() => setMobileOpen(false)}>
            <div className="mobile-drawer" onClick={(e) => e.stopPropagation()}>
              <div className="mobile-drawer-header">
                <span>Menu</span>
                <button type="button" onClick={() => setMobileOpen(false)} aria-label="Close menu">
                  <X size={20} />
                </button>
              </div>
              <div className="mobile-drawer-list">
                {navMenus.map((item) => (
                  <div key={item.label} className="mobile-drawer-group">
                    <button
                      type="button"
                      className="mobile-drawer-title"
                      onClick={() => {
                        onSelectQuery(item.query);
                        setMobileOpen(false);
                      }}
                    >
                      {item.label}
                    </button>
                    <div className="mobile-drawer-sublinks">
                      {item.columns.slice(0, 3).map((col) => (
                        <button
                          key={col.heading}
                          type="button"
                          onClick={() => {
                            onSelectQuery(col.links[0]?.query ?? item.query);
                            setMobileOpen(false);
                          }}
                        >
                          {col.heading}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
