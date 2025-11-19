/**
 * NavBar Component
 *
 * Main navigation bar with filter-based navigation integration
 *
 * Features:
 * - Filter-aware navigation (New/Used/Rent with condition filters)
 * - Brand-based navigation (direct filtering by brand)
 * - Active state detection matching URL filters
 * - Responsive design with desktop and mobile variants
 * - Category popup integration
 *
 * Integration with ProductListingPage:
 * - Uses URL parameters for taxonomy and filters
 * - Navigates to /products with filter query params
 * - Active state matches current URL filters exactly
 * - Supports multi-select filters (pa_condition, pa_brand, etc.)
 *
 * Navigation Pattern:
 * /products?taxonomy=equipment-buy&pa_condition=new (New For Sale)
 * /products?taxonomy=equipment-buy&pa_condition=used,like-new (Used For Sale)
 * /products?taxonomy=equipment-rent (For Rent)
 * /products?taxonomy=equipment-buy&pa_brand=rippa&label=Rippa%20Equipment (Brand)
 */

import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Package, Phone } from "lucide-react";
import CategoryPopup from "./CategoryPopup";
import { usePhoneNumber } from "../hooks/usePhoneNumber";

export default function NavBar() {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const phoneNumber = usePhoneNumber();


  /**
   * Determine if a navigation item should be shown as active
   * Matches path, taxonomy, and all filter parameters
   * @param {string} path - The route path to match
   * @param {string} taxonomy - The taxonomy to match (equipment-buy or equipment-rent)
   * @param {Object} filters - Filter parameters to match against current URL
   * @returns {boolean} True if this nav item matches the current route and filters
   */
  const isActiveNavItem = (path, taxonomy, filters = {}) => {
    const searchParams = new URLSearchParams(location.search);
    const currentPath = location.pathname;

    // For product listing pages
    if (path === '/products' && currentPath === '/products') {
      // "All Products" - active only when no params at all
      if (!taxonomy) {
        return !searchParams.toString();
      }

      // Check if taxonomy matches
      const currentTaxonomy = searchParams.get('taxonomy');
      if (currentTaxonomy !== taxonomy) return false;

      // Check if all specified filters match exactly
      for (const [key, value] of Object.entries(filters)) {
        const currentValue = searchParams.get(key);

        if (Array.isArray(value)) {
          // For multi-select filters, check if all values are present
          const currentValues = currentValue ? currentValue.split(',').map(v => v.trim()) : [];

          // Must have same length and contain all values
          if (currentValues.length !== value.length) return false;
          if (!value.every(v => currentValues.includes(v))) return false;
        } else {
          // For single-value filters, exact match required
          if (currentValue !== value) return false;
        }
      }

      // Also check that no extra filters are present (strict matching)
      const reservedParams = ['taxonomy', 'term', 'termName', 'label', 'page', 'sort', 'order'];
      const filterKeys = Object.keys(filters);

      for (const [key] of searchParams.entries()) {
        if (!reservedParams.includes(key) && !filterKeys.includes(key)) {
          // Extra filter present that we're not checking for
          return false;
        }
      }

      return true;
    }

    // For non-product pages, simple path matching
    return currentPath === path;
  };

  const getNavButtonClasses = (path, taxonomy, filters = {}) => {
    const isActive = isActiveNavItem(path, taxonomy, filters);
    return `nav-link px-4 py-2 text-white transition-all duration-300 relative font-medium ${
      isActive ? 'nav-link-active' : 'hover:text-opacity-100'
    }`;
  };

  const getLinkClasses = (path) => {
    const isActive = location.pathname === path;
    return `block px-4 py-2 text-white transition-all duration-300 font-medium relative ${
      isActive ? 'nav-link-active' : 'hover:text-opacity-80'
    }`;
  };

  /**
   * Navigate to products page with specific taxonomy and filters
   * Consistent with ProductListingPage URL structure
   * @param {string} taxonomy - The taxonomy type (equipment-buy or equipment-rent)
   * @param {Object} filters - Filter parameters (pa_brand, pa_condition, etc.)
   * @param {string} label - Optional label for breadcrumb display
   */
  const navigateWithFilters = (taxonomy, filters = {}, label = "") => {
    const params = new URLSearchParams();

    // Set taxonomy (required)
    params.set("taxonomy", taxonomy);

    // Add filters to URL
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== null && value !== undefined && value !== "") {
        if (Array.isArray(value)) {
          // Handle multi-select filters (e.g., pa_condition: ["new", "used"])
          if (value.length > 0) {
            params.set(key, value.join(","));
          }
        } else {
          // Handle single-value filters
          params.set(key, String(value));
        }
      }
    });

    // Add optional label for breadcrumb
    if (label) {
      params.set("label", label);
    }

    // Don't set page=1 in URL, let ProductListingPage handle default
    // This keeps URLs cleaner and matches the ProductListingPage pattern

    navigate(`/products?${params.toString()}`);
  };

  const handleCategorySelect = (selection) => {
    setIsPopupOpen(false);
  };

  const handlePopupMouseEnter = () => {
    setIsPopupOpen(true);
  };

  const handleClosePopup = () => {
    setIsPopupOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isPopupOpen && !event.target.closest("[data-popup-container]")) {
        setIsPopupOpen(false);
      }
    };

    const handleEscapeKey = (event) => {
      if (event.key === "Escape" && isPopupOpen) {
        setIsPopupOpen(false);
      }
    };

    if (isPopupOpen) {
      document.addEventListener("click", handleClickOutside, true);
      document.addEventListener("keydown", handleEscapeKey);
    }

    return () => {
      document.removeEventListener("click", handleClickOutside, true);
      document.removeEventListener("keydown", handleEscapeKey);
    };
  }, [isPopupOpen]);

  /**
   * Primary navigation items configuration
   * Each item defines taxonomy and filter combinations for common product views
   */
  const navigationItems = {
    forRent: {
      label: "For Rent",
      taxonomy: "equipment-rent",
      filters: {}, // No additional filters - shows all rental equipment
    },
    newForSale: {
      label: "New For Sale",
      taxonomy: "equipment-buy",
      filters: { pa_condition: ["new"] }, // Filter: condition = new
    },
    usedForSale: {
      label: "Used For Sale",
      taxonomy: "equipment-buy",
      filters: { pa_condition: ["used", "like-new"] }, // Filter: condition = used OR like-new
    },
  };

  /**
   * Brand navigation items
   * Each brand navigates to equipment-buy with specific brand filter
   */
  const brandItems = [
    {
      label: "Un Forklifts",
      taxonomy: "equipment-buy",
      filters: { pa_brand: ["un-forklifts"] },
    },
    {
      label: "Socma",
      taxonomy: "equipment-buy",
      filters: { pa_brand: ["socma"] },
    },
    {
      label: "Rippa",
      taxonomy: "equipment-buy",
      filters: { pa_brand: ["rippa"] },
    },
    {
      label: "Hengwang",
      taxonomy: "equipment-buy",
      filters: { pa_brand: ["hengwang"] },
    },
    {
      label: "Univ",
      taxonomy: "equipment-buy",
      filters: { pa_brand: ["univ"] },
    },
  ];

  const allMobileMenuItems = [
    {
      label: "All",
      action: () => navigate('/products'),
      path: '/products',
      taxonomy: undefined,
      filters: {},
      icon: "/images/streamline-sharp_buttons-all-solid.png",
      line: "/images/line.png"
    },
    {
      label: "Categories",
      action: () => navigate('/categories'),
      path: '/categories',
      taxonomy: undefined,
      filters: {}
    },
    {
      label: navigationItems.forRent.label,
      action: () => navigateWithFilters(navigationItems.forRent.taxonomy, navigationItems.forRent.filters),
      path: '/products',
      taxonomy: navigationItems.forRent.taxonomy,
      filters: navigationItems.forRent.filters
    },
    {
      label: navigationItems.newForSale.label,
      action: () => navigateWithFilters(navigationItems.newForSale.taxonomy, navigationItems.newForSale.filters),
      path: '/products',
      taxonomy: navigationItems.newForSale.taxonomy,
      filters: navigationItems.newForSale.filters
    },
    {
      label: navigationItems.usedForSale.label,
      action: () => navigateWithFilters(navigationItems.usedForSale.taxonomy, navigationItems.usedForSale.filters),
      path: '/products',
      taxonomy: navigationItems.usedForSale.taxonomy,
      filters: navigationItems.usedForSale.filters
    },
    ...brandItems.map(brand => ({
      label: brand.label,
      action: () => navigateWithFilters(brand.taxonomy, brand.filters, `${brand.label} Equipment`),
      path: '/products',
      taxonomy: brand.taxonomy,
      filters: brand.filters
    })),
    {
      label: "About",
      action: () => navigate('/about-us'),
      path: '/about-us',
      taxonomy: undefined,
      filters: {}
    },
    {
      label: "Contact",
      action: () => navigate('/contact'),
      path: '/contact',
      taxonomy: undefined,
      filters: {}
    }
  ];

  return (
    <>
      <nav className="navbar bg-[#1A1A1A] sticky top-0 z-40 shadow-nav">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo/Brand */}
            <div className="flex items-center flex-shrink-0">
              <Link to="/" className="flex items-center space-x-2">
                <img
                  src="/images/new_header_logo.png"
                  alt="Golden Sparrow"
                  className="h-16 w-auto max-w-none object-contain"
                  style={{ 
                    willChange: 'auto',
                    backfaceVisibility: 'hidden',
                    transform: 'translateZ(0)'
                  }}
                  loading="eager"
                  onError={(e) => {
                    e.target.style.display = "none";
                    e.target.nextSibling.style.display = "flex";
                  }}
                />
                <div className="hidden items-center space-x-2">
                  <Package className="w-8 h-8 text-accent-600" />
                  <span className="font-bold text-xl text-neutral-800">
                    Golden Sparrow
                  </span>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              <div
                onMouseEnter={handlePopupMouseEnter}
                className="relative flex items-center gap-1"
                data-popup-container
              >
                <img className="w-4 h-4" src="/images/streamline-sharp_buttons-all-solid.png" alt="All Products Icon" />
                <button
                  onClick={() => navigate('/products')}
                  className={`nav-link pl-1 px-4 py-2 flex items-center gap-2 text-white font-medium transition-all duration-300 relative ${
                    isActiveNavItem('/products', undefined, {})
                      ? 'nav-link-active'
                      : 'hover:text-opacity-100'
                  }`}
                >
                  <span>All Products</span>
                </button>
                <img className="w-0.5 h-8" src="/images/line.png" alt="Divider" />
              </div>

              <button
                onClick={() =>
                  navigateWithFilters(
                    navigationItems.forRent.taxonomy,
                    navigationItems.forRent.filters
                  )
                }
                className={getNavButtonClasses('/products', navigationItems.forRent.taxonomy, navigationItems.forRent.filters)}
              >
                <span>{navigationItems.forRent.label}</span>
              </button>

              <button
                onClick={() =>
                  navigateWithFilters(
                    navigationItems.newForSale.taxonomy,
                    navigationItems.newForSale.filters
                  )
                }
                className={getNavButtonClasses('/products', navigationItems.newForSale.taxonomy, navigationItems.newForSale.filters)}
              >
                <span>{navigationItems.newForSale.label}</span>
              </button>

              <button
                onClick={() =>
                  navigateWithFilters(
                    navigationItems.usedForSale.taxonomy,
                    navigationItems.usedForSale.filters
                  )
                }
                className={getNavButtonClasses('/products', navigationItems.usedForSale.taxonomy, navigationItems.usedForSale.filters)}
              >
                <span>{navigationItems.usedForSale.label}</span>
              </button>

              <div className="relative">
                <div className="group">
                  <button onClick={() => navigate("/brands")} className="nav-link px-4 py-2 flex items-center gap-1 text-white font-medium">
                    <span>Brands</span>
                  </button>
                  <div 
                    className="absolute top-full left-0 mt-2 w-48 bg-[#1A1A1A] shadow-lg border border-[#fff] border-opacity-20 rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50"
                    style={{ 
                      willChange: 'opacity, visibility',
                      backfaceVisibility: 'hidden',
                      transform: 'translateZ(0)'
                    }}
                  >
                    <div className="py-1">
                      {brandItems.map((brand, index) => (
                        <button
                          key={index}
                          onClick={() =>
                            navigateWithFilters(
                              brand.taxonomy,
                              brand.filters,
                              `${brand.label} Equipment`
                            )
                          }
                          className="block w-full text-left px-4 py-2 text-white font-medium hover:bg-[#2A2A2A] transition-colors duration-200"
                        >
                          {brand.label}
                        </button>
                      ))}
                      <div className="border-t border-[#C7793B] border-opacity-20 mt-1 pt-1">
                        <button
                          onClick={() => navigate("/brands")}
                          className="block w-full text-left px-4 py-2 text-white font-medium hover:bg-[#2A2A2A] transition-colors duration-200"
                        >
                          View All Brands →
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="group">
                  <button className="nav-link px-4 py-2 flex items-center gap-1 text-white font-medium">
                    <span>More</span>
                  </button>
                  <div 
                    className="absolute top-full right-0 mt-2 w-48 bg-[#1A1A1A] shadow-lg border border-[#fff] border-opacity-20 rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50"
                    style={{ 
                      willChange: 'opacity, visibility',
                      backfaceVisibility: 'hidden',
                      transform: 'translateZ(0)'
                    }}
                  >
                    <div className="py-1">
                      <Link
                        to="/about-us"
                        className={getLinkClasses('/about')}
                      >
                        About Us
                      </Link>
                      <Link
                        to="/contact"
                        className={getLinkClasses('/contact')}
                      >
                        Contact
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Medium Screen Navigation */}
            <div className="hidden md:hidden lg:hidden items-center space-x-1">
              <div
                onMouseEnter={handlePopupMouseEnter}
                className="relative flex items-center gap-1"
                data-popup-container
              >
                <img className="w-4 h-4" src="/images/streamline-sharp_buttons-all-solid.png" alt="All Products Icon" />
                <button
                  onClick={() => navigate('/products')}
                  className={`nav-link pl-1 px-2 py-2 flex items-center gap-1 text-white font-medium transition-all duration-300 relative text-sm ${
                    isActiveNavItem('/products', undefined, {})
                      ? 'nav-link-active'
                      : 'hover:text-opacity-100'
                  }`}
                >
                  <span>All</span>
                </button>
              </div>

              <button
                onClick={() =>
                  navigateWithFilters(
                    navigationItems.forRent.taxonomy,
                    navigationItems.forRent.filters
                  )
                }
                className={`nav-link px-2 py-2 text-white transition-all duration-300 relative font-medium text-sm ${
                  isActiveNavItem('/products', navigationItems.forRent.taxonomy, navigationItems.forRent.filters)
                    ? 'nav-link-active'
                    : 'hover:text-opacity-100'
                }`}
              >
                <span>Rent</span>
              </button>

              <button
                onClick={() =>
                  navigateWithFilters(
                    navigationItems.newForSale.taxonomy,
                    navigationItems.newForSale.filters
                  )
                }
                className={`nav-link px-2 py-2 text-white transition-all duration-300 relative font-medium text-sm ${
                  isActiveNavItem('/products', navigationItems.newForSale.taxonomy, navigationItems.newForSale.filters)
                    ? 'nav-link-active'
                    : 'hover:text-opacity-100'
                }`}
              >
                <span>New</span>
              </button>

              <button
                onClick={() =>
                  navigateWithFilters(
                    navigationItems.usedForSale.taxonomy,
                    navigationItems.usedForSale.filters
                  )
                }
                className={`nav-link px-2 py-2 text-white transition-all duration-300 relative font-medium text-sm ${
                  isActiveNavItem('/products', navigationItems.usedForSale.taxonomy, navigationItems.usedForSale.filters)
                    ? 'nav-link-active'
                    : 'hover:text-opacity-100'
                }`}
              >
                <span>Used</span>
              </button>

              <div className="relative">
                <div className="group">
                  <button className="nav-link px-2 py-2 flex items-center gap-1 text-white font-medium text-sm">
                    <span>More</span>
                  </button>
                  <div
                    className="absolute top-full right-0 mt-2 w-40 bg-[#1A1A1A] shadow-lg border border-[#fff] border-opacity-20 rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50"
                    style={{
                      willChange: 'opacity, visibility',
                      backfaceVisibility: 'hidden',
                      transform: 'translateZ(0)'
                    }}
                  >
                    <div className="py-1">
                      {brandItems.map((brand, index) => (
                        <button
                          key={index}
                          onClick={() =>
                            navigateWithFilters(
                              brand.taxonomy,
                              brand.filters,
                              `${brand.label} Equipment`
                            )
                          }
                          className="block w-full text-left px-3 py-1.5 text-white font-medium hover:bg-[#2A2A2A] transition-colors duration-200 text-sm"
                        >
                          {brand.label}
                        </button>
                      ))}
                      <div className="border-t border-[#C7793B] border-opacity-20 mt-1 pt-1">
                        <Link
                          to="/contact"
                          className="block px-3 py-1.5 text-white font-medium hover:bg-[#2A2A2A] transition-colors duration-200 text-sm"
                        >
                          Contact
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Phone Contact */}
            <div className="flex items-center gap-2">
              <button className="gradient-btn" onClick={() => window.location.href = `tel:${phoneNumber}`}>
                <div className="gradient-btn-content">
                  <Phone className="w-4 h-4 mr-2" />
                  <span className="hidden lg:flex">
                    {phoneNumber}
                  </span>
                  <span className="flex sm:flex md:flex lg:hidden">
                    Call Now
                  </span>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Fixed: Horizontal Scrollable Mobile Navigation - Underline only under text */}
        <div className="lg:hidden bg-[#1A1A1A] border-t border-[#FFD200] border-opacity-30">
          <div className="px-2 sm:px-4 py-2">
            <div
              className="flex gap-2 sm:gap-3 overflow-x-auto scrollbar-hide pb-1"
              style={{
                scrollbarWidth: 'none',
                msOverflowStyle: 'none',
              }}
            >
              {allMobileMenuItems.map((item, index) => {
                const isActive = isActiveNavItem(item.path, item.taxonomy, item.filters);
                return (
                  <button
                    key={index}
                    onClick={item.action}
                    className={`mobile-nav-item flex-shrink-0 px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                      isActive ? 'mobile-nav-active text-white' : 'text-white hover:text-opacity-100'
                    }`}
                  >
                    {item.icon && (
                      <img className="w-2.5 h-2.5 sm:w-3 sm:h-3 mr-1 inline" src={item.icon} alt={`${item.label} Icon`} />
                    )}
                    <span className="mobile-nav-text relative text-xs sm:text-sm">{item.label}</span>
                    {item.line && (
                      <img className="w-0.5 h-4 sm:h-5 ml-3 sm:ml-5 inline" src={item.line} alt="Divider" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <style>{`
          /* Hide scrollbar for horizontal scroll */
          .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }

          .scrollbar-hide::-webkit-scrollbar {
            display: none;
          }

          .scrollbar-hide {
            scroll-behavior: smooth;
            -webkit-overflow-scrolling: touch;
          }

          /* Responsive navbar container adjustments */
          @media (max-width: 1130px) and (min-width: 1057px) {
            .navbar .max-w-7xl {
              max-width: 100%;
              padding-left: 1rem;
              padding-right: 1rem;
            }
          }

          @media (max-width: 1200px) and (min-width: 1057px) {
            .nav-link {
              padding-left: 0.75rem;
              padding-right: 0.75rem;
            }
          }

          @media (max-width: 480px) {
            .scrollbar-hide button {
              min-width: fit-content;
              padding-left: 0.5rem;
              padding-right: 0.5rem;
            }
          }

          /* Performance optimization styles */
          .will-change-transform {
            will-change: transform;
          }

          .will-change-opacity {
            will-change: opacity;
          }

          .text-gradient-golden {
            background-size: 100% 100%;
            -webkit-background-clip: text;
            background-clip: text;
          }

          .shadow-elegant {
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15), 0 4px 10px rgba(0, 0, 0, 0.1);
          }

          .nav-item {
            user-select: none;
            -webkit-user-select: none;
            -moz-user-select: none;
            -ms-user-select: none;
          }

          .navbar button, .navbar a {
            text-overflow: ellipsis;
            overflow: hidden;
          }

          /* ===== DESKTOP NAV LINK STYLES ===== */
          .nav-link span {
            position: relative;
            // padding-bottom: 4px;
            display: inline-block;
          }

          /* Active state underline */
          .nav-link-active span::after {
            content: "";
            position: absolute;
            left: 0;
            bottom: 0;
            width: 100%;
            height: 2px;
            background: linear-gradient(159.21deg, #FFD200 11.19%, #F7971E 101.23%);
            border-radius: 1px;
          }

          /* Hover effect - only for non-active items */
          .nav-link:not(.nav-link-active) span::before {
            content: "";
            position: absolute;
            left: 0;
            bottom: 0;
            height: 2px;
            width: 0;
            background: linear-gradient(159.21deg, #FFD200 11.19%, #F7971E 101.23%);
            border-radius: 1px;
            transition: width 0.3s ease-in-out;
          }

          .nav-link:not(.nav-link-active) span:hover::before {
            width: 100%;
          }

          /* ===== MOBILE NAV LINK STYLES ===== */
          /* FIXED: Underline only under text span, not the entire button */
          .mobile-nav-text {
            display: inline-block;
            padding-bottom: 2px;
          }

          /* Active state - underline only under text */
          .mobile-nav-active .mobile-nav-text::after {
            content: "";
            position: absolute;
            left: 0;
            right: 0;
            bottom: 0;
            height: 2px;
            background: linear-gradient(159.21deg, #FFD200 11.19%, #F7971E 101.23%);
            border-radius: 1px;
          }

          /* Hover effect - only for non-active items, only under text */
          .mobile-nav-item:not(.mobile-nav-active) .mobile-nav-text::before {
            content: "";
            position: absolute;
            left: 0;
            right: 0;
            bottom: 0;
            height: 2px;
            width: 0;
            background: linear-gradient(159.21deg, #FFD200 11.19%, #F7971E 101.23%);
            border-radius: 1px;
            transition: width 0.3s ease-in-out;
          }

          .mobile-nav-item:not(.mobile-nav-active):hover .mobile-nav-text::before {
            width: 100%;
          }
        `}</style>
      </nav>

      {/* Category Popup */}
      <CategoryPopup
        isOpen={isPopupOpen}
        onClose={handleClosePopup}
        onSelectCategory={handleCategorySelect}
      />
    </>
  );
}