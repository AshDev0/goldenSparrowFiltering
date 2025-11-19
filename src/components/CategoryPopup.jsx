/**
 * CategoryPopup Component - Complete Fixed Version
 * Displays hierarchical category tree for Sales and Rentals
 * Uses Portal + Fixed Positioning for proper display on all screens
 */

import React, { useState, useMemo, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, X, Package, Loader } from 'lucide-react';
import { buildHierarchy } from '../utils/buildHierarchy';
import { debugLog } from '../constants/config';

const WP_API_BASE = process.env.REACT_APP_WP_BASE || 'https://goldensparrowuae.com/wordpress/wp-json';

export default function CategoryPopup({ 
  isOpen, 
  onClose, 
  onSelectCategory, 
  onMouseEnter, 
  onMouseLeave,
  triggerRef  // NEW PROP: Reference to the "All Products" button
}) {
  const [activeTab, setActiveTab] = useState('sales');
  const [salesCategories, setSalesCategories] = useState([]);
  const [rentalCategories, setRentalCategories] = useState([]);
  const [loadingSales, setLoadingSales] = useState(false);
  const [loadingRentals, setLoadingRentals] = useState(false);
  const [error, setError] = useState(null);
  const [position, setPosition] = useState({ top: 0, left: 0, width: 0 });
  
  const navigate = useNavigate();

  // Calculate position when popup opens or window resizes
  useEffect(() => {
  const calculatePosition = () => {
    if (isOpen && triggerRef?.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      const scrollY = window.scrollY || window.pageYOffset;
      
      setPosition({
        top: rect.bottom + scrollY + 8, // 8px gap
        left: 0, // Start from left edge
        width: window.innerWidth // Full screen width
      });
    }
  };

    calculatePosition();
    
    if (isOpen) {
      window.addEventListener('resize', calculatePosition);
      window.addEventListener('scroll', calculatePosition);
      
      return () => {
        window.removeEventListener('resize', calculatePosition);
        window.removeEventListener('scroll', calculatePosition);
      };
    }
  }, [isOpen, triggerRef]);

  // Fetch Sales categories
  useEffect(() => {
    if (isOpen && salesCategories.length === 0) {
      fetchSalesCategories();
    }
  }, [isOpen]);

  // Fetch Rental categories
  useEffect(() => {
    if (isOpen && activeTab === 'rentals' && rentalCategories.length === 0) {
      fetchRentalCategories();
    }
  }, [isOpen, activeTab]);

  const fetchSalesCategories = async () => {
    setLoadingSales(true);
    setError(null);
    try {
      const response = await fetch(`${WP_API_BASE}/wp/v2/equipment-buy?per_page=100`);
      if (!response.ok) throw new Error('Failed to fetch sales categories');
      const data = await response.json();
      const hierarchy = buildHierarchy(data);
      setSalesCategories(hierarchy);
    } catch (err) {
      debugLog('Error fetching sales categories:', err);
      setError('Failed to load sales categories');
    } finally {
      setLoadingSales(false);
    }
  };

  const fetchRentalCategories = async () => {
    setLoadingRentals(true);
    setError(null);
    try {
      const response = await fetch(`${WP_API_BASE}/wp/v2/equipment-rent?per_page=100`);
      if (!response.ok) throw new Error('Failed to fetch rental categories');
      const data = await response.json();
      const hierarchy = buildHierarchy(data);
      setRentalCategories(hierarchy);
    } catch (err) {
      debugLog('Error fetching rental categories:', err);
      setError('Failed to load rental categories');
    } finally {
      setLoadingRentals(false);
    }
  };

  const currentTree = useMemo(
    () => (activeTab === 'sales' ? salesCategories : rentalCategories),
    [activeTab, salesCategories, rentalCategories]
  );

  const currentLoading = activeTab === 'sales' ? loadingSales : loadingRentals;

  if (!isOpen) return null;

  const handleSelect = (node) => {
    const taxonomy = activeTab === 'sales' ? 'equipment-buy' : 'equipment-rent';
    
    if (onSelectCategory) {
      onSelectCategory({
        taxonomy,
        termId: node.id,
        termSlug: node.slug,
        name: node.name,
      });
    }
    
    navigate(`/products?taxonomy=${taxonomy}&term=${node.slug}&termName=${encodeURIComponent(node.name)}`);
    onClose?.();
  };

  // Render content using Portal
  const popupContent = (
    <div 
  className="fixed pointer-events-none z-[100] w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8"
  style={{
    top: `${position.top}px`,
    left: 0,
    right: 0
  }}
  onMouseEnter={onMouseEnter} 
  onMouseLeave={onMouseLeave}
>
      <style>{`
        .collapse-wrap {
          overflow: hidden;
          transition: max-height 240ms ease-in-out;
        }
        .chev {
          transition: transform 180ms ease;
        }
        .chev-open {
          transform: rotate(90deg);
        }
      `}</style>

      <div 
  className="bg-white w-full max-w-5xl rounded-xl shadow-2xl overflow-hidden pointer-events-auto"
  style={{ 
    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' 
  }}
  data-popup-container
>
        {/* Header */}
        <div className="bg-[#1A1A1A] text-white px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex justify-between items-center">
            <h2 className="text-lg sm:text-2xl font-bold font-display">Browse All Categories</h2>
            <button
              onClick={onClose}
              className="text-white/80 hover:text-white transition-colors p-1"
              aria-label="Close"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-neutral-50 border-b">
          <div className="flex">
            <button
              className={`flex-1 px-3 sm:px-6 py-3 sm:py-4 text-sm sm:text-base font-semibold transition-colors relative ${
                activeTab === 'sales'
                  ? 'bg-white text-black border-b-2 border-black'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
              onClick={() => setActiveTab('sales')}
            >
              <span className="flex items-center justify-center gap-2">
                Equipment for Sale
              </span>
            </button>
            <button
              className={`flex-1 px-3 sm:px-6 py-3 sm:py-4 text-sm sm:text-base font-semibold transition-colors relative ${
                activeTab === 'rentals'
                  ? 'bg-white text-black border-b-2 border-black'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
              onClick={() => setActiveTab('rentals')}
            >
              <span className="flex items-center justify-center gap-2">
                Equipment for Rent
              </span>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 max-h-[60vh] sm:max-h-[70vh] overflow-y-auto">
          {error ? (
            <div className="text-red-600 text-center py-8">
              <p className="text-sm sm:text-base">{error}</p>
              <button 
                onClick={activeTab === 'sales' ? fetchSalesCategories : fetchRentalCategories}
                className="mt-4 px-4 py-2 text-sm sm:text-base bg-accent-600 text-white rounded-xl hover:bg-accent-700 transition-colors"
              >
                Retry
              </button>
            </div>
          ) : currentLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader className="w-6 h-6 sm:w-8 sm:h-8 animate-spin text-black" />
              <span className="ml-3 text-sm sm:text-base text-neutral-600">Loading categories...</span>
            </div>
          ) : currentTree.length === 0 ? (
            <div className="text-center py-12 text-neutral-500">
              <Package className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 text-neutral-300" />
              <p className="text-sm sm:text-base">No categories found</p>
            </div>
          ) : (
            <CategoryTree
              categories={currentTree}
              onSelect={handleSelect}
              defaultOpenDepth={0}
            />
          )}
        </div>
      </div>
    </div>
  );

  // Render using portal to escape parent constraints
  return createPortal(popupContent, document.body);
}

/* ---------- Collapsible Tree Component ---------- */

function CategoryTree({ categories, onSelect, defaultOpenDepth = 0 }) {
  return (
    <ul className="space-y-1 sm:space-y-2">
      {categories.map((cat) => (
        <CategoryNode
          key={cat.id}
          category={cat}
          depth={0}
          defaultOpenDepth={defaultOpenDepth}
          onSelect={onSelect}
        />
      ))}
    </ul>
  );
}

function CategoryNode({ category, depth, defaultOpenDepth, onSelect }) {
  const [isOpen, setIsOpen] = useState(depth <= defaultOpenDepth);
  const hasChildren = Array.isArray(category.children) && category.children.length > 0;
  const toggle = (e) => {
    e.stopPropagation();
    if (hasChildren) setIsOpen((v) => !v);
  };

  const onClickLabel = (e) => {
    e.stopPropagation();
    onSelect?.(category);
  };

  const maxH = isOpen ? '999px' : '0px';

  return (
    <li>
      <div 
        className={`
          flex items-center py-1.5 sm:py-2 px-2 sm:px-3 rounded-lg sm:rounded-xl cursor-pointer
          hover:bg-neutral-50 transition-colors
          ${depth === 0 ? 'font-semibold' : ''}
        `}
      >
        {/* Chevron */}
        {hasChildren ? (
          <button
            className={`chev mr-1 sm:mr-2 text-neutral-400 hover:text-neutral-600 p-0.5 sm:p-1 ${
              isOpen ? 'chev-open' : ''
            }`}
            onClick={toggle}
            aria-label={isOpen ? 'Collapse' : 'Expand'}
          >
            <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
          </button>
        ) : (
          <span className="w-5 sm:w-7 mr-1 sm:mr-2" />
        )}

        {/* Label */}
        <button
          onClick={onClickLabel}
          className="flex-1 text-left text-sm sm:text-base hover:transition-colors"
          title={`View ${category.name} products`}
        >
          <span>{category.name}</span>
          {category.count > 0 && (
            <span className="ml-2 text-xs text-neutral-500"></span>
          )}
        </button>
      </div>

      {/* Children */}
      {hasChildren && (
        <div
          className="ml-4 sm:ml-6 border-l-2 border-neutral-100 collapse-wrap"
          style={{ maxHeight: maxH }}
        >
          <ul className="pl-2 sm:pl-4 mt-1 space-y-1">
            {category.children.map((child) => (
              <CategoryNode
                key={child.id}
                category={child}
                depth={depth + 1}
                defaultOpenDepth={defaultOpenDepth}
                onSelect={onSelect}
              />
            ))}
          </ul>
        </div>
      )}
    </li>
  );
}