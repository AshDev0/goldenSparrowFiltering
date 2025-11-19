/**
 * ProductListingPage Component - With Pinned Products Feature
 * Now pins top 3 forklifts when coming from Forklifts category
 */
import React, { useState, useEffect, useRef } from "react";
import { useSearchParams, useNavigate, Link } from "react-router-dom";
import {
  Package,
  Home,
  ChevronRight,
  Grid,
  List,
  Filter,
  X,
  ChevronDown,
} from "lucide-react";
import FilterPanel from "../components/FiltersPanel";
import ProductCard, { ProductCardSkeleton } from "../components/NewProductCard";
import Pagination from "../components/Pagination";
import { fetchProducts, fetchFilterOptions } from "../services/api";
import useDebounce from "../hooks/useDebounce";
import { API_CONFIG, SORT_OPTIONS, debugLog } from "../constants/config";

/**
 * Sorts products array to pin specific items at the top
 * @param {Array} products - Array of product objects
 * @param {Object} pinConfig - Configuration for pinning
 * @param {string} pinConfig.category - Category to match
 * @param {string} pinConfig.tag - Tag to match
 * @param {number} pinConfig.limit - Maximum number of items to pin
 * @returns {Array} Sorted products array with pinned items at top
 */
const sortProductsWithPinnedItems = (
  products,
  { category, tag, limit = 3 }
) => {
  const pinned = [];
  const regular = [];
  products.forEach((product) => {
    // Normalize category lookup
    const productCategory =
      product.attributes?.pa_category ||
      product.pa_category ||
      product.category ||
      "";
    const productTags = Array.isArray(product.tags)
      ? product.tags.map((t) => (typeof t === "object" ? t.slug || t.name : t))
      : [];

    const matchesCategory =
      productCategory?.toString().toLowerCase() === category.toLowerCase();

    const matchesTag =
      productTags.includes(tag) || productTags.includes(tag.toLowerCase());

    if (matchesCategory && matchesTag && pinned.length < limit) {
      pinned.push(product);
    } else {
      regular.push(product);
    }
  });

  return [...pinned, ...regular];
};

