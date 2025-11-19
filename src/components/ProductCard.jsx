/**
 * ProductCard Component - Updated Design Only
 * Keeps existing API structure, only changes visual design
 */

import React, { useState } from 'react';
import { Package } from 'lucide-react';
import { Link } from 'react-router-dom';
import EnquiryPopup from './EnquiryPopup';

const ProductCard = ({ product, viewMode = 'grid', onClick, taxonomy }) => {
  const [imageError, setImageError] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);
  const [showEnquiryPopup, setShowEnquiryPopup] = useState(false);

  // Handle image load error
  const handleImageError = () => {
    setImageError(true);
    setImageLoading(false);
  };

  // Handle image load success
  const handleImageLoad = () => {
    setImageLoading(false);
  };

  // Handle modal open
  const handleModal = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setShowEnquiryPopup(true);
  };

  // Safe HTML entity decoding function (keeping your existing one)
  const decodeHtmlEntities = (html) => {
    if (!html) return '';

    const entityMap = {
      '&amp;': '&',
      '&lt;': '<',
      '&gt;': '>',
      '&quot;': '"',
      '&#39;': "'",
      '&cent;': '¢',
      '&pound;': '£',
      '&yen;': '¥',
      '&euro;': '€',
      '&copy;': '©',
      '&reg;': '®',
      '&trade;': '™',
      '&#8211;': '–',
      '&#8212;': '—',
      '&#8220;': '"',
      '&#8221;': '"',
      '&#8230;': '…',
      '&#8482;': '™',
      '&#169;': '©',
      '&#174;': '®'
    };

    return html.replace(/&[#\w]+;/g, (entity) => {
      return entityMap[entity] || entity;
    });
  };

  // Get badges based on taxonomy (keeping your existing logic)
  const getBadges = () => {
    const badges = [];
    
    // Check if product is new (created within last 30 days)
    if (product.date_created) {
      const createdDate = new Date(product.date_created);
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
      
      if (createdDate > thirtyDaysAgo) {
        badges.push('New');
      }
    }
    
    // Check taxonomy
    const currentTaxonomy = String(taxonomy || '').toLowerCase();
    
    if (currentTaxonomy.includes('buy') || currentTaxonomy.includes('sale')) {
      badges.push('New', 'For Sale');
    } else if (currentTaxonomy.includes('rent')) {
      badges.push('For Rent');
    }
    return badges;
  };

  // Extract year from product data
  const getProductYear = () => {
    // Priority 1: Check pa_year-of-manufacture attribute (most reliable)
    if (
      product.attributes &&
      product.attributes['pa_year-of-manufacture'] &&
      Array.isArray(product.attributes['pa_year-of-manufacture']) &&
      product.attributes['pa_year-of-manufacture'].length > 0
    ) {
      const year = product.attributes['pa_year-of-manufacture'][0];
      if (year && year.toString().trim() !== '') {
        return year.toString().trim();
      }
    }

    // Priority 2: Check direct year property
    if (product.year) return product.year;

    // Priority 3: Check meta_data
    if (product.meta_data && Array.isArray(product.meta_data)) {
      const yearMeta = product.meta_data.find(meta =>
        meta.key === 'year' || meta.key === '_year' || meta.key === 'model_year'
      );
      if (yearMeta && yearMeta.value) return yearMeta.value;
    }

    // Priority 4: Fallback to creation year
    if (product.date_created) {
      return new Date(product.date_created).getFullYear();
    }
    return new Date().getFullYear();
  };

  // Get brand logo (checking ACF fields, meta_data, and other sources)
  const getBrandLogo = () => {
    // Priority 1: Check ACF fields (acf_fields.brand_logo or acf_fields.brand_logo_image)
    if (product.acf_fields) {
      // Check for brand_logo field
      if (product.acf_fields.brand_logo) {
        // Handle ACF image field (can be URL string or object)
        if (typeof product.acf_fields.brand_logo === 'string') {
          console.log('Brand logo from ACF (string):', product.acf_fields.brand_logo);
          return product.acf_fields.brand_logo;
        } else if (typeof product.acf_fields.brand_logo === 'object' && product.acf_fields.brand_logo.url) {
          console.log('Brand logo from ACF (object):', product.acf_fields.brand_logo.url);
          return product.acf_fields.brand_logo.url;
        }
      }

      // Check for alternative ACF field names
      if (product.acf_fields.brand_logo_image) {
        if (typeof product.acf_fields.brand_logo_image === 'string') {
          return product.acf_fields.brand_logo_image;
        } else if (typeof product.acf_fields.brand_logo_image === 'object' && product.acf_fields.brand_logo_image.url) {
          return product.acf_fields.brand_logo_image.url;
        }
      }
    }
    // Priority 2: Direct property
    if (product.brand_logo) return product.brand_logo;

    // Priority 3: Meta data
    if (product.meta_data && Array.isArray(product.meta_data)) {
      const logoMeta = product.meta_data.find(meta =>
        meta.key === 'brand_logo' || meta.key === '_brand_logo'
      );
      if (logoMeta && logoMeta.value) return logoMeta.value;
    }

    // Priority 4: Categories
    if (product.categories && Array.isArray(product.categories)) {
      const brandCategory = product.categories.find(cat => cat.image);
      if (brandCategory?.image) return brandCategory.image;
    }

    return null;
  };

  const badges = getBadges();
  const productYear = getProductYear();
  const brandLogo = getBrandLogo();

  // NEW DESIGN - Matching ForkliftsProductsComponent
  return (
    <>
      <div className="recommended-product-card">
        {/* Image Wrapper */}
        <Link to={`/product/${product.slug}/gs${product.id}`}>
          <div className="recommended-product-card__image-wrapper">
            {/* Badges */}
            {badges.length > 0 && (
              <div className="recommended-product-card__badges">
                {badges.map((badge, index) => (
                  <span
                    key={index}
                    className={`recommended-product-card__badge recommended-product-card__badge--${badge.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {badge}
                  </span>
                ))}
              </div>
            )}

            {/* Image - KEEPING YOUR EXISTING IMAGE LOGIC */}
            {!imageError && product.images && product.images[0] ? (
              <>
                {imageLoading && (
                  <div className="recommended-product-card__loading">
                    <div className="recommended-product-card__spinner" />
                  </div>
                )}
                <img
                    src={product.images[0]}
                    alt={product.name}
                    className={`recommended-product-card__image ${
                      imageLoading ? 'opacity-0' : 'opacity-100'
                    }`}
                    onError={handleImageError}
                    onLoad={handleImageLoad}
                  />
              </>
            ) : (
              <div className="recommended-product-card__image-placeholder">
                <Package className="recommended-product-card__placeholder-icon" />
              </div>
            )}
          </div>
        </Link>

        {/* Content Area */}
        <div className="recommended-product-card__content">
          <Link to={`/product/${product.slug}/gs${product.id}`}>
          <div className="recommended-product-card__header">
            <div className="recommended-product-card__info">
              <h3 className="recommended-product-card__title">
                {decodeHtmlEntities(product.name)}
              </h3>
              <div className="recommended-product-card__meta">
                <img
                  src="/images/icons/calender_icon.png"
                  className="recommended-product-card__icon"
                  alt="calendar"
                />
                <span className="recommended-product-card__year">
                  Year: {productYear}
                </span>
              </div>
            </div>

            {/* Brand Logo */}
            {brandLogo && (
              <div className="recommended-product-card__logo">
                <img src={brandLogo} alt="Brand logo" />
              </div>
            )}
          </div>
          </Link>

          {/* Action Buttons */}
          <div className="recommended-product-card__actions">
            <Link
              to={`/product/${product.slug}/gs${product.id}`}
              className="recommended-product-card__btn recommended-product-card__btn--secondary"
              onClick={(e) => e.stopPropagation()}
            >
              View Details
            </Link>
            <button
              onClick={handleModal}
              className="recommended-product-card__btn recommended-product-card__btn--primary"
            >
              Get a Quote
            </button>
          </div>
        </div>
      </div>

      {/* Enquiry Popup */}
      <EnquiryPopup
        isOpen={showEnquiryPopup}
        onClose={() => setShowEnquiryPopup(false)}
        product={product}
      />

      <style jsx>{`
        /* Product Card - New Design */
        .recommended-product-card {
          background: #ffffff;
          border-radius: 6px;
          overflow: hidden;
          width: 100%;
          max-width: 400px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          height: 100%;
          transition: transform 0.5s ease-in-out, box-shadow 0.3s ease-in-out;
          box-shadow: 0px 0px 4px 0px rgba(0, 0, 0, 0.2);
        } 

        .recommended-product-card:hover{
          border:2px solid #FFD200;
        }

        /* Image Wrapper */
        .recommended-product-card__image-wrapper {
          position: relative;
          padding: 2rem 1.5rem;
          background: linear-gradient(159.21deg, rgba(255, 210, 0, 0.12) 11.19%, rgba(247, 151, 30, 0.12) 101.23%);
          min-height: 250px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .recommended-product-card__image {
          width: 100%;
          height: auto;
          object-fit: contain;
          mix-blend-mode: multiply;
          max-height: 220px;
        }

        .recommended-product-card__image-placeholder {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .recommended-product-card__placeholder-icon {
          width: 80px;
          height: 80px;
          color: #ccc;
        }

        /* Loading Spinner */
        .recommended-product-card__loading {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
        }

        .recommended-product-card__spinner {
          width: 40px;
          height: 40px;
          border: 4px solid #f3f3f3;
          border-top: 4px solid #F7971E;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        /* Badges */
        .recommended-product-card__badges {
          position: absolute;
          bottom: 1.875rem;
          left: 1.5rem;
          display: flex;
          gap: 0.5rem;
          z-index: 10;
        }

        .recommended-product-card__badge {
          padding: 0.25rem 0.875rem;
          border-radius: 22px;
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: capitalize;
          letter-spacing: 0.5px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .recommended-product-card__badge--new {
          background: linear-gradient(159.21deg, #FFD200 11.19%, #F7971E 101.23%);
          color: rgba(26, 26, 26, 1);
        }

        .recommended-product-card__badge--for-sale {
          background: rgba(245, 241, 230, 0.9);
          border: 2px solid rgba(0, 124, 145, 1);
          color: rgba(26, 26, 26, 1);
        }

        .recommended-product-card__badge--for-rent {
          background: rgba(245, 241, 230, 0.9);
          border: 2px solid rgba(247, 151, 30, 1);
          color: rgba(26, 26, 26, 1);
        }

        /* Content Area */
        .recommended-product-card__content {
          padding: 1.5rem;
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 2.5rem;
        }

        .recommended-product-card__header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 1rem;
        }

        .recommended-product-card__info {
          flex: 1;
        }

        .recommended-product-card__title {
          font-size: 1.5rem;
          font-weight: 600;
          color: #000;
          margin: 0 0 0.5rem 0;
          line-height: 1.3;
        }

        .recommended-product-card__meta {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .recommended-product-card__icon {
          width: 1rem;
          height: 1rem;
        }

        .recommended-product-card__year {
          color: rgba(26, 26, 26, 1);
          font-size: 0.875rem;
          font-weight: 500;
        }

        #related_products .recommended-product-card__logo {
          width: 80px;
          height: auto;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        #related_products .recommended-product-card__logo img {
          width: 100%;
          height: auto;
          object-fit: contain;
        }

        /* Actions */
        #related_products .recommended-product-card__actions, .recommended-product-card__actions {
          display: flex;
          gap: 0.75rem;
          margin-top: auto;
        }

        #related_products .recommended-product-card__btn, .recommended-product-card__btn  {
          flex: 1;
          padding: 0.625rem 0.625rem!important;
          border-radius: 8px;
          font-weight: 600;
          font-size: 1.125rem;
          text-align: center;
          cursor: pointer;
          transition: all 0.2s ease;
          border: none;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        #related_products .recommended-product-card__btn--primary, .recommended-product-card__btn--primary {
          background: linear-gradient(159.21deg, #FFD200 11.19%, #F7971E 101.23%);
          color: #000;
          box-shadow: 0px 1px 6px 0px rgba(0, 0, 0, 0.22);
        }

        #related_products .recommended-product-card__btn--primary:hover {
          background: linear-gradient(159.21deg, #F7971E 11.19%, #FFD200 101.23%);
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(247, 151, 30, 0.4);
        }

        #related_products .recommended-product-card__btn--secondary {
          background: linear-gradient(159.21deg, #EEC712 11.19%, #CA7710 101.23%);
          background-clip: text;
          color: transparent;
          -webkit-text-fill-color: transparent;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        #related_products .recommended-product-card__btn--secondary::after {
          content: '›';
          font-size: 18px;
          transition: transform 0.2s ease;
        }

        #related_products .recommended-product-card__btn:active {
          transform: translateY(0);
        }

        @media (max-width:640px){
        #related_products .recommended-product-card__actions{
          flex-direction:column;
        }
        }

        /* Mobile Responsive */
        @media (max-width: 480px) {
          #related_products .recommended-product-card {
            max-width: 100%;
            box-shadow: 0px 0px 14px 0px rgba(0, 0, 0, 0.2);
          }

         #related_products .recommended-product-card__image-wrapper {
            padding: 1.5rem 1rem;
            min-height: 180px;
          }

          #related_products .recommended-product-card__content {
            padding: 1.25rem;
          }

          .recommended-product-card__title {
            font-size: 1rem;
          }

          .recommended-product-card__logo {
            width: 60px;
          }

          .recommended-product-card__actions {
            gap: 0.5rem;
          }

          .recommended-product-card__btn {
            font-size: 0.875rem;
            padding: 0.5rem 0.75rem;
          }
        }
      `}</style>
    </>
  );
};

// ====================================================================
// ALMARWAN.COM STYLE SKELETON LOADER - SHIMMER WAVE ANIMATION
// ====================================================================
export const ProductCardSkeleton = ({ viewMode = 'grid' }) => {
  return (
    <>
      <div className="recommended-product-card recommended-product-card--skeleton">
        {/* Image Area */}
        <div className="recommended-product-card__image-wrapper recommended-product-card__image-wrapper--skeleton">
          <div className="skeleton-box skeleton-image"></div>
        </div>

        {/* Content Area */}
        <div className="recommended-product-card__content">
          {/* Header with title and logo */}
          <div className="recommended-product-card__header">
            <div className="recommended-product-card__info">
              <div className="skeleton-box skeleton-title"></div>
              <div className="skeleton-box skeleton-meta"></div>
            </div>
            <div className="skeleton-box skeleton-logo"></div>
          </div>

          {/* Action Buttons */}
          <div className="recommended-product-card__actions">
            <div className="skeleton-box skeleton-btn"></div>
          </div>
        </div>
      </div>

      <style jsx>{`
        /* ============================================
           SKELETON CONTAINER - MATCHES PRODUCT CARD
           ============================================ */
        .recommended-product-card--skeleton {
          background: #ffffff;
          border-radius: 6px;
          overflow: hidden;
          box-shadow: 0px 0px 4px 0px rgba(0, 0, 0, 0.2);
          display: flex;
          flex-direction: column;
          height: 100%;
          width: 100%;
          max-width: 400px;
          margin: 0 auto;
        }

        /* ============================================
           IMAGE AREA - MATCHES PRODUCT CARD
           ============================================ */
        .recommended-product-card__image-wrapper--skeleton {
          background: linear-gradient(
            159.21deg,
            rgba(255, 210, 0, 0.08) 11.19%,
            rgba(247, 151, 30, 0.08) 101.23%
          );
          padding: 2rem 1.5rem;
          min-height: 250px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* ============================================
           SKELETON BOX - ALMARWAN.COM SHIMMER STYLE
           ============================================ */
        .skeleton-box {
          position: relative;
          overflow: hidden;
          /*background-color: #e0e0e0; */
          background-color: #ededed;
          border-radius: 6px;
        }

        /* Shimmer Wave Effect (AlMarwan.com Style) */
        .skeleton-box::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent 0%,
            rgba(255, 255, 255, 0.6) 50%,
            transparent 100%
          );
          animation: shimmer 1.5s infinite;
        }

        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }

        /* ============================================
           SKELETON ELEMENT SIZES
           ============================================ */
        .skeleton-image {
          width: 100%;
          height: 220px;
        }

        .skeleton-title {
          height: 28px;
          width: 75%;
          margin-bottom: 0.75rem;
        }

        .skeleton-meta {
          height: 18px;
          width: 45%;
        }

        .skeleton-logo {
          width: 80px;
          height: 60px;
          flex-shrink: 0;
        }

        .skeleton-btn {
          flex: 1;
          height: 44px;
        }

        /* ============================================
           CONTENT AREA - MATCHES PRODUCT CARD
           ============================================ */
        .recommended-product-card__content {
          padding: 1.5rem;
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 2.5rem;
        }

        .recommended-product-card__header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 1rem;
        }

        .recommended-product-card__info {
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .recommended-product-card__actions {
          display: flex;
          gap: 0.75rem;
          margin-top: auto;
        }

        /* ============================================
           MOBILE RESPONSIVE
           ============================================ */
        @media (max-width: 768px) {
          .recommended-product-card__image-wrapper--skeleton {
            padding: 1.5rem 1rem;
            min-height: 180px;
          }

          .skeleton-image {
            height: 160px;
          }

          .recommended-product-card__content {
            padding: 1.25rem;
            gap: 2rem;
          }

          .skeleton-logo {
            width: 60px;
            height: 50px;
          }
        }

        @media (max-width: 480px) {
          .recommended-product-card--skeleton {
            max-width: 100%;
          }

          .skeleton-title {
            height: 20px;
            width: 80%;
          }

          .skeleton-meta {
            width: 50%;
          }
        }
      `}</style>
    </>
  );
};

// Optimize re-renders with React.memo
export default React.memo(ProductCard, (prevProps, nextProps) => {
  return (
    prevProps.product.id === nextProps.product.id &&
    prevProps.viewMode === nextProps.viewMode &&
    prevProps.taxonomy === nextProps.taxonomy &&
    prevProps.product.price === nextProps.product.price &&
    prevProps.product.stock_status === nextProps.product.stock_status &&
    JSON.stringify(prevProps.product.tags) === JSON.stringify(nextProps.product.tags)
  );
});