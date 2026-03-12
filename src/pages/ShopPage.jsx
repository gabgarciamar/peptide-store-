import { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { SlidersHorizontal, X, ChevronDown, Search, ChevronRight } from 'lucide-react';
import { products, categories } from '../data/products';
import ProductCard from '../components/ProductCard';

const sortOptions = [
  { value: 'popular', label: 'Most Popular' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'newest', label: 'Newest' },
];

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCat = searchParams.get('cat') || 'all';
  const searchQ = searchParams.get('q') || '';

  const [sort, setSort] = useState('popular');
  const [priceMax, setPriceMax] = useState(200);
  const [minPurity, setMinPurity] = useState(98);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [localSearch, setLocalSearch] = useState(searchQ);

  const filtered = useMemo(() => {
    let result = [...products];

    // Category filter
    if (activeCat && activeCat !== 'all') {
      result = result.filter(p => p.category === activeCat);
    }

    // Search filter
    const q = (localSearch || searchQ).toLowerCase();
    if (q) {
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.cas.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    }

    // Price filter
    result = result.filter(p => p.price <= priceMax);

    // Purity filter
    result = result.filter(p => parseFloat(p.purity) >= minPurity);

    // In stock
    if (inStockOnly) result = result.filter(p => p.inStock);

    // Sort
    switch (sort) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'popular':
        result.sort((a, b) => b.reviews - a.reviews);
        break;
      default:
        break;
    }

    return result;
  }, [activeCat, localSearch, searchQ, sort, priceMax, minPurity, inStockOnly]);

  const setCat = (catId) => {
    const params = new URLSearchParams(searchParams);
    if (catId === 'all') {
      params.delete('cat');
    } else {
      params.set('cat', catId);
    }
    setSearchParams(params);
  };

  const activeCatData = categories.find(c => c.id === activeCat);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-slate-500 mb-6">
        <Link to="/" className="hover:text-sky-600">Home</Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-slate-900 font-medium">
          {activeCatData ? activeCatData.name : 'All Products'}
        </span>
      </nav>

      {/* Page header */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900">
          {activeCatData ? activeCatData.name : 'All Research Peptides'}
        </h1>
        {activeCatData && (
          <p className="text-slate-600 mt-1">{activeCatData.description}</p>
        )}
        <p className="text-sm text-slate-500 mt-1">{filtered.length} products</p>
      </div>

      <div className="flex gap-8">
        {/* Sidebar filters — desktop */}
        <aside className="hidden lg:block w-60 flex-shrink-0">
          <FilterPanel
            activeCat={activeCat}
            setCat={setCat}
            priceMax={priceMax}
            setPriceMax={setPriceMax}
            minPurity={minPurity}
            setMinPurity={setMinPurity}
            inStockOnly={inStockOnly}
            setInStockOnly={setInStockOnly}
            localSearch={localSearch}
            setLocalSearch={setLocalSearch}
          />
        </aside>

        <div className="flex-1 min-w-0">
          {/* Toolbar */}
          <div className="flex items-center justify-between gap-4 mb-6">
            <button
              className="lg:hidden flex items-center gap-2 border border-slate-300 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50"
              onClick={() => setFiltersOpen(true)}
            >
              <SlidersHorizontal className="w-4 h-4" /> Filters
            </button>

            <div className="flex items-center gap-2 ml-auto">
              <span className="text-sm text-slate-500 hidden sm:block">Sort by:</span>
              <div className="relative">
                <select
                  value={sort}
                  onChange={e => setSort(e.target.value)}
                  className="appearance-none border border-slate-300 rounded-lg pl-3 pr-8 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 bg-white"
                >
                  {sortOptions.map(o => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Category chips */}
          <div className="flex gap-2 flex-wrap mb-6">
            <button
              onClick={() => setCat('all')}
              className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                activeCat === 'all'
                  ? 'bg-sky-600 text-white border-sky-600'
                  : 'border-slate-300 text-slate-600 hover:border-sky-400'
              }`}
            >
              All
            </button>
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setCat(cat.id)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                  activeCat === cat.id
                    ? 'bg-sky-600 text-white border-sky-600'
                    : 'border-slate-300 text-slate-600 hover:border-sky-400'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Products grid */}
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {filtered.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-24">
              <div className="text-6xl mb-4">🔬</div>
              <h3 className="text-lg font-semibold text-slate-700 mb-2">No products found</h3>
              <p className="text-slate-500 mb-4">Try adjusting your filters or search query.</p>
              <button
                onClick={() => { setCat('all'); setLocalSearch(''); setPriceMax(200); setMinPurity(98); }}
                className="text-sky-600 font-medium hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile filter drawer */}
      {filtersOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/40" onClick={() => setFiltersOpen(false)} />
          <div className="relative ml-auto w-80 bg-white h-full overflow-y-auto shadow-xl">
            <div className="flex items-center justify-between p-4 border-b">
              <h2 className="font-bold text-lg">Filters</h2>
              <button onClick={() => setFiltersOpen(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4">
              <FilterPanel
                activeCat={activeCat}
                setCat={(id) => { setCat(id); setFiltersOpen(false); }}
                priceMax={priceMax}
                setPriceMax={setPriceMax}
                minPurity={minPurity}
                setMinPurity={setMinPurity}
                inStockOnly={inStockOnly}
                setInStockOnly={setInStockOnly}
                localSearch={localSearch}
                setLocalSearch={setLocalSearch}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function FilterPanel({ activeCat, setCat, priceMax, setPriceMax, minPurity, setMinPurity, inStockOnly, setInStockOnly, localSearch, setLocalSearch }) {
  return (
    <div className="space-y-6">
      {/* Search */}
      <div>
        <h3 className="font-semibold text-slate-900 mb-3 text-sm uppercase tracking-wider">Search</h3>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={localSearch}
            onChange={e => setLocalSearch(e.target.value)}
            placeholder="Name, CAS, keyword..."
            className="w-full border border-slate-300 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
        </div>
      </div>

      {/* Category */}
      <div>
        <h3 className="font-semibold text-slate-900 mb-3 text-sm uppercase tracking-wider">Category</h3>
        <div className="space-y-1.5">
          <button
            onClick={() => setCat('all')}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
              activeCat === 'all' ? 'bg-sky-50 text-sky-700 font-semibold' : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            All Products
          </button>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setCat(cat.id)}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                activeCat === cat.id ? 'bg-sky-50 text-sky-700 font-semibold' : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Price */}
      <div>
        <h3 className="font-semibold text-slate-900 mb-3 text-sm uppercase tracking-wider">Max Price</h3>
        <input
          type="range"
          min={20}
          max={200}
          value={priceMax}
          onChange={e => setPriceMax(Number(e.target.value))}
          className="w-full accent-sky-600"
        />
        <div className="flex justify-between text-xs text-slate-500 mt-1">
          <span>$20</span>
          <span className="font-semibold text-sky-600">${priceMax}</span>
          <span>$200</span>
        </div>
      </div>

      {/* Purity */}
      <div>
        <h3 className="font-semibold text-slate-900 mb-3 text-sm uppercase tracking-wider">Min Purity</h3>
        <input
          type="range"
          min={95}
          max={99.5}
          step={0.1}
          value={minPurity}
          onChange={e => setMinPurity(Number(e.target.value))}
          className="w-full accent-sky-600"
        />
        <div className="flex justify-between text-xs text-slate-500 mt-1">
          <span>95%</span>
          <span className="font-semibold text-sky-600">{minPurity}%+</span>
          <span>99.5%</span>
        </div>
      </div>

      {/* In Stock */}
      <div>
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={e => setInStockOnly(e.target.checked)}
            className="w-4 h-4 rounded accent-sky-600"
          />
          <span className="text-sm text-slate-700 font-medium">In Stock Only</span>
        </label>
      </div>
    </div>
  );
}
