'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { CartDrawer, CartEntry } from '@/components/CartDrawer';
import { StoreFooter } from '@/components/StoreFooter';
import { StoreHeader } from '@/components/StoreHeader';
import { allCollectionsDirectory, dummyContact } from '@/lib/store-data';

const PAGE_SIZE = 18;

export default function CollectionsPage() {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [cartItems, setCartItems] = useState<CartEntry[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutDone, setCheckoutDone] = useState(false);
  const [accountModalOpen, setAccountModalOpen] = useState(false);

  const totalPages = Math.ceil(allCollectionsDirectory.length / PAGE_SIZE);
  const startIdx = (currentPage - 1) * PAGE_SIZE;
  const visibleCollections = allCollectionsDirectory.slice(startIdx, startIdx + PAGE_SIZE);

  const navigateWithQuery = (query: string) => {
    const trimmed = query.trim();
    router.push(trimmed ? `/?q=${encodeURIComponent(trimmed)}` : '/');
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="top">
      <StoreHeader
        search={search}
        onSearchChange={setSearch}
        onSelectQuery={navigateWithQuery}
        cartCount={cartItems.reduce((sum, entry) => sum + entry.quantity, 0)}
        onOpenCart={() => setCartOpen(true)}
        onOpenAccount={() => setAccountModalOpen(true)}
      />

      <main>
        <div className="container">
          <div className="page-sub-header">
            <nav aria-label="Breadcrumb">
              <ol className="breadcrumb-list">
                <li className="breadcrumb-item">
                  <Link href="/" className="breadcrumb-link">
                    Home
                  </Link>
                  <ChevronRight size={13} aria-hidden="true" />
                </li>
                <li className="breadcrumb-item">
                  <span>All collections</span>
                </li>
              </ol>
            </nav>
          </div>

          <section className="collection-list-section">
            <header className="page-header-centered">
              <h1 className="page-title-h1">All collections</h1>
            </header>

            <div className="collection-overlay-grid">
              {visibleCollections.map((collection) => (
                <Link
                  key={collection.name}
                  href={`/?q=${encodeURIComponent(collection.query)}`}
                  className="collection-block-item"
                >
                  <img
                    src={collection.image}
                    alt={collection.name}
                    className="collection-block-item-image"
                  />
                  <p className="collection-block-item-title">{collection.name}</p>
                </Link>
              ))}
            </div>

            {totalPages > 1 && (
              <nav className="collections-pagination" aria-label="Pagination">
                <button
                  type="button"
                  className="pagination-nav-btn"
                  disabled={currentPage === 1}
                  onClick={() => handlePageChange(currentPage - 1)}
                >
                  <ChevronLeft size={14} /> Previous
                </button>

                <div className="pagination-numbers">
                  {Array.from({ length: totalPages }).map((_, idx) => {
                    const page = idx + 1;
                    return (
                      <button
                        key={page}
                        type="button"
                        className={`pagination-page-btn ${currentPage === page ? 'is-active' : ''}`}
                        onClick={() => handlePageChange(page)}
                        aria-current={currentPage === page ? 'page' : undefined}
                      >
                        {page}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  className="pagination-nav-btn"
                  disabled={currentPage === totalPages}
                  onClick={() => handlePageChange(currentPage + 1)}
                >
                  Next <ChevronRight size={14} />
                </button>
              </nav>
            )}
          </section>
        </div>
      </main>

      <StoreFooter onSelectQuery={navigateWithQuery} />

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={(key, delta) =>
          setCartItems((prev) =>
            prev
              .map((item) => (item.key === key ? { ...item, quantity: item.quantity + delta } : item))
              .filter((item) => item.quantity > 0)
          )
        }
        onRemove={(key) => setCartItems((prev) => prev.filter((item) => item.key !== key))}
        onCheckout={() => setCheckoutDone(true)}
        checkoutDone={checkoutDone}
      />

      {accountModalOpen && (
        <div className="modal-overlay" onClick={() => setAccountModalOpen(false)}>
          <div
            className="quickview-modal"
            style={{ width: 'min(440px, 100%)', gridTemplateColumns: '1fr' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => setAccountModalOpen(false)}
              aria-label="Close account dialog"
            >
              <X size={20} />
            </button>
            <div>
              <h2 className="section-heading-h3">My Account ({dummyContact.brandName})</h2>
              <p style={{ margin: '8px 0 18px', fontSize: 14 }}>
                Demo storefront account preview. Need help with an order? Reach our dummy support line at{' '}
                <strong>{dummyContact.phone}</strong> or <strong>{dummyContact.email}</strong>.
              </p>
              <button
                type="button"
                className="btn-primary btn-full"
                onClick={() => setAccountModalOpen(false)}
              >
                Continue browsing
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
