'use client';

import { useState } from 'react';
import { Facebook, Mail, Minus, Plus, Search, Share2, Twitter } from 'lucide-react';
import { FeaturedProductData, ProductItem } from '@/lib/store-data';

type FeaturedProductCardProps = {
  product: FeaturedProductData;
  onAddToCart: (product: ProductItem, quantity: number, variantLabel?: string) => void;
};

export function FeaturedProductCard({ product, onAddToCart }: FeaturedProductCardProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [addedNotice, setAddedNotice] = useState(false);

  const activeColor = product.colors[selectedColor];
  const activeSize = product.sizes?.[selectedSize];
  const isSoldOut = product.stock === 'Sold out' || activeColor?.soldOut || activeSize?.soldOut;

  const handleAdd = () => {
    if (isSoldOut) return;
    const variantParts = [activeColor?.label, activeSize?.label].filter(Boolean);
    onAddToCart(
      {
        id: product.id,
        title: product.title,
        brand: product.brand,
        category: product.category,
        price: product.price,
        compareAt: product.compareAt,
        saveBadge: product.saveBadge,
        rating: product.rating,
        reviews: product.reviews,
        stock: product.stock,
        image: product.images[selectedImage] || product.images[0],
      },
      quantity,
      variantParts.join(' / ')
    );
    setAddedNotice(true);
    setTimeout(() => setAddedNotice(false), 1800);
  };

  return (
    <section className="section-block container">
      <div className="featured-card">
        <div className="featured-gallery">
          <div className="featured-thumbs" role="tablist" aria-label={`${product.title} thumbnails`}>
            {product.images.map((img, idx) => (
              <button
                key={`${product.id}-thumb-${idx}`}
                type="button"
                className={`featured-thumb ${selectedImage === idx ? 'is-active' : ''}`}
                onClick={() => setSelectedImage(idx)}
                aria-label={`View image ${idx + 1}`}
              >
                <img src={img} alt="" />
              </button>
            ))}
          </div>

          <div className="featured-main-image-wrap">
            <div className="featured-main-image">
              <img src={product.images[selectedImage] || product.images[0]} alt={product.title} />
            </div>
            <p className="zoom-hint">
              <Search size={14} /> Roll over image to zoom in
            </p>
          </div>
        </div>

        <div className="featured-info">
          <div className="featured-header">
            {product.saveBadge && <span className="save-pill">{product.saveBadge}</span>}
            <h2>{product.title}</h2>
            <div className="featured-meta-row">
              <div className="rating-inline">
                <span className="stars-row" aria-label={`${product.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <span key={idx} className={idx < product.rating ? 'star-filled' : 'star-empty'}>
                      ★
                    </span>
                  ))}
                </span>
                <span className="review-count">{product.reviews} reviews</span>
              </div>

              <div className="share-row" aria-label="Share product">
                <a href="#contact" aria-label="Share on Facebook"><Facebook size={15} /></a>
                <a href="#contact" aria-label="Share link"><Share2 size={15} /></a>
                <a href="#contact" aria-label="Share on X"><Twitter size={15} /></a>
                <a href="#contact" aria-label="Share via email"><Mail size={15} /></a>
              </div>
            </div>
          </div>

          <div className="featured-divider" />

          <p className="featured-desc">{product.description}</p>

          {product.colors.length > 0 && (
            <div className="variant-block">
              <p className="variant-label">
                Colour: <strong>{activeColor?.label}</strong>
              </p>
              <div className="variant-swatch-row">
                {product.colors.map((swatch, idx) => (
                  <button
                    key={swatch.label}
                    type="button"
                    className={`swatch-btn-lg ${selectedColor === idx ? 'is-selected' : ''} ${swatch.soldOut ? 'is-soldout' : ''}`}
                    style={{ backgroundColor: swatch.color }}
                    onClick={() => setSelectedColor(idx)}
                    title={swatch.label}
                    aria-label={swatch.label}
                  />
                ))}
              </div>
            </div>
          )}

          {product.sizes && product.sizes.length > 0 && (
            <div className="variant-block">
              <p className="variant-label">
                Size: <strong>{activeSize?.label}</strong>
              </p>
              <div className="size-pill-row">
                {product.sizes.map((size, idx) => (
                  <button
                    key={size.label}
                    type="button"
                    className={`size-pill ${selectedSize === idx ? 'is-selected' : ''} ${size.soldOut ? 'is-soldout' : ''}`}
                    onClick={() => setSelectedSize(idx)}
                  >
                    {size.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="featured-price-row">
            <span className="price-label">Price:</span>
            <span className={product.compareAt ? 'price-sale' : 'price-regular'}>
              £{product.price.toFixed(2)}
            </span>
            {product.compareAt && (
              <del className="price-compare">£{product.compareAt.toFixed(2)}</del>
            )}
          </div>

          <div className="featured-qty-row">
            <span className="price-label">Quantity:</span>
            <div className="qty-stepper">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              >
                <Minus size={14} />
              </button>
              <span>{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
              >
                <Plus size={14} />
              </button>
            </div>
          </div>

          <div className={`featured-cta-group ${product.showShopPay && !isSoldOut ? 'is-split' : ''}`}>
            <button
              type="button"
              disabled={isSoldOut}
              onClick={handleAdd}
              className={`btn-primary btn-full ${isSoldOut ? 'is-disabled' : ''}`}
            >
              {isSoldOut ? 'Sold out' : addedNotice ? 'Added to cart ✓' : 'Add to cart'}
            </button>

            {product.showShopPay && !isSoldOut && (
              <button type="button" onClick={handleAdd} className="btn-shop-pay btn-full">
                Buy with <span>shop</span>
              </button>
            )}
          </div>

          {product.showShopPay && !isSoldOut && (
            <button type="button" className="more-payment-link" onClick={handleAdd}>
              More payment options
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
