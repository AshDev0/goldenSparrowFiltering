import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Package } from "lucide-react";

const NewProductCard = ({ product, taxonomy }) => {
  const [imageError, setImageError] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);

  const getBrandLogo = () => {
    if (product.acf_fields?.brand_logo?.url) {
      return product.acf_fields.brand_logo.url;
    }
    return null;
  };


  function capitalizeWords(str) {
  if (!str) return '';
  return str
    .toLowerCase()
    .replace(/\b\w/g, char => char.toUpperCase());
}

  // Handle image load error
  const handleImageError = () => {
    setImageError(true);
    setImageLoading(false);
  };

  // Handle image load success
  const handleImageLoad = () => {
    setImageLoading(false);
  };

  const brandLogo = getBrandLogo();

  return (
        <Link to={`/product/${product.slug}/gs${product.id}`}>
      <div className="new-product-card">
      <div className="new-product-card__image-wrapper">
        {/* Product Image with Loading State */}
        {!imageError && product.images && product.images[0] ? (
          <>
            {imageLoading && (
              <div 
                className="new-product-card__loading" 
                role="status" 
                aria-label="Loading product image"
              >
                <div className="new-product-card__spinner" />
              </div>
            )}
            <img
              src={product.images[0]}
              alt={product.name || "Product image"}
              className={`new-product-card__image ${
                imageLoading ? 'opacity-0' : 'opacity-100'
              }`}
              onError={handleImageError}
              onLoad={handleImageLoad}
              loading="lazy"
            />
          </>
        ) : (
          <div 
            className="new-product-card__image-placeholder"
            role="img"
            aria-label="No product image available"
          >
            <Package className="new-product-card__placeholder-icon" size={48} />
          </div>
        )}
      </div>
      <div className="new-product-card__content">
        {/* Product Tags Section */}
        {product.tags && product.tags.length > 0 && (
          <div className="new-product-card__tags">
          <div className="new-product-card__tags-left">
            {product.tags
              .filter(tag => tag.slug !== "limited-stock" && tag.slug !== "best-selling" && tag.name.toLowerCase() !== "best selling")
              .sort((a, b) => {
                // Define priority order: new -> for-sale -> limited-stock -> others
                const priorityOrder = { 'new': 1, 'for-sale': 2, 'limited-stock': 3 };
                const priorityA = priorityOrder[a.slug] || 999;
                const priorityB = priorityOrder[b.slug] || 999;
                return priorityA - priorityB;
              })
              .slice(0, 3)
              .map((tag, index) => (
                <span key={index} className={`new-product-card__tag ${tag.slug}`}>
                  {tag.name}
                </span>
              ))}
          </div>
          <div className="new-product-card__tags-right">
        {product.tags
        .filter(tag => tag.slug === "limited-stock")
        .map((tag, index) => (
          <span key={index} className={`new-product-card__tag ${tag.slug}`}>
            {tag.name}
          </span>
        ))}
    </div>
          </div>
        )}

        {/* Product Title and Brand Logo */}
        <div className="new-product-card__header">
          <div className="new-product-card__title">
            <h2>{product.name}</h2>
          </div>
          {brandLogo && (
            <div className="new-product-card__logo">
              <img 
                src={brandLogo} 
                alt={`${product.acf_fields?.brand_name || 'Brand'} logo`}
                loading="lazy"
              />
            </div>
          )}
        </div>
        {/* Product Specifications */}
  {(product.acf_fields?.weight || product.acf_fields?.dimension || product.acf_fields?.engine) && (
  <div className="new-product-card__specifications">
    {product.acf_fields?.weight && product.acf_fields.weight.trim() !== "" && (
      <div className="new-product-card__spec-item">
        <span className="spec-icon">
          <img src="/images/icons/weight.png" alt="" />
        </span>
        <span className="spec-value">{capitalizeWords(product.acf_fields.weight)}</span>
      </div>
    )}

    {product.acf_fields?.dimension && product.acf_fields.dimension.trim() !== "" && (
      <div className="new-product-card__spec-item">
        <span className="spec-icon">
          <img src="/images/icons/dimension.png" alt="" />
        </span>
        <span className="spec-value">{product.acf_fields.dimension}</span>
      </div>
    )}

    {product.acf_fields?.engine && product.acf_fields.engine.trim() !== "" && (
      <div className="new-product-card__spec-item">
        <span className="spec-icon">
          <img src="/images/icons/engine.png" alt="" />
        </span>
        <span className="spec-value">{capitalizeWords(product.acf_fields.engine)}</span>
      </div>
    )}
  </div>
)}
        {/* Get a Quote Button */}
        <div className="new-product-card__actions">
          <Link 
            to={`/product/${product.slug}/gs${product.id}`}
            className="new-product-card__quote-btn"
            aria-label={`Get a quote for ${product.name}`}
          >
            <span>Get a Quote</span>
          </Link>
        </div>
      </div>

      <style jsx>{`
        /* ============================================
           PRODUCT CARD STYLES
           ============================================ */
        .new-product-card {
          background: #ffffff;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          height: 100%;
          width: 100%;
          max-width: 400px;
          margin: 0 auto;
          transition: 0.3s ease;
          box-shadow: 0px 0px 14px 0px #00000017;
          border: 2px solid transparent;
          border-radius:10px;
        }

        .new-product-card:hover {
          border: 2px solid #FFD200;
          border-radius:10px;
        }

        /* Image Wrapper */
        .new-product-card__image-wrapper {
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          min-height: 200px;
          overflow: hidden;
        }

        .new-product-card__image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          mix-blend-mode: multiply;
          transition: transform 0.4s ease, opacity 0.3s ease;
          will-change: transform;
        }

        .opacity-0 {
          opacity: 0;
        }

        .opacity-100 {
          opacity: 1;
        }

        .new-product-card:hover .new-product-card__title h2 {
            font-weight: 600;
}


        /* Loading State */
        .new-product-card__loading {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .new-product-card__spinner {
          width: 40px;
          height: 40px;
          border: 3px solid #f3f3f3;
          border-top: 3px solid #f7971e;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        /* Image Placeholder */
        .new-product-card__image-placeholder {
          width: 100%;
          height: 220px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(0, 0, 0, 0.03);
          border-radius: 4px;
        }

        .new-product-card__placeholder-icon {
          color: #ccc;
        }

        /* Content Area */
        .new-product-card__content {
          padding: 1rem;
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 1.125rem;
        }

        /* Tags */
        .new-product-card__tags {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap:wrap;
          gap:0.5rem;
        }

        .new-product-card__tags-left,
.new-product-card__tags-right {
  display: flex;
  gap: 0.5rem;
}

        .new-product-card__tag {
          padding: 0.25rem 0.625rem;
          border-radius: 4px;
          font-size: 0.675rem;
          line-height:normal;
        }

        .new-product-card__tag.new {
          border: 1.25px solid #FFD200;
          font-weight: 700;
          font-style: italic;
          text-transform: uppercase;
        }

        .new-product-card__tag.for-sale {
          border: 1.25px solid #007C91;
          font-weight: 600;
          font-style: italic;
          text-transform: capitalize;
          color: #007C91;
        }

        .new-product-card__tag.limited-stock {
          border: 1.25px solid #9E3F2E;
          font-weight: 600;
          font-style: italic;
          text-transform: capitalize;
          color: #9E3F2E;
        }

        /* Header with Title and Logo */
        .new-product-card__header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 1rem;
        }

        .new-product-card__title {
          flex: 1;
        }

        .new-product-card__title h2 {
          margin: 0;
          font-size: 1.1rem;
          font-weight: 500;
          color: #000;
          line-height: 1.4;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          text-transform: capitalize;
          transition: font-weight 0.3s ease;
        }

        .new-product-card__logo {
          flex-shrink: 0;
          width: 70px;
          height: 60px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .new-product-card__logo img {
          max-width: 100%;
          max-height: 100%;
          object-fit: contain;
        }

        /* Specifications */
        .new-product-card__specifications {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap:wrap;
          padding:12px 16px;
          gap: 1rem;
          background:#FFFBF0;
        }

        .new-product-card__spec-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          font-size: 0.825rem;
          line-height:normal;
          position: relative;
          font-weight:500;
          flex: 1;
          text-transform: capitalize;
        }


        .new-product-card__spec-item:not(:last-child)::after {
  content: '';
  position: absolute;
  border-right: 1px solid #5B5B5B;
  top: 50%;
  right: 0;
  transform: translate(50%, -50%);
  width: 1px;
  height: 20px;  /* Fixed height in pixels */
}

        .spec-icon {
          width: 24px;
          height: 24px; 
        }
        .spec-icon img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        .spec-value {
          color: #000;
          text-transform:capitalize;
        }

        /* Actions */
        .new-product-card__actions {
          margin-top: auto;
          display: flex;
          align-items: center;
          justify-content: center;

        }

        .new-product-card__quote-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          padding: 0.35rem 0.5rem;
          background: #5b5b5b;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          color: transparent;
          text-decoration: none;
          border-radius: 4px;
          border: 2px solid #FFD200;
          font-size: 18px;
          font-weight: 500;
          transition: all 0.3s ease;
        }

        .new-product-card__quote-btn::after {
          content: '›';
          transition: transform 0.2s ease;
          margin-left: 10px;
          background: #5b5b5b;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          display: inline-flex;
          align-items: center;
          justify-content:center;
        }

        .new-product-card__quote-btn:hover {
          background: linear-gradient(159.21deg, #FFD200 11.19%, #F7971E 101.23%);
          color: #fff;
          -webkit-text-fill-color: #fff;
        }

        .new-product-card__quote-btn:hover::after {
          background: none;
          -webkit-text-fill-color: #fff;
          color: #fff;
        }

        .new-product-card__quote-btn:active {
          background: linear-gradient(159.21deg, #F7971E 11.19%, #FFD200 101.23%);
        }

        /* ============================================
           MOBILE RESPONSIVE
           ============================================ */
        @media (max-width: 768px) {

        .new-product-card__image-wrapper{
          min-height:auto;
        }
          .new-product-card__content {
            padding: 0.5rem;
            gap:0.875rem;
          }

          .new-product-card__logo {
            width: 60px;
            height: 50px;
          }

          .new-product-card__title h2 {
            font-size: 1.1rem;
          }

          .new-product-card__specifications {
            padding:6px 8px;
            gap: 0.75rem;
          }
        }

        @media (max-width: 480px) {

        .new-product-card__logo{
          display:none;
        }
          .new-product-card {
            max-width: 100%;
          }

          .new-product-card__content{
          gap: 0.5rem;
    }
          

          .new-product-card__tags{
            flex-wrap:unset;
            gap:0.25rem;
          }


          .new-product-card__tag{
            padding: 0.25rem 0.25rem;
            font-size: 0.425rem;
          }

                  .new-product-card__tags-left,
.new-product-card__tags-right {
  display: flex;
  gap: 0.25rem;
}

          .new-product-card__title h2 {
            font-size: 0.875rem;
          }

          .new-product-card__specifications {
        padding: 6px 8px;
        gap: 0.5rem;
    }
            
          .new-product-card__spec-item{
            font-size:0.625rem;
          }


          .new-product-card__quote-btn {
            padding: 0.5rem 1.1rem;
            font-size: 0.9rem;
          }
        }
      `}</style>
    </div>
    </Link>
  );
};

