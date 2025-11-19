/**
 * FilterPanel Component
 *
 * Displays all available filters including search, price range, operating weight range, and dynamic filters
 * Handles filter state management and provides clear all functionality
 *
 * Features:
 * - Search with minimum 3 character requirement
 * - Operating Weight range filter (From/To numeric inputs)
 * - Dynamic filters from API
 * - Collapsible filter sections
 * - Active filter badges and display
 * - Clear individual or all filters
 */

import { useState, useEffect, useCallback } from 'react';
import PropTypes from 'prop-types';
import {
  Filter,
  Search,
  ChevronUp,
  ChevronDown,
  X,
  RefreshCw
} from 'lucide-react';

const FilterPanel = ({ 
  filters, 
  setFilters, 
  filterOptions, 
  isLoading,
  onRefresh 
}) => {
  // State for expanded/collapsed filter sections
  const [expandedSections, setExpandedSections] = useState({
    price: false,
    // Other sections will be collapsed by default
  });

  // Toggle section expansion
  const toggleSection = (sectionKey) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionKey]: !prev[sectionKey]
    }));
  };
  // Handle checkbox changes for dynamic filters
  const handleCheckboxChange = useCallback((filterKey, value, isChecked) => {
    setFilters(prevFilters => {
      const currentValues = Array.isArray(prevFilters[filterKey]) ? prevFilters[filterKey] : [];

      let newFilters;
      if (isChecked) {
        // Add value to filter array
        newFilters = {
          ...prevFilters,
          [filterKey]: [...currentValues, value]
        };
      } else {
        // Remove value from filter array
        const newValues = currentValues.filter(v => v !== value);

        // If no values left, remove the filter key entirely
        if (newValues.length === 0) {
          const { [filterKey]: removed, ...rest } = prevFilters;
          newFilters = rest;
        } else {
          newFilters = {
            ...prevFilters,
            [filterKey]: newValues
          };
        }
      }

      return newFilters;
    });
  }, [setFilters]);

  // Handle operating weight range change
  const handleOperatingWeightChange = useCallback((type, value) => {
    // Only allow numbers and empty string
    if (value === '' || /^\d*\.?\d*$/.test(value)) {
      setFilters(prevFilters => ({
        ...prevFilters,
        [type]: value
      }));
    }
  }, [setFilters]);

  const handleSearchChange = useCallback((value) => {
    if (value === '') {
      // Remove search from filters when empty
      setFilters(prevFilters => {
        const { search, ...restFilters } = prevFilters;
        return restFilters;
      });
    } else {
      setFilters(prevFilters => ({
        ...prevFilters,
        search: value
      }));
    }
  }, [setFilters]);

  // Clear all filters
  const clearAllFilters = useCallback(() => {
    setFilters({});
  }, [setFilters]);

  // Clear specific filter
  const clearFilter = useCallback((filterKey, value = null) => {
    setFilters(prevFilters => {
      let newFilters;
      if (value !== null && Array.isArray(prevFilters[filterKey])) {
        // Remove specific value from array
        const newValues = prevFilters[filterKey].filter(v => v !== value);
        if (newValues.length === 0) {
          const { [filterKey]: removed, ...rest } = prevFilters;
          newFilters = rest;
        } else {
          newFilters = { ...prevFilters, [filterKey]: newValues };
        }
      } else {
        // Remove entire filter
        const { [filterKey]: removed, ...rest } = prevFilters;
        newFilters = rest;
      }
      return newFilters;
    });
  }, [setFilters]);

  // Count active filters (excluding search)
  const activeFilterCount = Object.keys(filters).filter(key => {
    if (key === 'search') return false;
    const value = filters[key];
    return value !== undefined && value !== '' &&
           (Array.isArray(value) ? value.length > 0 : true);
  }).length;

  // Helper to check if operating weight filter is active
  const hasOperatingWeightFilter = filters.min_operating_weight || filters.max_operating_weight;


  // Auto-expand sections with active filters
  useEffect(() => {
    const sectionsWithActiveFilters = {};

    // Check operating weight
    if (filters.min_operating_weight || filters.max_operating_weight) {
      sectionsWithActiveFilters.operating_weight = true;
    }

    // Check other filters
    Object.keys(filters).forEach(key => {
      if (key !== 'search' && key !== 'min_operating_weight' && key !== 'max_operating_weight') {
        if (filters[key] && (Array.isArray(filters[key]) ? filters[key].length > 0 : filters[key] !== '')) {
          sectionsWithActiveFilters[key] = true;
        }
      }
    });

    // Only update if there are changes to prevent unnecessary re-renders
    const currentExpanded = Object.keys(sectionsWithActiveFilters);
    const needsUpdate = currentExpanded.some(key => !expandedSections[key]);

    if (needsUpdate) {
      setExpandedSections(prev => ({
        ...prev,
        ...sectionsWithActiveFilters
      }));
    }
  }, [filters, expandedSections]); // Dependencies include expandedSections to check for changes

  return (
    <aside role="complementary" aria-label="Product filters" className="bg-white rounded-xl border border-neutral-200 shadow-soft">
      {/* Header */}
      <div className="p-4 border-b border-neutral-200">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-display font-semibold text-neutral-800 flex items-center">
            <Filter className="w-5 h-5 mr-2" aria-hidden="true" />
            Filters
            {activeFilterCount > 0 && (
              <span className="ml-2 bg-accent-100 text-accent-800 text-xs font-medium px-2 py-1 rounded-full" aria-label={`${activeFilterCount} filters active`}>
                {activeFilterCount}
              </span>
            )}
          </h2>
          
          <div className="flex items-center gap-2">
            {onRefresh && (
              <button
                onClick={onRefresh}
                className="p-1 hover:bg-gray-100 rounded transition-colors"
                title="Refresh filters"
              >
                <RefreshCw className="w-4 h-4 text-gray-600" />
              </button>
            )}
            
            {activeFilterCount > 0 && (
              <button
                onClick={clearAllFilters}
                className="text-sm text-red-600 hover:text-red-700 font-medium transition-colors"
              >
                Clear all
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Search Field */}
        <div>
          <label className="block text-sm font-display font-semibold text-gray-700 mb-2">
            Search Products
          </label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={filters.search || ''}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search by Product Name"
              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#FFD200] focus:border-transparent"
            />
            {filters.search && (
              <button
                onClick={() => clearFilter('search')}
                className="absolute right-3 top-1/2 transform -translate-y-1/2"
              >
                <X className="w-4 h-4 text-gray-400 hover:text-gray-600" />
              </button>
            )}
          </div>
          {filters.search && filters.search.length > 0 && filters.search.length < 3 && (
            <p className="text-xs text-amber-600 mt-1">
              Enter at least 3 characters to search
            </p>
          )}
        </div>

        {/* Dynamic Filters from API */}
        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map(i => (
              <div key={i} className="animate-pulse">
                <div className="h-6 bg-gray-200 rounded mb-2"></div>
                <div className="space-y-2">
                  <div className="h-4 bg-gray-200 rounded"></div>
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          filterOptions?.filters && Object.entries(filterOptions.filters).map(([taxonomyKey, filterData]) => {
            // Skip operating weight from dynamic filters since we have a custom range filter
            if (taxonomyKey === 'pa_operating-weight' || taxonomyKey === 'pa_operating_weight') {
              return null;
            }

            if (!filterData.options || filterData.options.length === 0) {
              return null;
            }

            const isExpanded = expandedSections[taxonomyKey] === true;
            const selectedCount = filters[taxonomyKey]?.length || 0;

            return (
              <div key={taxonomyKey}>
                <button
                  onClick={() => toggleSection(taxonomyKey)}
                  className="w-full flex items-center justify-between text-sm font-display font-semibold text-gray-700 hover:text-gray-900 py-1"
                >
                  <span>
                    {filterData.label}
                    {selectedCount > 0 && (
                      <span className="ml-2 text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full">
                        {selectedCount}
                      </span>
                    )}
                  </span>
                  {isExpanded ? 
                    <ChevronUp className="w-4 h-4" /> : 
                    <ChevronDown className="w-4 h-4" />
                  }
                </button>

                {isExpanded && (
                  <div className="mt-2 space-y-1 max-h-48 overflow-y-auto pr-2">
                    {filterData.options.map(option => (
                      <label
                        key={option.slug}
                        className="flex items-center py-1 px-2 hover:bg-gray-50 rounded cursor-pointer group"
                      >
                        <input
                          type="checkbox"
                          checked={filters[taxonomyKey]?.includes(option.slug) || false}
                          onChange={(e) => handleCheckboxChange(taxonomyKey, option.slug, e.target.checked)}
                          className="mr-3 rounded border-gray-300 text-slate-600 focus:ring-[#FFD200]"
                        />
                        <span className="flex-1 text-sm text-gray-700 group-hover:text-gray-900">
                          {option.name}
                        </span>
                        {/* <span className="text-xs text-gray-500">
                          ({option.count})
                        </span> */}
                      </label>
                    ))}
                  </div>
                )}
              </div>
            );
          })
        )}


                {/* Operating Weight Range Filter */}
        <div className="">
          <button
            onClick={() => toggleSection('operating_weight')}
            className="w-full flex items-center justify-between text-sm font-display font-semibold text-gray-700 hover:text-gray-900 py-1"
          >
            <span>
              Operating Weight (kg)
              {hasOperatingWeightFilter && (
                <span className="ml-2 text-xs bg-blue-100 text-slate-800 px-2 py-0.5 rounded-full">
                  Active
                </span>
              )}
            </span>
            {expandedSections.operating_weight ?
              <ChevronUp className="w-4 h-4" /> :
              <ChevronDown className="w-4 h-4" />
            }
          </button>

          {expandedSections.operating_weight && (
            <div className="mt-2 space-y-2">
              {/* Input fields in a row */}
              <div className="flex flex-row gap-3 items-center justify-center">
                <div className="flex-1">
                  <input
                    type="text"
                    inputMode="numeric"
                    value={filters.min_operating_weight || ''}
                    onChange={(e) => handleOperatingWeightChange('min_operating_weight', e.target.value)}
                    placeholder="From"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#FFD200] focus:border-transparent text-sm"
                    aria-label="Minimum operating weight"
                  />
                </div>
                <div className="flex-1">
                  <input
                    type="text"
                    inputMode="numeric"
                    value={filters.max_operating_weight || ''}
                    onChange={(e) => handleOperatingWeightChange('max_operating_weight', e.target.value)}
                    placeholder="To"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#FFD200] focus:border-transparent text-sm"
                    aria-label="Maximum operating weight"
                  />
                </div>
              </div>

              {/* Validation warning below inputs */}
              {filters.min_operating_weight && filters.max_operating_weight &&
               parseFloat(filters.min_operating_weight) > parseFloat(filters.max_operating_weight) && (
                <p className="text-xs text-red-600 mt-1 text-center">
                  Minimum weight cannot be greater than maximum weight
                </p>
              )}

              {/* Clear button below validation */}
              {(filters.min_operating_weight || filters.max_operating_weight) && (
                <button
                  onClick={() => {
                    setFilters(prevFilters => {
                      const { min_operating_weight, max_operating_weight, ...rest } = prevFilters;
                      return rest;
                    });
                  }}
                  className="text-xs text-red-600 hover:text-red-700 font-medium transition-colors w-full text-center"
                >
                  Clear weight range
                </button>
              )}
            </div>
          )}
        </div>

        {/* Active Filters Display */}
        {activeFilterCount > 0 && (
          <div className="pt-3 border-t">
            <h3 className="text-xs font-medium text-gray-600 mb-2">Active Filters:</h3>
            <div className="flex flex-wrap gap-2">
              {/* Dynamic filters */}
              {Object.entries(filters).map(([key, value]) => {
                if (key === 'search' || key === 'min_operating_weight' || key === 'max_operating_weight' || !value) {
                  return null;
                }

                if (Array.isArray(value)) {
                  return value.map(val => {
                    const filterOption = filterOptions?.filters?.[key];
                    const optionName = filterOption?.options?.find(opt => opt.slug === val)?.name || val;

                    return (
                      <span
                        key={`${key}-${val}`}
                        className="inline-flex items-center px-2 py-1 bg-blue-100 text-slate-800 text-xs rounded-full"
                      >
                        {optionName}
                        <button
                          onClick={() => clearFilter(key, val)}
                          className="ml-1 hover:text-slate-900"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    );
                  });
                }
                return null;
              })}

              {/* Operating Weight filters */}
              {filters.min_operating_weight && (
                <span className="inline-flex items-center px-2 py-1 bg-blue-100 text-slate-800 text-xs rounded-full">
                  Min Weight: {filters.min_operating_weight} kg
                  <button
                    onClick={() => clearFilter('min_operating_weight')}
                    className="ml-1 hover:text-slate-900"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              {filters.max_operating_weight && (
                <span className="inline-flex items-center px-2 py-1 bg-blue-100 text-slate-800 text-xs rounded-full">
                  Max Weight: {filters.max_operating_weight} kg
                  <button
                    onClick={() => clearFilter('max_operating_weight')}
                    className="ml-1 hover:text-slate-900"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Filter Summary */}
      {filterOptions?.total > 0 && (
        <div className="px-4 p-4">
          <div className="text-xs text-gray-500 text-center">
            Filtering from {filterOptions.total} total products
          </div>
        </div>
      )}
    </aside>
  );
};

// PropTypes for type checking
FilterPanel.propTypes = {
  filters: PropTypes.object.isRequired,
  setFilters: PropTypes.func.isRequired,
  filterOptions: PropTypes.shape({
    filters: PropTypes.object,
    total: PropTypes.number
  }),
  isLoading: PropTypes.bool,
  onRefresh: PropTypes.func
};

FilterPanel.defaultProps = {
  filterOptions: null,
  isLoading: false,
  onRefresh: null
};

// Export without React.memo temporarily to debug
// The React.memo was preventing re-renders due to setFilters reference changes
export default FilterPanel;