export default function ProductListingPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const isInternalUpdate = useRef(false);

  // State for taxonomy selection
  const [sort, setSort] = useState({ orderby: "rand", order: "desc" });
  const [viewMode, setViewMode] = useState("grid");
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const initialTaxonomy = searchParams.get("taxonomy") || "equipment-buy";

  const parseFiltersFromParams = (params) => {
    const reservedParams = [
      "taxonomy",
      "term",
      "termName",
      "label",
      "page",
      "sort",
      "order",
    ];
    const f = {};
    params.forEach((value, key) => {
      if (!reservedParams.includes(key)) {
        if (value && value.includes(",")) {
          f[key] = value
            .split(",")
            .map((v) => v.trim())
            .filter(Boolean);
        } else if (value) {
          f[key] = value;
        }
      }
    });
    return f;
  };

  const [selectedTaxonomy, setSelectedTaxonomy] = useState(initialTaxonomy);
  const [filters, setFilters] = useState(() =>
    parseFiltersFromParams(searchParams)
  );
  const [page, setPage] = useState(() =>
    Math.max(1, parseInt(searchParams.get("page")) || 1)
  );

  // Track pinned product IDs for visual indicators
  const [pinnedProductIds, setPinnedProductIds] = useState([]);
  const [pinnedProducts, setPinnedProducts] = useState([]);

  // Prevent body scroll when mobile filters are open and handle escape key
  useEffect(() => {
    if (showMobileFilters) {
      document.body.style.overflow = "hidden";

      // Handle escape key
      const handleEscape = (e) => {
        if (e.key === "Escape") {
          setShowMobileFilters(false);
        }
      };

      document.addEventListener("keydown", handleEscape);

      return () => {
        document.removeEventListener("keydown", handleEscape);
        document.body.style.overflow = "unset";
      };
    } else {
      document.body.style.overflow = "unset";
    }

    // Cleanup on unmount
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [showMobileFilters]);

  // Data State
  const [products, setProducts] = useState([]);
  const [totalProducts, setTotalProducts] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [filterOptions, setFilterOptions] = useState(null);

  // Loading States
  const [productsLoading, setProductsLoading] = useState(false);
  const [filtersLoading, setFiltersLoading] = useState(false);
  const [error, setError] = useState(null);

  // Debounced search - only trigger if meets minimum character requirement
  const searchValue = filters.search || "";
  const debouncedSearch = useDebounce(
    searchValue.length >= 3 ? searchValue : "",
    500
  );

  // Count active filters (excluding search)
  const activeFilterCount = Object.keys(filters).filter((key) => {
    if (key === "search") return false;
    const value = filters[key];
    return (
      value !== undefined &&
      value !== "" &&
      (Array.isArray(value) ? value.length > 0 : true)
    );
  }).length;

  // CRITICAL FIX: Sync state from URL on mount and navigation changes
  useEffect(() => {
    if (isInternalUpdate.current) {
      debugLog("⏭️ Skipping URL sync - internal update detected");
      isInternalUpdate.current = false;
      return;
    }

    debugLog("🔄 URL changed - syncing state from URL params");

    const taxonomy = searchParams.get("taxonomy") || "equipment-buy";
    const pageFromUrl = Math.max(1, parseInt(searchParams.get("page")) || 1);
    const sortFromUrl = searchParams.get("sort") || "rand";
    const orderFromUrl = searchParams.get("order") || "desc";

    const newFilters = {};
    const reservedParams = [
      "taxonomy",
      "term",
      "termName",
      "label",
      "page",
      "sort",
      "order",
    ];

    searchParams.forEach((value, key) => {
      if (!reservedParams.includes(key)) {
        if (value && value.includes(",")) {
          newFilters[key] = value
            .split(",")
            .map((v) => v.trim())
            .filter((v) => v);
        } else if (value) {
          newFilters[key] = value;
        }
      }
    });

    debugLog("📥 Syncing from URL:", {
      taxonomy,
      newFilters,
      page: pageFromUrl,
    });

    if (selectedTaxonomy !== taxonomy) {
      setSelectedTaxonomy(taxonomy);
      setFilters(newFilters);
    }

    const filtersChanged =
      JSON.stringify(filters) !== JSON.stringify(newFilters);
    if (filtersChanged && selectedTaxonomy === taxonomy) {
      setFilters(newFilters);
    }

    if (sort.orderby !== sortFromUrl || sort.order !== orderFromUrl) {
      setSort({ orderby: sortFromUrl, order: orderFromUrl });
    }

    if (page !== pageFromUrl) {
      setPage(pageFromUrl);
    }

    if (error) {
      setError(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  // Taxonomy toggle configuration
  const taxonomyOptions = [
    {
      value: "equipment-buy",
      label: "Buy",
      icon: "",
      color: "",
    },
    {
      value: "equipment-rent",
      label: "Rent",
      icon: "",
      color: "",
    },
  ];

  // Handle taxonomy change
  const handleTaxonomyChange = (newTaxonomy) => {
    setSelectedTaxonomy(newTaxonomy);
    setFilters({});
    isInternalUpdate.current = true;

    const params = new URLSearchParams();
    params.set("taxonomy", newTaxonomy);

    setSearchParams(params);

    if (showMobileFilters) {
      setShowMobileFilters(false);
    }
  };

  // Handle filter changes
  const handleFilterChange = (newFilters) => {
    isInternalUpdate.current = true;
    setFilters(newFilters);

    const params = new URLSearchParams(searchParams);
    const reservedParams = [
      "taxonomy",
      "term",
      "termName",
      "label",
      "page",
      "sort",
      "order",
    ];

    const keysToRemove = [];
    params.forEach((value, key) => {
      if (!reservedParams.includes(key)) {
        keysToRemove.push(key);
      }
    });
    keysToRemove.forEach((key) => params.delete(key));

    Object.entries(newFilters).forEach(([key, value]) => {
      if (value !== null && value !== undefined && value !== "") {
        if (Array.isArray(value)) {
          if (value.length > 0) {
            params.set(key, value.join(","));
          }
        } else {
          params.set(key, String(value));
        }
      }
    });

    if (page !== 1) {
      params.set("page", "1");
      setPage(1);
    } else {
      params.delete("page");
    }

    setSearchParams(params, { replace: true });

    if (showMobileFilters) {
      setShowMobileFilters(false);
    }
  };

  // Load filter options
  useEffect(() => {
    const loadFilterOptions = async () => {
      setFiltersLoading(true);
      try {
        const data = await fetchFilterOptions(selectedTaxonomy);
        setFilterOptions(data);
      } catch (err) {
        debugLog("Failed to load filter options:", err);
        setError(`Failed to load filters: ${err.message}`);
      } finally {
        setFiltersLoading(false);
      }
    };

    loadFilterOptions();
  }, [selectedTaxonomy]);

  // Load pinned products (bestselling)
  useEffect(() => {

    // Skip loading if not on page 1
  if (page !== 1) {
    setPinnedProducts([]);
    return;
  }


    const loadPinnedProducts = async () => {
      try {
        const res = await fetch(
          "https://goldensparrowuae.com/wordpress/wp-json/custom/v1/products?pa_bestselling=yes&per_page=20"
        );
        const data = await res.json();
        if (!data || !data.products) return;

        const selectedTermName = searchParams.get("termName") || "";

        // Fallback for child terms
        const parentTermMap = {
          "Diesel Forklifts": "Forklifts",
          "Electric Forklifts": "Forklifts",
        };

        const effectiveTerm =
          parentTermMap[selectedTermName] || selectedTermName;

        // Filter by matching pa_categories
        const filteredPinned = data.products.filter((product) => {
          const categories = product.attributes?.pa_categories || [];
          return categories.some(
            (cat) =>
              cat.toLowerCase().trim() === effectiveTerm.toLowerCase().trim()
          );
        });

        debugLog("✅ Filtered pinned products:", filteredPinned);
        setPinnedProducts(filteredPinned);
      } catch (err) {
        console.error("❌ Failed to load pinned products:", err);
        setPinnedProducts([]);
      }
    };

    loadPinnedProducts();
  }, [searchParams, page]);

  // Load products with exclusion and top-up logic
  useEffect(() => {
    const loadProducts = async () => {
      setProductsLoading(true);
      setError(null);

      try {
        const term = searchParams.get("term") || "";
        const termName = searchParams.get("termName") || "";

        const PER_PAGE = API_CONFIG.DEFAULT_PER_PAGE;
        const baseParams = {
          taxonomy: selectedTaxonomy,
          term,
          page,
          per_page: PER_PAGE,
          orderby: sort.orderby,
          order: sort.order,
          ...filters,
        };

        if (debouncedSearch) {
          baseParams.search = debouncedSearch;
        } else {
          delete baseParams.search;
        }

        debugLog("Loading products with params:", baseParams);

        // Fetch current page
        const firstResponse = await fetchProducts(baseParams);
        let sortedProducts = firstResponse.products || [];

        // Apply forklift pinning logic (visual badges only)
        const shouldPinForklifts = termName.toLowerCase() === "forklifts";
        let forkliftPinnedIds = [];
        
        if (shouldPinForklifts && page === 1) {
          sortedProducts = sortProductsWithPinnedItems(sortedProducts, {
            category: "Forklifts",
            tag: "Best Selling",
            limit: 3,
          });
          forkliftPinnedIds = sortedProducts.slice(0, 3).map((p) => p.id);
          debugLog(
            "📌 Pinned forklifts (visual only):",
            forkliftPinnedIds
          );
        }

        // Build exclusion set from bestselling pinned products
        const excludedIds = new Set(pinnedProducts.map((p) => p.id));

        debugLog("🚫 Excluding product IDs:", Array.from(excludedIds));

        // Filter current page to exclude pinned products
        const pageFiltered = sortedProducts.filter(
          (p) => !excludedIds.has(p.id)
        );

        debugLog("📦 Products after exclusion:", pageFiltered.length);

        // Collect filtered products
        const collected = [...pageFiltered];
        const totalPagesFromApi = firstResponse.totalPages ?? 1;

        // Top-up logic: fetch additional pages if needed to fill the grid
        if (collected.length < PER_PAGE && page < totalPagesFromApi) {
          let nextPage = page + 1;
          const MAX_FETCH_ATTEMPTS = 5; // Prevent infinite loops
          let fetchAttempts = 0;

          while (
            collected.length < PER_PAGE &&
            nextPage <= totalPagesFromApi &&
            fetchAttempts < MAX_FETCH_ATTEMPTS
          ) {
            const topUpParams = { ...baseParams, page: nextPage };
            debugLog("🔄 Top-up fetch, page:", nextPage);

            try {
              const nextResp = await fetchProducts(topUpParams);
              let nextProducts = nextResp.products || [];

              // Filter out excluded IDs and duplicates
              const nextFiltered = nextProducts.filter(
                (p) =>
                  !excludedIds.has(p.id) &&
                  !collected.some((c) => c.id === p.id)
              );

              if (nextFiltered.length === 0) {
                debugLog("⚠️ No more unique products available");
                break;
              }

              // Add only what we need to reach PER_PAGE
              const needed = PER_PAGE - collected.length;
              collected.push(...nextFiltered.slice(0, needed));

              nextPage++;
              fetchAttempts++;
            } catch (err) {
              debugLog("❌ Top-up fetch failed:", err);
              break;
            }
          }
        }

        debugLog("✅ Final collected products:", collected.length);

        // Set visible products
        setProducts(collected);
        setPinnedProductIds(forkliftPinnedIds);

        // Calculate visible total (excluding pinned products)
        const apiTotal =
          typeof firstResponse.total === "number" ? firstResponse.total : 0;
        const approxVisibleTotal = Math.max(0, apiTotal - excludedIds.size);

        setTotalProducts(approxVisibleTotal);

        // Calculate total pages based on visible products
        const estimatedPages = Math.max(
          1,
          Math.ceil(approxVisibleTotal / PER_PAGE)
        );
        setTotalPages(estimatedPages);

        debugLog("📊 Total visible:", approxVisibleTotal, "Pages:", estimatedPages);
      } catch (err) {
        debugLog("Failed to load products:", err);
        setError(`Failed to load products: ${err.message}`);
        setProducts([]);
        setPinnedProductIds([]);
      } finally {
        setProductsLoading(false);
      }
    };

    loadProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    selectedTaxonomy,
    page,
    sort.orderby,
    sort.order,
    debouncedSearch,
    JSON.stringify(filters),
    searchParams.toString(),
    pinnedProducts.length, // Re-run when pinned products change
  ]);

  // Handle sort change
  const handleSortChange = (value) => {
    isInternalUpdate.current = true;

    const [orderby, order] = value.split("-");
    const newSort = { orderby, order: order || "desc" };
    setSort(newSort);

    const params = new URLSearchParams(searchParams);
    params.set("sort", orderby);
    params.set("order", order || "desc");

    setSearchParams(params, { replace: false });
  };

  // Handle page change
  const handlePageChange = (newPage) => {
    debugLog("🔄 Page change requested:", {
      from: page,
      to: newPage,
      currentFilters: filters,
    });

    isInternalUpdate.current = true;
    setPage(newPage);

    const params = new URLSearchParams(searchParams);
    if (newPage > 1) {
      params.set("page", newPage.toString());
    } else {
      params.delete("page");
    }

    debugLog("📤 Updating URL with params:", Object.fromEntries(params));

    setSearchParams(params, { replace: false });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Build breadcrumb
  const getBreadcrumb = () => {
    const parts = [
      { label: <Home className="w-4 h-4" />, path: "/" },
      { label: "Inventory", path: "/products" },
    ];

    const termName = searchParams.get("termName") || "";
    const label = searchParams.get("label") || "";

    if (selectedTaxonomy === "equipment-buy") {
      parts.push({
        label: "For Sale",
        path: "/products?taxonomy=equipment-buy",
      });
    } else {
      parts.push({
        label: "For Rent",
        path: "/products?taxonomy=equipment-rent",
      });
    }

    // if (termName) {
    //   parts.push({ label: termName, path: null });
    // } else if (label) {
    //   parts.push({ label: label, path: null });
    // }

    // if (filters.pa_condition) {
    //   const conditions = Array.isArray(filters.pa_condition)
    //     ? filters.pa_condition
    //     : [filters.pa_condition];
    //   if (conditions.includes("used") || conditions.includes("like-new")) {
    //     parts.push({ label: "Used Equipment", path: null });
    //   } else if (conditions.includes("new")) {
    //     parts.push({ label: "New Equipment", path: null });
    //   }
    // }

    return parts;
  };

  const breadcrumb = getBreadcrumb();
  const termName = searchParams.get("termName") || "";
  const label = searchParams.get("label") || "";

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Breadcrumb */}
        <nav
          className="flex items-center text-sm text-gray-600 mb-6"
          aria-label="Breadcrumb"
        >
          {breadcrumb.map((item, index) => (
            <React.Fragment key={index}>
              {index > 0 && <ChevronRight className="w-4 h-4 mx-2" />}
              {item.path ? (
                <Link to={item.path} className="hover:underline">
                  {item.label}
                </Link>
              ) : (
                <span className="text-gray-900 font-medium">{item.label}</span>
              )}
            </React.Fragment>
          ))}
        </nav>

        {/* Page Header */}
        <div className="mb-8">
          {/* Controls Bar */}
          <div className="bg-white rounded-lg shadow-md p-3 sm:p-4 mt-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4">
              <div className="flex flex-row items-center gap-16">
              <h1 className="text-xl sm:text-3xl font-medium text-gray-900 mb-2">
            {termName ||
              label ||
              (selectedTaxonomy === "equipment-buy"
                ? "For Sale"
                : "For Rent")}
          </h1>
              {/* Results Count */}
              <div className="flex items-center">
                <span className="text-[#5B5B5B]">
                  {productsLoading ? (
                    <span className="flex items-center gap-2">
                      <div className="w-5 h-5 border-3 border-gray-300 border-t-[#F7971E] rounded-full animate-spin"></div>
                      <span className="text-gray-700 font-medium">
                        Loading products...
                      </span>
                    </span>
                  ) : (
                    <span>
                      <span className="font-semibold text-[#5B5B5B]">
                        {totalProducts}
                      </span>{" "}
                      products found
                    </span>
                  )}
                </span>
              </div>
              </div>

              {/* Mobile Filter Button and View Mode/Sort Controls */}
              <div className="flex items-center gap-3">
                {/* Mobile Filter Toggle Button */}
                <button
                  onClick={() => setShowMobileFilters(true)}
                  className="lg:hidden flex items-center gap-2 px-3 sm:px-4 py-2 bg-gradient-to-br from-[#FFD200] to-[#F7971E] text-white rounded-md hover:from-[#F7971E] hover:to-[#FFD200] transition-colors relative"
                >
                  <Filter className="w-4 h-4" />
                  <span className="text-xs sm:text-sm font-medium">Filters</span>
                  {activeFilterCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                      {activeFilterCount > 9 ? "9+" : activeFilterCount}
                    </span>
                  )}
                </button>

                {/* View Mode Toggle */}
                <div className="hidden sm:hidden items-center bg-gray-100 rounded-md p-1">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`p-2 rounded transition-colors ${
                      viewMode === "grid"
                        ? "bg-white text-black shadow-sm"
                        : "text-gray-600 hover:text-gray-900"
                    }`}
                    title="Grid view"
                    aria-label="Grid view"
                  >
                    <Grid className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={`p-2 rounded transition-colors ${
                      viewMode === "list"
                        ? "bg-white text-black shadow-sm"
                        : "text-gray-600 hover:text-gray-900"
                    }`}
                    title="List view"
                    aria-label="List view"
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>

                {/* Sort Dropdown */}
                <div className="flex items-center gap-2">
                  <label className="text-sm text-gray-600 hidden sm:inline">
                    Sort by:
                  </label>
                  <div className="relative">
                    <select
                      value={`${sort.orderby}-${sort.order}`}
                      onChange={(e) => handleSortChange(e.target.value)}
                      className="appearance-none pr-10 px-6 text-xs sm:text-base py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
                      aria-label="Sort products"
                    >
                      {SORT_OPTIONS.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-black">
                      <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 " />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div
            className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg"
            role="alert"
          >
            {error}
          </div>
        )}

        {/* Mobile Filter Overlay */}
        {showMobileFilters && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div
              className="absolute inset-0 bg-black bg-opacity-50 transition-opacity duration-300 ease-in-out"
              onClick={() => setShowMobileFilters(false)}
            ></div>

            <div className="absolute inset-y-0 left-0 w-full max-w-sm bg-white shadow-xl overflow-y-auto transform transition-transform duration-300 ease-in-out translate-x-0">
              <div className="p-4">
                <div className="flex items-center justify-end mb-4">
                  <button
                    onClick={() => setShowMobileFilters(false)}
                    className="text-gray-900 font-semibold text-md"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="bg-gray-50 rounded-lg p-3 mb-4">
                  <p className="font-semibold text-sm my-2 text-gray-700">
                    View Products For
                  </p>
                  <div className="flex flex-row gap-2">
                    {taxonomyOptions.map((option) => (
                      <button
                        key={option.value}
                        onClick={() => handleTaxonomyChange(option.value)}
                        className={`w-full
                          px-4 py-3 rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2
                          ${
                            selectedTaxonomy === option.value
                              ? "bg-gradient-to-br from-[#FFD200] to-[#F7971E] text-black shadow-md"
                              : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-200"
                          }
                        `}
                        aria-pressed={selectedTaxonomy === option.value}
                      >
                        <span className="text-lg">{option.icon}</span>
                        <span className="text-sm font-semibold">
                          {option.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <FilterPanel
                  filters={filters}
                  setFilters={handleFilterChange}
                  filterOptions={filterOptions}
                  isLoading={filtersLoading}
                />
              </div>
            </div>
          </div>
        )}

        {/* Main Content Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Filters Sidebar - Hidden on mobile */}
          <aside className="hidden lg:block lg:col-span-1">
            <div className="sticky top-20">
              <div className="bg-white rounded-lg shadow-md p-4 mb-4">
                {/* <p className="font-semibold text-sm my-2 text-gray-700">
                  View Products For
                </p> */}
                <div className="flex gap-2">
                  {taxonomyOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => handleTaxonomyChange(option.value)}
                      className={`
                        w-full px-4 py-3 rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2
                        ${
                          selectedTaxonomy === option.value
                            ? "bg-gradient-to-br from-[#FFD200] to-[#F7971E] text-black shadow-md transform scale-105 hover:from-[#F7971E] hover:to-[#FFD200] transition-colors"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        }
                      `}
                      aria-pressed={selectedTaxonomy === option.value}
                    >
                      <span className="text-lg">{option.icon}</span>
                      <span className="text-sm font-semibold">
                        {option.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <FilterPanel
                filters={filters}
                setFilters={handleFilterChange}
                filterOptions={filterOptions}
                isLoading={filtersLoading}
              />
            </div>
          </aside>

          {/* Products Grid */}
          <main className="col-span-full lg:col-span-3">
            {pinnedProducts.length > 0 && page === 1 && (
              <div className="mb-5">
                <h2 className="text-xl font-semibold mb-4 gradiantText">
                  Our Bestselling Products
                </h2>
                <div className="productListing grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 animate-fadeIn">
                  {pinnedProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      viewMode="grid"
                      taxonomy={selectedTaxonomy}
                      onClick={() =>
                        navigate(
                          `/product/${product.slug || "product"}/GS${
                            product.id
                          }`
                        )
                      }
                    />
                  ))}
                </div>
                <h2 className="text-xl font-semibold mt-4 grayText">
                  Search Results
                </h2>
                <style jsx>{`
                  /* === Gradient Text Style === */
                  .gradiantText {
                    position: relative;
                    font-weight: 600;
                    background: linear-gradient(
                      159.21deg,
                      #eec712 11.19%,
                      #ca7710 101.23%
                    );
                    background-clip: text;
                    -webkit-background-clip: text;
                    color: transparent;
                    -webkit-text-fill-color: transparent;
                  }

                  .gradiantText::after {
                    content: "";
                    position: absolute;
                    top: 50%;
                    left: 65%;
                    transform: translate(-50%, -50%);
                    width: 70%;
                    height: 1.5px;
                    background: linear-gradient(
                      159.21deg,
                      #eec712 11.19%,
                      #ca7710 101.23%
                    );
                    transition: all 0.3s ease;
                  }

                  /* === Gray Text Style === */
                  .grayText {
                    position: relative;
                    font-weight: 600;
                    background: #5b5b5b;
                    background-clip: text;
                    -webkit-background-clip: text;
                    color: transparent;
                    -webkit-text-fill-color: transparent;
                  }

                  .grayText::after {
                    content: "";
                    position: absolute;
                    top: 50%;
                    left: 60%;
                    transform: translate(-50%, -50%);
                    width: 80%;
                    height: 1.5px;
                    background: #5b5b5b;
                    transition: all 0.3s ease;
                  }

                  /* === Responsive Breakpoints === */
                  @media (max-width: 1200px) {
                    .gradiantText::after {
                      left: 68%;
                      width: 62%;
                    }
                    .grayText::after {
                      left: 63%;
                      width: 75%;
                    }
                  }

                  @media (max-width: 992px) {
                    .gradiantText::after {
                      left: 70%;
                      width: 55%;
                    }
                    .grayText::after {
                      left: 65%;
                      width: 70%;
                    }
                  }

                  @media (max-width: 768px) {
                    .gradiantText,
                    .grayText {
                      font-size: 1rem;
                    }

                    .gradiantText::after,
                    .grayText::after {
                      width: 0%;
                    }
                  }

                  @media (min-width: 1600px) {
                    .gradiantText::after {
                      width: 70%;
                    }
                    .grayText::after {
                      width: 80%;
                    }
                  }
                `}</style>
              </div>
            )}

            {productsLoading ? (
              // Loading skeleton
              <div
                className={`productListing grid gap-4 ${
                  viewMode === "grid"
                    ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                    : "grid-cols-1"
                }`}
              >
                {[...Array(6)].map((_, index) => (
                  <ProductCardSkeleton key={index} viewMode={viewMode} />
                ))}
              </div>
            ) : products.length > 0 ? (
              <>
                {/* Products Grid/List */}
                <div
                  className={`productListing grid gap-4 animate-fadeIn ${
                    viewMode === "grid"
                      ? "grid-cols-2 sm:grid-cols-2 lg:grid-cols-3"
                      : "grid-cols-2"
                  }`}
                >
                  {products.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      viewMode={viewMode}
                      taxonomy={selectedTaxonomy}
                      isPinned={pinnedProductIds.includes(product.id)}
                      onClick={() =>
                        navigate(
                          `/product/${product.slug || "product"}/GS${
                            product.id
                          }`
                        )
                      }
                    />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="mt-8">
                    <Pagination
                      currentPage={page}
                      totalPages={totalPages}
                      onPageChange={handlePageChange}
                      isLoading={productsLoading}
                    />
                  </div>
                )}
              </>
            ) : (
              // No Products Found
              <div className="bg-white rounded-lg shadow-md p-12 text-center">
                <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No products found
                </h3>
                <p className="text-gray-500 mb-4">
                  Try adjusting your filters or search terms
                </p>
                {Object.keys(filters).length > 0 && (
                  <button
                    onClick={() => handleFilterChange({})}
                    className="px-4 py-2 bg-gradient-to-br from-[#FFD200] to-[#F7971E] text-white rounded-xl hover:from-[#F7971E] hover:to-[#FFD200] transition-colors"
                  >
                    Clear All Filters
                  </button>
                )}
              </div>
            )}
          </main>
        </div>
      </div>

      <style jsx>{`
        /* Fade-in animation for products */
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.4s ease-out;
        }

        .productListing .recommended-product-card {
          box-shadow: 0px 0px 4px 0px rgba(0, 0, 0, 0.2) !important;
        }

        .productListing .recommended-product-card__title {
          font-size: 1.1rem !important;
        }

        .productListing .recommended-product-card__btn {
          font-size: 0.925rem !important;
        }

        .productListing .recommended-product-card__btn {
          padding: 0 !important;
        }

        .productListing .recommended-product-card__image-wrapper {
          padding: 0 !important;
        }

        .productListing .recommended-product-card__btn--primary {
          padding: 0.5rem !important;
        }

        .productListing .recommended-product-card__btn--secondary {
          background: linear-gradient(
            159.21deg,
            #eec712 11.19%,
            #ca7710 101.23%
          );
          background-clip: text;
          color: transparent;
          -webkit-text-fill-color: transparent;
          display: flex;
          align-items: center;
          gap: 0.3rem;
        }

        .productListing .recommended-product-card__btn--secondary::after {
          content: "›";
          font-size: 18px;
          transition: transform 0.2s ease;
        }

        .productListing .recommended-product-card__image-wrapper {
          padding: 0 !important;
          min-height: 200px;
          max-height: 200px;
        }

        .productListing .recommended-product-card__image-wrapper img {
          min-height: 200px;
          max-height: 200px;
          object-fit: cover;
        }

        .productListing .recommended-product-card__badges {
          bottom: 0.875rem !important;
        }

        .productListing .recommended-product-card__logo {
          width: 80px !important;
        }

        .productListing .recommended-product-card__header {
          align-items: flex-start !important;
        }

        @media (max-width: 480px) {
        .productListing .new-product-card {
          min-height: 100%!important;
        }
        }
      `}</style>
    </div>
  );
}

