'use client';

import { useState } from 'react';
import {
  ChevronDown,
  Clock,
  CreditCard,
  Facebook,
  Heart,
  Instagram,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  Truck,
  Twitter,
  Youtube,
} from 'lucide-react';
import { dummyContact } from '@/lib/store-data';

type StoreFooterProps = {
  onSelectQuery: (query: string) => void;
};

export function StoreFooter({ onSelectQuery }: StoreFooterProps) {
  const [openFooterCols, setOpenFooterCols] = useState<Record<string, boolean>>({});

  const toggleFooterCol = (colKey: string) => {
    setOpenFooterCols((prev) => ({ ...prev, [colKey]: !prev[colKey] }));
  };

  return (
    <>
      <section className="usp-strip container" aria-label="Customer guarantees">
        <div className="usp-grid">
          <div className="usp-item">
            <Truck size={26} strokeWidth={1.6} className="usp-icon" />
            <div>
              <strong>Free Delivery</strong>
              <p>Free standard delivery on every order with full tracking.</p>
            </div>
          </div>
          <div className="usp-item">
            <RotateCcw size={26} strokeWidth={1.6} className="usp-icon" />
            <div>
              <strong>Satisfied or Refunded</strong>
              <p>Hassle-free 30-day returns on every tech purchase.</p>
            </div>
          </div>
          <div className="usp-item">
            <CreditCard size={26} strokeWidth={1.6} className="usp-icon" />
            <div>
              <strong>Secure payments</strong>
              <p>Encrypted checkout with major cards and express wallets.</p>
            </div>
          </div>
          <div className="usp-item">
            <Clock size={26} strokeWidth={1.6} className="usp-icon" />
            <div>
              <strong>1 Year Guarantee</strong>
              <p>Every gadget is covered by a full 12-month warranty.</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer" id="contact">
        <div className="container">
          <div className="footer-top-grid">
            <div className="footer-col">
              <button
                type="button"
                className="footer-col-toggle"
                onClick={() => toggleFooterCol('quick')}
              >
                <span>Quick Links</span>
                <ChevronDown size={16} className="footer-chevron" />
              </button>
              <div className={`footer-col-body ${openFooterCols.quick ? '' : 'is-collapsed'}`}>
                <ul className="footer-link-list">
                  <li><button type="button" onClick={() => onSelectQuery('Smart')}>Smart Tech</button></li>
                  <li><button type="button" onClick={() => onSelectQuery('Projector')}>Entertainment</button></li>
                  <li><button type="button" onClick={() => onSelectQuery('Bange')}>Computing</button></li>
                  <li><button type="button" onClick={() => onSelectQuery('Power')}>Mobile</button></li>
                  <li><button type="button" onClick={() => onSelectQuery('Gaming')}>Gaming</button></li>
                </ul>
              </div>
            </div>

            <div className="footer-col">
              <button
                type="button"
                className="footer-col-toggle"
                onClick={() => toggleFooterCol('service')}
              >
                <span>Customer Service</span>
                <ChevronDown size={16} className="footer-chevron" />
              </button>
              <div className={`footer-col-body ${openFooterCols.service ? '' : 'is-collapsed'}`}>
                <ul className="footer-link-list">
                  <li><a href="#contact">Contact Us</a></li>
                  <li><a href={dummyContact.phoneHref}>Call: {dummyContact.phone}</a></li>
                  <li><a href={dummyContact.emailHref}>Email: {dummyContact.email}</a></li>
                  <li><a href="/collections">All Collections</a></li>
                </ul>
              </div>
            </div>

            <div className="footer-col">
              <button
                type="button"
                className="footer-col-toggle"
                onClick={() => toggleFooterCol('policies')}
              >
                <span>Store Policies</span>
                <ChevronDown size={16} className="footer-chevron" />
              </button>
              <div className={`footer-col-body ${openFooterCols.policies ? '' : 'is-collapsed'}`}>
                <ul className="footer-link-list">
                  <li><a href="/#top">Privacy Policy</a></li>
                  <li><a href="/#top">Refund Policy</a></li>
                  <li><a href="/#top">Shipping Policy</a></li>
                  <li><a href="/#top">Terms of Service</a></li>
                </ul>
              </div>
            </div>

            <div className="footer-col">
              <button
                type="button"
                className="footer-col-toggle"
                onClick={() => toggleFooterCol('about')}
              >
                <span>About {dummyContact.brandName}</span>
                <ChevronDown size={16} className="footer-chevron" />
              </button>
              <div className={`footer-col-body ${openFooterCols.about ? '' : 'is-collapsed'}`}>
                <div className="footer-about-copy">
                  <p>
                    {dummyContact.brandName} brings curated everyday gadgets, smart wearables, and connected home electronics together in one demo storefront.
                  </p>
                  <p>
                    <a href={dummyContact.phoneHref} className="footer-contact-line">
                      <Phone size={14} /> {dummyContact.phone} ({dummyContact.hours})
                    </a>
                  </p>
                  <p>
                    <a href={dummyContact.emailHref} className="footer-contact-line">
                      <Mail size={14} /> {dummyContact.email}
                    </a>
                  </p>
                  <p className="footer-contact-line">
                    <MapPin size={14} /> {dummyContact.address}, {dummyContact.location}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="footer-bottom-grid">
            <div className="footer-copyright">
              <div>© 2026 {dummyContact.brandName} · Demo Gadget Store</div>
              <div>{dummyContact.address} · {dummyContact.location}</div>
            </div>

            <div>
              <p className="footer-subheading">Follow Us</p>
              <div className="footer-follow-row">
                <div className="footer-social-links">
                  <a
                    href={dummyContact.socials[0].href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Instagram ${dummyContact.socials[0].handle}`}
                    title={dummyContact.socials[0].handle}
                  >
                    <Instagram size={16} />
                  </a>
                  <a
                    href={dummyContact.socials[1].href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Facebook ${dummyContact.socials[1].handle}`}
                    title={dummyContact.socials[1].handle}
                  >
                    <Facebook size={16} />
                  </a>
                  <a
                    href={dummyContact.socials[2].href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`YouTube ${dummyContact.socials[2].handle}`}
                    title={dummyContact.socials[2].handle}
                  >
                    <Youtube size={16} />
                  </a>
                  <a
                    href={dummyContact.socials[3].href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`X ${dummyContact.socials[3].handle}`}
                    title={dummyContact.socials[3].handle}
                  >
                    <Twitter size={16} />
                  </a>
                </div>
                <a
                  href={dummyContact.socials[0].href}
                  target="_blank"
                  rel="noreferrer"
                  className="follow-shop-pill"
                >
                  <Heart size={14} /> Follow on shop
                </a>
              </div>
            </div>

            <div className="footer-payments">
              <p className="footer-subheading">We Accept</p>
              <div className="payment-badges">
                <span className="payment-badge">AMEX</span>
                <span className="payment-badge">Apple Pay</span>
                <span className="payment-badge">Google Pay</span>
                <span className="payment-badge">Mastercard</span>
                <span className="payment-badge">PayPal</span>
                <span className="payment-badge">Shop Pay</span>
                <span className="payment-badge">VISA</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
