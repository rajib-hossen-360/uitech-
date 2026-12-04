'use client';

import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ProductItem } from '@/lib/store-data';

type ProductCarouselProps = {
  id?: string;
  title: string;
  products: ProductItem[];
  onViewAll?: () => void;
  onSelectProduct: (product: ProductItem) => void;
};

export function ProductCarousel({
  id,
  title,
  products,
  onViewAll,
  onSelectProduct,
}: ProductCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [selectedSwatches, setSelectedSwatches] = useState<Record<string, number>>({});

  const scrollTrack = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * Math.max(300, el.clientWidth * 0.75), behavior: 'smooth' });
  };

  return (
    <section className="section-block container" id={id}>
      <div className="section-header">
        <h2 className="section-heading-h3">{title}</h2>
        {onViewAll && (
          <button type="button" className="section-link" onClick={onViewAll}>
            View all
          </button>
        )}
      </div>

      <div className="carousel-shell">
        <button
          type="button"
          className="carousel-arrow carousel-arrow-prev"
          onClick={() => scrollTrack(-1)}
          aria-label="Previous products"
        >
          <ChevronLeft size={22} />
        </button>

        <div className="product-list-track" ref={trackRef}>
          {products.map((product) => {
            const activeSwatch = selectedSwatches[product.id] ?? 0;
            const stockClass =
              product.stock === 'In stock' || product.stock === 'Re-stocking soon'
                ? 'stock-green'
                : product.stock === 'Low stock'
                  ? 'stock-red'
                  : 'stock-grey';

            return (
              <article
                key={product.id}
                className="product-cell"
                onClick={() => onSelectProduct(product)}
              >
                {product.saveBadge && <span className="product-sale-ribbon">{product.saveBadge}</span>}

                <div className="product-cell-image">
                  <img src={product.image} alt={product.title} />
                </div>

                <div className="product-cell-body">
                  <h3 className="product-cell-title">{product.title}</h3>

                  {product.swatches && product.swatches.length > 0 && (
                    <div className="product-swatch-list" onClick={(e) => e.stopPropagation()}>
                      {product.swatches.map((swatch, idx) => (
                        <button
                          key={`${product.id}-${swatch.label}`}
                          type="button"
                          className={`swatch-btn-sm ${activeSwatch === idx ? 'is-selected' : ''} ${swatch.soldOut ? 'is-soldout' : ''}`}
                          style={{ backgroundColor: swatch.color }}
                          onClick={() =>
                            setSelectedSwatches((prev) => ({ ...prev, [product.id]: idx }))
                          }
                          title={swatch.label}
                          aria-label={`${product.title} ${swatch.label}`}
                        />
                      ))}
                    </div>
                  )}

                  <div className="product-cell-price">
                    <span className={product.compareAt ? 'price-sale' : 'price-regular'}>
                      £{product.price.toFixed(2)}
                    </span>
                    {product.compareAt && (
                      <del className="price-compare">£{product.compareAt.toFixed(2)}</del>
                    )}
                  </div>

                  <div className="product-cell-reviews">
                    <span className="stars-row" aria-label={`${product.rating} out of 5 stars`}>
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

                  <div className={`product-cell-stock ${stockClass}`}>
                    <span className="stock-dot" />
                    <span>{product.stock}</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <button
          type="button"
          className="carousel-arrow carousel-arrow-next"
          onClick={() => scrollTrack(1)}
          aria-label="Next products"
        >
          <ChevronRight size={22} />
        </button>
      </div>
    </section>
  );
}
