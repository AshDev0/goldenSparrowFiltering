import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import { Link } from 'react-router-dom';
import 'swiper/css';
import 'swiper/css/navigation';

const TelehandlersProductsComponent = ({ onOpenEnquiry }) => {
  const handleModal = () => {
    if (onOpenEnquiry) {
      onOpenEnquiry();
    }
  };

  // Product data structure for better maintainability
  const products = [
    {
      id: 'GS1427',
      title: '4Ton 17m TeleHandler HNT4017-4Z',
      image: './images/telehandler/telehandler_4T17m.webp',
      logo: './images/logos/socma.png',
      year: '2025',
      slug: '4t-17m-telehandler-hnt4017-4z',
      badges: ['New', 'For Sale']
    },
    {
      id: 'GS1430',
      title: '11Ton TeleHandler HNT110',
      image: './images/telehandler/telehandler_11Ton.webp',
      logo: './images/logos/socma.png',
      year: '2025',
      slug: '11ton-telehandler-hnt110',
      badges: ['New', 'For Sale']
    }
  ];

  // Product Card Component for DRY principle
  const ProductCard = ({ product }) => (
    <div className="recommended-product-card">
      <div className="recommended-product-card__image-wrapper">
        <div className="recommended-product-card__badges">
          {product.badges?.map((badge, index) => (
            <span 
              key={index} 
              className={`recommended-product-card__badge recommended-product-card__badge--${badge.toLowerCase().replace(' ', '-')}`}
            >
              {badge}
            </span>
          ))}
        </div>
        <img
          src={product.image}
          alt={product.title}
          className="recommended-product-card__image"
          loading="lazy"
        />
      </div>
      <div className="recommended-product-card__content">
        <Link to={`/product/${product.slug}/${product.id}`}>
          <div className="recommended-product-card__header">
            <div className="recommended-product-card__info">
              <h3 className="recommended-product-card__title">{product.title}</h3>
              <div className="recommended-product-card__meta">
                <img src="/images/icons/calender_icon.png" className="recommended-product-card__icon" alt="calendar" />
                <span className="recommended-product-card__year">Year: {product.year}</span>
              </div>
            </div>
            <div className="recommended-product-card__logo">
              <img src={product.logo} alt="Brand logo" />
            </div>
          </div>
        </Link>
        
        {/* ✅ SPACER: Absorbs variable height differences */}
        <div className="recommended-product-card__spacer"></div>
        
        <div className="recommended-product-card__actions">
          <Link
            to={`/product/${product.slug}/${product.id}`} 
            className="recommended-product-card__btn recommended-product-card__btn--secondary"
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
  );

  return (
    <>
      <section className="telehandlerPage recommended-products-section">
        <div className="recommended-products-container">
          <div className="recommended-products-header">
            <h2 className="recommended-products-title">
              <span className="recommended-products-title--bold">Bestselling Recommended</span> Products
            </h2>
            <div className="hidden sm:flex items-end">
              <img src="/images/logos/authorized_dealer_stamp_1.png" alt="Stamp" />
            </div>
          </div>

          {/* Mobile Slider */}
          <div className="recommended-products-mobile-slider">
            <Swiper
              modules={[Navigation, Autoplay]}
              spaceBetween={16}
              slidesPerView={1.1}
              autoplay={{ delay: 3000, disableOnInteraction: false }}
              breakpoints={{
                480: {
                  slidesPerView: 1.2,
                  spaceBetween: 20
                }
              }}
            >
              {products.map((product) => (
                <SwiperSlide key={product.id}>
                  <ProductCard product={product} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          {/* Desktop Grid */}
          <div className="recommended-products-grid">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className='flex justify-center mt-4 items-center'>
            <Link to="/products?taxonomy=equipment-buy&term=tele-handler&termName=Tele%20Handler" className="font-semibold recommended-product-card__btn--secondary">View more Listing</Link>
          </div>
        </div>
      </section>

      <style jsx>{`

.telehandlerPage.recommended-products-section {
  padding: 3rem 0;
  background-color: #fafafa;
  overflow-x: hidden;
}

@media (min-width: 640px) {
  .telehandlerPage.recommended-products-section {
    padding: 4rem 0;
  }
}

.telehandlerPage .recommended-products-container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 1rem;
}

@media (min-width: 640px) {
  .telehandlerPage .recommended-products-container {
    padding: 0 1.5rem;
  }
}

@media (min-width: 1024px) {
  .telehandlerPage .recommended-products-container {
    padding: 0 2rem;
  }
}

/* Header Styles */
.telehandlerPage .recommended-products-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 2rem;
}

.telehandlerPage .recommended-products-header img {
  height: 100px;
  width: auto;
}

@media (min-width: 1024px) {
  .telehandlerPage .recommended-products-header {
    margin-bottom: 3rem;
  }
}

.telehandlerPage .recommended-products-title {
  font-size: 2.5rem;
  font-weight: 400;
  color: #000;
  line-height: 1.2;
}

@media (min-width: 640px) {
  .telehandlerPage .recommended-products-title {
    font-size: 1.875rem;
  }
}

@media (min-width: 1024px) {
  .telehandlerPage .recommended-products-title {
    font-size: 2.25rem;
  }
}

@media (min-width: 1280px) {
  .telehandlerPage .recommended-products-title {
    font-size: 3rem;
  }
}

.telehandlerPage .recommended-products-title--bold {
  font-weight: 700;
}

/* Mobile Slider */
.telehandlerPage .recommended-products-mobile-slider {
  display: block;
}

.telehandlerPage .recommended-products-mobile-slider .swiper {
  overflow: visible;
  padding: 1rem 0;
}

.telehandlerPage .recommended-products-mobile-slider .swiper-wrapper {
  align-items: stretch;
}

@media (min-width: 640px) {
  .telehandlerPage .recommended-products-mobile-slider {
    display: none;
  }
}

/* Desktop Grid */
.telehandlerPage .recommended-products-grid {
  display: none;
}

@media (min-width: 640px) {
  .telehandlerPage .recommended-products-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 1rem;
    align-items: stretch;
    justify-content: center;
    max-width: 850px;
    margin: 0 auto;
  }

  .telehandlerPage .recommended-products-grid > * {
    height: 100%;
  }
}

@media (min-width: 1024px) {
  .telehandlerPage .recommended-products-grid {
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
    gap: 2rem;
    max-width: 820px;
  }
}

/* ========================================
   CARD STRUCTURE - FIXED HEIGHT SYSTEM
   ======================================== */

/* ✅ STEP 1: Card Container - Consistent minimum height */
.telehandlerPage .recommended-product-card {
  background: #ffffff;
  border-radius: 6px;
  overflow: hidden;
  width: 100%;
  max-width: 400px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  min-height: 520px; /* ✅ Fixed minimum height */
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  box-shadow: 0px 0px 4px 0px rgba(0, 0, 0, 0.2);
}

/* ✅ STEP 2: Image Wrapper - FIXED HEIGHT */
.telehandlerPage .recommended-product-card__image-wrapper {
  position: relative;
  padding: 2rem 1.5rem;
  background: linear-gradient(159.21deg, rgba(255, 210, 0, 0.12) 11.19%, rgba(247, 151, 30, 0.12) 101.23%);
  height: 280px; /* ✅ FIXED HEIGHT - Never changes */
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0; /* ✅ Never shrink */
}

/* ✅ STEP 3: Image - Consistent sizing, removed mix-blend-mode for Mac */
.telehandlerPage .recommended-product-card__image {
  width: 100%;
  height: 100%;
  max-height: 240px;
  object-fit: contain;
  /* ✅ REMOVED: mix-blend-mode: multiply; - causes issues on Mac */
  filter: brightness(1.0) contrast(1.05); /* ✅ Subtle enhancement instead */
}

/* Badges */
.telehandlerPage .recommended-product-card__badges {
  position: absolute;
  bottom: 1.875rem;
  left: 1.5rem;
  display: flex;
  gap: 0.5rem;
  z-index: 10;
}

.telehandlerPage .recommended-product-card__badge {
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

.telehandlerPage .recommended-product-card__badge--new {
  background: linear-gradient(159.21deg, #FFD200 11.19%, #F7971E 101.23%);
  color: rgba(26, 26, 26, 1);
}

.telehandlerPage .recommended-product-card__badge--for-sale {
  background: rgba(245, 241, 230, 0.9);
  border: 2px solid rgba(0, 124, 145, 1);
  color: rgba(26, 26, 26, 1);
}

/* ✅ STEP 4: Content Area - Flexible but controlled */
.telehandlerPage .recommended-product-card__content {
  padding: 1.5rem;
  flex: 1; /* ✅ Takes remaining space after fixed image */
  display: flex;
  flex-direction: column;
  gap: 0; /* ✅ No gap - using margins for precise control */
  min-height: 0;
}

/* ✅ STEP 5: Header Section - FIXED HEIGHT (KEY FIX!) */
.telehandlerPage .recommended-product-card__header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
  height: 100px; /* ✅ CRITICAL: Fixed height prevents variable card heights */
  flex-shrink: 0; /* ✅ Never shrink */
  margin-bottom: 1rem;
}

/* ✅ STEP 6: Info Section - Takes available space within fixed header */
.telehandlerPage .recommended-product-card__info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

/* ✅ STEP 7: Title - EXACT HEIGHT with line clamping */
.telehandlerPage .recommended-product-card__title {
  font-size: 1.5rem;
  font-weight: 600;
  color: #000;
  margin: 0 0 0.75rem 0; /* ✅ Fixed bottom margin */
  line-height: 1.3;
  height: 3.9rem; /* ✅ EXACT HEIGHT: 1.5rem * 1.3 * 2 lines = 3.9rem */
  display: -webkit-box;
  -webkit-line-clamp: 2; /* ✅ Maximum 2 lines */
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* ✅ STEP 8: Meta Section - Fixed height */
.telehandlerPage .recommended-product-card__meta {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  height: 1.5rem; /* ✅ Fixed height */
}

.telehandlerPage .recommended-product-card__icon {
  width: 1rem;
  height: 1rem;
  flex-shrink: 0;
}

.telehandlerPage .recommended-product-card__year {
  color: rgba(26, 26, 26, 1);
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.5rem; /* ✅ Match meta height */
}

/* ✅ STEP 9: Logo - Fixed dimensions */
.telehandlerPage .recommended-product-card__logo {
  width: 80px;
  height: 80px; /* ✅ ADDED: Fixed height */
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.telehandlerPage .recommended-product-card__logo img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

/* ✅ STEP 10: Spacer - Push buttons to bottom */
.telehandlerPage .recommended-product-card__spacer {
  flex: 1; /* ✅ Takes all remaining space */
  min-height: 1rem; /* ✅ Minimum spacing */
}

/* ✅ STEP 11: Actions - Fixed at bottom */
.telehandlerPage .recommended-product-card__actions {
  display: flex;
  gap: 0.75rem;
  margin-top: 0; /* ✅ Spacer handles positioning */
  padding-top: 0;
  flex-shrink: 0; /* ✅ Never shrink */
}

.telehandlerPage .recommended-product-card__btn {
  flex: 1;
  padding: 0.625rem 1rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 1.125rem;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s ease;
  border: none;
  text-decoration: none;
  display: inline-block;
  height: 42px; /* ✅ ADDED: Fixed button height */
  line-height: 1.2;
}

.telehandlerPage .recommended-product-card__btn--primary {
  background: linear-gradient(159.21deg, #FFD200 11.19%, #F7971E 101.23%);
  color: #000;
  box-shadow: 0px 1px 6px 0px rgba(0, 0, 0, 0.22);
}

.telehandlerPage .recommended-product-card__btn--primary:hover {
  background: linear-gradient(159.21deg, #F7971E 11.19%, #FFD200 101.23%);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(247, 151, 30, 0.4);
}

.telehandlerPage .recommended-product-card__btn--secondary {
  background: linear-gradient(159.21deg, #EEC712 11.19%, #CA7710 101.23%);
  background-clip: text;
  -webkit-background-clip: text; /* ✅ Added webkit prefix */
  color: transparent;
  -webkit-text-fill-color: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.telehandlerPage .recommended-product-card__btn--secondary::after {
  content: '›';
  font-size: 18px;
  transition: transform 0.2s ease;
}

.telehandlerPage .recommended-product-card__btn:active {
  transform: translateY(0);
}

/* ========================================
   MOBILE RESPONSIVE - Same principles
   ======================================== */

@media (max-width: 480px) {
  .telehandlerPage .recommended-product-card {
    max-width: 100%;
    box-shadow: 0px 0px 14px 0px rgba(0, 0, 0, 0.2);
    min-height: 420px; /* ✅ Mobile minimum */
  }

  .telehandlerPage .recommended-product-card__image-wrapper {
    padding: 1.5rem 1rem;
    height: 220px; /* ✅ Fixed mobile height */
  }

  .telehandlerPage .recommended-product-card__image {
    max-height: 180px;
  }

  .telehandlerPage .recommended-product-card__content {
    padding: 1.25rem;
  }

  /* ✅ Mobile header - smaller fixed height */
  .telehandlerPage .recommended-product-card__header {
    height: 80px; /* ✅ Smaller on mobile */
    margin-bottom: 0.75rem;
  }

  /* ✅ Mobile title - smaller font, adjusted height */
  .telehandlerPage .recommended-product-card__title {
    font-size: 1rem;
    height: 2.6rem; /* ✅ 1rem * 1.3 * 2 = 2.6rem */
    margin-bottom: 0.5rem;
  }

  .telehandlerPage .recommended-product-card__meta {
    height: 1.25rem;
  }

  .telehandlerPage .recommended-product-card__icon {
    width: 0.875rem;
    height: 0.875rem;
  }

  .telehandlerPage .recommended-product-card__year {
    font-size: 0.75rem;
    line-height: 1.25rem;
  }

  .telehandlerPage .recommended-product-card__logo {
    width: 60px;
    height: 60px; /* ✅ Smaller on mobile */
  }

  .telehandlerPage .recommended-product-card__actions {
    gap: 0.5rem;
  }

  .telehandlerPage .recommended-product-card__btn {
    font-size: 0.875rem;
    padding: 0.5rem 0.75rem;
    height: 38px; /* ✅ Smaller buttons on mobile */
  }
}

/* Swiper Navigation Customization */
.telehandlerPage .recommended-products-mobile-slider :global(.swiper-button-next),
.telehandlerPage .recommended-products-mobile-slider :global(.swiper-button-prev) {
  color: #f7971e;
  background: rgba(255, 255, 255, 0.9);
  width: 40px;
  height: 40px;
  border-radius: 50%;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.telehandlerPage .recommended-products-mobile-slider :global(.swiper-button-next::after),
.telehandlerPage .recommended-products-mobile-slider :global(.swiper-button-prev::after) {
  font-size: 1.25rem;
  font-weight: bold;
}
      
      `}</style>
    </>
  );
};

export default TelehandlersProductsComponent;