// ====================================================================
// SKELETON LOADER
// ====================================================================
export const ProductCardSkeleton = () => {
  return (
    <div className="new-product-card new-product-card--skeleton">
      {/* Image Area */}
      <div className="new-product-card__image-wrapper new-product-card__image-wrapper--skeleton">
        <div className="skeleton-box skeleton-image"></div>
      </div>

      {/* Content Area */}
      <div className="new-product-card__content">
        {/* Header with title and logo */}
        <div className="new-product-card__header">
          <div className="new-product-card__title">
            <div className="skeleton-box skeleton-title"></div>
            <div className="skeleton-box skeleton-meta"></div>
          </div>
          <div className="skeleton-box skeleton-logo"></div>
        </div>

        {/* Action Buttons */}
        <div className="new-product-card__actions">
          <div className="skeleton-box skeleton-btn"></div>
        </div>
      </div>

      <style jsx>{`
        .new-product-card--skeleton {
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

        .new-product-card__image-wrapper--skeleton {
          background: #fff;
          padding: 2rem 1.5rem;
          min-height: 250px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .skeleton-box {
          position: relative;
          overflow: hidden;
          background-color: #ededed;
          border-radius: 6px;
        }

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
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }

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
          width: 100%;
          height: 44px;
        }
      `}</style>
    </div>
  );
};

// Optimize re-renders with React.memo
export default React.memo(NewProductCard, (prevProps, nextProps) => {
  return (
    prevProps.product.id === nextProps.product.id &&
    prevProps.product.name === nextProps.product.name &&
    prevProps.product.slug === nextProps.product.slug &&
    prevProps.product.images?.[0] === nextProps.product.images?.[0] &&
    prevProps.product.tags?.length === nextProps.product.tags?.length
  );
});