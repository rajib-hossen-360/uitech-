'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { X } from 'lucide-react';
import { CartDrawer, CartEntry } from '@/components/CartDrawer';
import { FeaturedProductCard } from '@/components/FeaturedProductCard';
import { ProductCarousel } from '@/components/ProductCarousel';
import { StoreFooter } from '@/components/StoreFooter';
import { StoreHeader } from '@/components/StoreHeader';
import {
  allSearchableProducts,
  amazfitCarousel,
  amazfitFeatured,
  aosuCarousel,
  aosuFeatured,
  bangeCarousel,
  bangeFeatured,
  BlogPost,
  blogPostsPrimary,
  blogPostsReviews,
  colmiCarousel,
  colmiFeatured,
  dummyContact,
  heroSlides,
  IMG,
  magcubicCarousel,
  northEdgeCarousel,
  northEdgeFeatured,
  popularCollections,
  ProductItem,
  smartHomeCollections,
  topBrands,
} from '@/lib/store-data';

function PromoSlideshow({
  id,
  image,
  title,
  subtitle,
  cta,
  onAction,
}: {
  id?: string;
  image: string;
  title: string;
  subtitle: string;
  cta?: string;
  onAction?: () => void;
}) {
  return (
    <section
      id={id}
      className="hero-slideshow"
      style={{
        backgroundImage: `linear-gradient(180deg, rgba(14, 24, 68, 0.56), rgba(14, 24, 68, 0.72)), url(${image})`,
      }}
    >
      <div className="hero-slideshow-content">
        <h2 className="hero-h1">{title}</h2>
        <p className="hero-subtitle">{subtitle}</p>
        {cta && (
          <div className="hero-cta-wrap">
            <button type="button" className="btn-primary" onClick={onAction}>
              {cta}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default function Home() {
  const [search, setSearch] = useState('');
  const [activeSlide, setActiveSlide] = useState(0);
  const [cartItems, setCartItems] = useState<CartEntry[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutDone, setCheckoutDone] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<ProductItem | null>(null);
  const [quickQty, setQuickQty] = useState(1);
  const [accountModalOpen, setAccountModalOpen] = useState(false);
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get('q');
    if (q) setSearch(q);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const searchResults = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return [];
    return allSearchableProducts.filter((item) =>
      `${item.title} ${item.brand} ${item.category}`.toLowerCase().includes(query)
    );
  }, [search]);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, entry) => sum + entry.quantity, 0),
    [cartItems]
  );

  const handleAddToCart = (product: ProductItem, quantity = 1, variant?: string) => {
    const key = `${product.id}::${variant || 'default'}`;
    setCheckoutDone(false);
    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { key, product, quantity, variant }];
    });
    setCartOpen(true);
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const handleSelectQuery = (query: string) => {
    setSearch(query);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentHero = heroSlides[activeSlide];
  const isSearching = search.trim().length > 0;

  return (
    <div id="top">
      <StoreHeader
        search={search}
        onSearchChange={setSearch}
        onSelectQuery={handleSelectQuery}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenAccount={() => setAccountModalOpen(true)}
      />

      <main>
        {isSearching && (
          <section className="section-block container" aria-label="Search results">
            <div className="search-results-bar">
              <div>
                <h2 className="section-heading-h3">
                  Results for &ldquo;{search.trim()}&rdquo; ({searchResults.length})
                </h2>
              </div>
              <button type="button" className="section-link" onClick={() => setSearch('')}>
                Clear search
              </button>
            </div>

            {searchResults.length > 0 ? (
              <div className="search-results-grid">
                {searchResults.map((product) => (
                  <article
                    key={`search-${product.id}`}
                    className="product-cell"
                    onClick={() => {
                      setQuickQty(1);
                      setQuickViewProduct(product);
                    }}
                  >
                    {product.saveBadge && (
                      <span className="product-sale-ribbon">{product.saveBadge}</span>
                    )}
                    <div className="product-cell-image">
                      <img src={product.image} alt={product.title} />
                    </div>
                    <div className="product-cell-body">
                      <h3 className="product-cell-title">{product.title}</h3>
                      <div className="product-cell-price">
                        <span className={product.compareAt ? 'price-sale' : 'price-regular'}>
                          £{product.price.toFixed(2)}
                        </span>
                        {product.compareAt && (
                          <del className="price-compare">£{product.compareAt.toFixed(2)}</del>
                        )}
                      </div>
                      <div className="product-cell-reviews">
                        <span className="stars-row">
                          {Array.from({ length: 5 }).map((_, idx) => (
                            <span
                              key={idx}
                              className={
                                product.reviews > 0 && idx < product.rating
                                  ? 'star-filled'
                                  : 'star-empty'
                              }
                            >
                              ★
                            </span>
                          ))}
                        </span>
                        <span className="review-count">
                          {product.reviews > 0 ? `${product.reviews} reviews` : 'No reviews'}
                        </span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="search-results-bar">
                <span>No matching products found. Try &ldquo;Amazfit&rdquo;, &ldquo;Projector&rdquo;, or &ldquo;Ring&rdquo;.</span>
              </div>
            )}
          </section>
        )}

        {/* 1. 5-Slide Full-Bleed Hero Slideshow */}
        <section
          className="hero-slideshow"
          style={{
            backgroundImage: `linear-gradient(180deg, rgba(14, 24, 68, 0.56), rgba(14, 24, 68, 0.72)), url(${currentHero.image})`,
          }}
        >
          <div className="hero-slideshow-content">
            <h1 className="hero-h1">{currentHero.title}</h1>
            <p className="hero-subtitle">{currentHero.subtitle}</p>
            <div className="hero-cta-wrap">
              <a href={currentHero.target} className="btn-primary">
                {currentHero.cta}
              </a>
            </div>
          </div>

          <div className="hero-dots" role="tablist" aria-label="Hero slides">
            {heroSlides.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                className={idx === activeSlide ? 'is-active' : ''}
                onClick={() => setActiveSlide(idx)}
                aria-label={`Go to slide ${idx + 1}: ${slide.title}`}
              />
            ))}
          </div>
        </section>

        {/* 2. Collection Grid 1: Popular Collections */}
        <section className="section-block container" id="popular-collections">
          <div className="section-header">
            <h2 className="section-heading-h3">Popular Collections</h2>
            <Link href="/collections" className="section-link">
              View all
            </Link>
          </div>
          <div className="collection-grid-6">
            {popularCollections.map((col) => (
              <button
                key={col.name}
                type="button"
                className="collection-tile"
                onClick={() => handleSelectQuery(col.query)}
              >
                <span className="collection-tile-image">
                  <img src={col.image} alt={col.name} />
                </span>
                <span className="collection-tile-label">{col.name}</span>
              </button>
            ))}
          </div>
        </section>

        {/* 3-5. AMAZFIT Brand Showcase */}
        <div className="section-block-lg" id="amazfit-showcase">
          <PromoSlideshow
            image={IMG.watch2}
            title="AMAZFIT Smart Watches – Powerful Health Tracking, Built for Everyday Life"
            subtitle="Precision GPS, vibrant AMOLED screens, and multi-week battery life built to keep pace with every workout."
            cta="Shop Collection"
            onAction={() => handleSelectQuery('Amazfit')}
          />
        </div>
        <FeaturedProductCard product={amazfitFeatured} onAddToCart={handleAddToCart} />
        <ProductCarousel
          title="Advanced Health Tracking Smart Watches from AMAZFIT"
          products={amazfitCarousel}
          onViewAll={() => handleSelectQuery('Amazfit')}
          onSelectProduct={(p) => {
            setQuickQty(1);
            setQuickViewProduct(p);
          }}
        />

        {/* 6-8. COLMI Brand Showcase */}
        <div className="section-block-lg" id="colmi-showcase">
          <PromoSlideshow
            image={IMG.ring1}
            title="COLMI Smart Rings – Stylish Wearables for Health & Fitness"
            subtitle="Discrete 24/7 heart rate, blood oxygen, and sleep insights inside a sleek titanium-alloy ring."
            cta="Shop Collection"
            onAction={() => handleSelectQuery('COLMI')}
          />
        </div>
        <FeaturedProductCard product={colmiFeatured} onAddToCart={handleAddToCart} />
        <ProductCarousel
          title="Track your Health & Fitness with COLMI"
          products={colmiCarousel}
          onViewAll={() => handleSelectQuery('COLMI')}
          onSelectProduct={(p) => {
            setQuickQty(1);
            setQuickViewProduct(p);
          }}
        />

        {/* 9. Blog Grid 1: The Gadget & Tech Blog */}
        <section className="section-block container" id="tech-blog">
          <div className="section-header">
            <h2 className="section-heading-h3">The Gadget &amp; Tech Blog</h2>
            <a href="#tech-reviews" className="section-link">View all</a>
          </div>
          <div className="blog-grid-4">
            {blogPostsPrimary.map((post) => (
              <article
                key={post.title}
                className="blog-card"
                onClick={() => setActivePost(post)}
              >
                <div className="blog-card-image">
                  <img src={post.image} alt={post.title} />
                </div>
                <h3>{post.title}</h3>
                <time>{post.date}</time>
              </article>
            ))}
          </div>
        </section>

        {/* 10-12. AOSU Brand Showcase */}
        <div className="section-block-lg" id="aosu-showcase">
          <PromoSlideshow
            image={IMG.camera2}
            title="AOSU Smart Home Security – Protect Your Home Today"
            subtitle="Wire-free 5MP doorbells and solar outdoor cameras with smart alerts and zero monthly subscription fees."
            cta="Shop Collections"
            onAction={() => handleSelectQuery('AOSU')}
          />
        </div>
        <FeaturedProductCard product={aosuFeatured} onAddToCart={handleAddToCart} />
        <ProductCarousel
          title="Shop the AOSU Smart Home Security Range"
          products={aosuCarousel}
          onViewAll={() => handleSelectQuery('AOSU')}
          onSelectProduct={(p) => {
            setQuickQty(1);
            setQuickViewProduct(p);
          }}
        />

        {/* 13. Collection Grid 2: Smart Tech for a Smarter Home */}
        <section className="section-block container">
          <div className="section-header">
            <h2 className="section-heading-h3">
              Discover and Shop More Smart Tech for a Smarter Home
            </h2>
            <Link href="/collections" className="section-link">
              View all
            </Link>
          </div>
          <div className="collection-grid-6">
            {smartHomeCollections.map((col) => (
              <button
                key={col.name}
                type="button"
                className="collection-tile"
                onClick={() => handleSelectQuery(col.query)}
              >
                <span className="collection-tile-image">
                  <img src={col.image} alt={col.name} />
                </span>
                <span className="collection-tile-label">{col.name}</span>
              </button>
            ))}
          </div>
        </section>

        {/* 14-16. BANGE Brand Showcase */}
        <div className="section-block-lg" id="bange-showcase">
          <PromoSlideshow
            image={IMG.bag1}
            title="BANGE Backpacks – Designed for Work, Travel and Life on the Move"
            subtitle="Weather-resistant fabrics, dedicated laptop protection, and organised storage for daily commutes and flights."
            cta="Shop Collection"
            onAction={() => handleSelectQuery('Bange')}
          />
        </div>
        <FeaturedProductCard product={bangeFeatured} onAddToCart={handleAddToCart} />
        <ProductCarousel
          title="BANGE Backpacks – Your Work and Travel Companion Everywhere"
          products={bangeCarousel}
          onViewAll={() => handleSelectQuery('Bange')}
          onSelectProduct={(p) => {
            setQuickQty(1);
            setQuickViewProduct(p);
          }}
        />

        {/* 17-19. NORTH EDGE Brand Showcase */}
        <div className="section-block-lg" id="north-edge-showcase">
          <PromoSlideshow
            image={IMG.watch5}
            title="North Edge Smart Watch Range – Stylish, Durable & Feature-Packed"
            subtitle="Carbon fibre composite cases, altimeter sensors, and rugged 50M waterproof builds ready for the outdoors."
            cta="Shop Collection"
            onAction={() => handleSelectQuery('North Edge')}
          />
        </div>
        <FeaturedProductCard product={northEdgeFeatured} onAddToCart={handleAddToCart} />
        <ProductCarousel
          title="Stay Connected & Active with the North Edge Smart Watch Range"
          products={northEdgeCarousel}
          onViewAll={() => handleSelectQuery('North Edge')}
          onSelectProduct={(p) => {
            setQuickQty(1);
            setQuickViewProduct(p);
          }}
        />

        {/* 20-21. MAGCUBIC Brand Showcase (No CTA button on banner, No Featured card) */}
        <div className="section-block-lg" id="magcubic-showcase">
          <PromoSlideshow
            image={IMG.projector1}
            title="MAGCUBIC Home Cinema Projectors – Big Screen Entertainment"
            subtitle="Turn any wall or ceiling into a crisp 1080P cinema screen with built-in streaming apps and auto-keystone."
          />
        </div>
        <ProductCarousel
          title="MAGCUBIC Home Cinema Projectors – Your Home, Your Theatre"
          products={magcubicCarousel}
          onViewAll={() => handleSelectQuery('Magcubic')}
          onSelectProduct={(p) => {
            setQuickQty(1);
            setQuickViewProduct(p);
          }}
        />

        {/* 22. Blog Grid 2: Read the Latest Product Reviews */}
        <section className="section-block container" id="tech-reviews">
          <div className="section-header">
            <h2 className="section-heading-h3">Read the Latest Product Reviews</h2>
            <a href="#tech-blog" className="section-link">View all</a>
          </div>
          <div className="blog-grid-4">
            {blogPostsReviews.map((post) => (
              <article
                key={post.title}
                className="blog-card"
                onClick={() => setActivePost(post)}
              >
                <div className="blog-card-image">
                  <img src={post.image} alt={post.title} />
                </div>
                <h3>{post.title}</h3>
                <time>{post.date}</time>
              </article>
            ))}
          </div>
        </section>

        {/* 23. Brand Showcase: Top Brands You'll Love */}
        <section className="section-block container">
          <div className="section-header">
            <h2 className="section-heading-h3">Top Brands You&apos;ll Love</h2>
          </div>
          <div className="brands-box">
            {topBrands.map((brand) => (
              <button
                key={brand.name}
                type="button"
                className="brand-cell"
                onClick={() => handleSelectQuery(brand.query)}
              >
                <span
                  className="brand-tile-logo"
                  style={{ backgroundColor: brand.bg, color: brand.color }}
                >
                  {brand.name}
                </span>
              </button>
            ))}
          </div>
        </section>

      </main>

      <StoreFooter onSelectQuery={handleSelectQuery} />

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={(key) => setCartItems((prev) => prev.filter((item) => item.key !== key))}
        onCheckout={() => setCheckoutDone(true)}
        checkoutDone={checkoutDone}
      />

      {quickViewProduct && (
        <div className="modal-overlay" onClick={() => setQuickViewProduct(null)}>
          <div className="quickview-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => setQuickViewProduct(null)}
              aria-label="Close product preview"
            >
              <X size={20} />
            </button>
            <div className="featured-main-image">
              <img src={quickViewProduct.image} alt={quickViewProduct.title} />
            </div>
            <div>
              {quickViewProduct.saveBadge && (
                <span className="save-pill">{quickViewProduct.saveBadge}</span>
              )}
              <h2 className="section-heading-h3">{quickViewProduct.title}</h2>
              <p style={{ margin: '6px 0 12px', fontSize: 13 }}>
                Brand: <strong>{quickViewProduct.brand}</strong> · {quickViewProduct.category}
              </p>
              <div className="featured-price-row">
                <span className={quickViewProduct.compareAt ? 'price-sale' : 'price-regular'}>
                  £{quickViewProduct.price.toFixed(2)}
                </span>
                {quickViewProduct.compareAt && (
                  <del className="price-compare">£{quickViewProduct.compareAt.toFixed(2)}</del>
                )}
              </div>
              <div className="featured-qty-row">
                <span className="price-label">Quantity:</span>
                <div className="qty-stepper">
                  <button
                    type="button"
                    onClick={() => setQuickQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                  >
                    -
                  </button>
                  <span>{quickQty}</span>
                  <button
                    type="button"
                    onClick={() => setQuickQty((q) => q + 1)}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
              </div>
              <button
                type="button"
                disabled={quickViewProduct.stock === 'Sold out'}
                className={`btn-primary btn-full ${quickViewProduct.stock === 'Sold out' ? 'is-disabled' : ''}`}
                onClick={() => {
                  handleAddToCart(quickViewProduct, quickQty);
                  setQuickViewProduct(null);
                }}
              >
                {quickViewProduct.stock === 'Sold out' ? 'Sold out' : 'Add to cart'}
              </button>
            </div>
          </div>
        </div>
      )}

      {accountModalOpen && (
        <div className="modal-overlay" onClick={() => setAccountModalOpen(false)}>
          <div className="quickview-modal" style={{ width: 'min(440px, 100%)', gridTemplateColumns: '1fr' }} onClick={(e) => e.stopPropagation()}>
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
              <button type="button" className="btn-primary btn-full" onClick={() => setAccountModalOpen(false)}>
                Continue browsing
              </button>
            </div>
          </div>
        </div>
      )}

      {activePost && (
        <div className="modal-overlay" onClick={() => setActivePost(null)}>
          <div className="quickview-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => setActivePost(null)}
              aria-label="Close article preview"
            >
              <X size={20} />
            </button>
            <div className="blog-card-image" style={{ marginBottom: 0, border: '1px solid var(--border-color)' }}>
              <img src={activePost.image} alt={activePost.title} />
            </div>
            <div>
              <p style={{ margin: '0 0 8px', fontSize: 13 }}>{activePost.date}</p>
              <h2 className="section-heading-h3">{activePost.title}</h2>
              <p style={{ margin: '12px 0 22px', fontSize: 15, lineHeight: 1.7 }}>
                {activePost.excerpt}
              </p>
              <button
                type="button"
                className="btn-primary"
                onClick={() => {
                  setActivePost(null);
                  handleSelectQuery('Baseus');
                }}
              >
                Explore featured gadgets
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
