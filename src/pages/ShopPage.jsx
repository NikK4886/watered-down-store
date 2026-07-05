import { useEffect, useMemo, useState } from 'react';
import CategoryRail from '../components/CategoryRail';
import FilterPanel, { defaultFilters } from '../components/FilterPanel';
import ProductCard from '../components/ProductCard';
import { useStore } from '../context/StoreContext';
import { products } from '../data/products';

const getCategoryFromRoute = (route) => {
  const queryString = route.split('?')[1];
  if (!queryString) return '';
  return new URLSearchParams(queryString).get('category') ?? '';
};

export default function ShopPage({ route, navigate }) {
  const { searchQuery } = useStore();
  const [filters, setFilters] = useState(defaultFilters);
  const [sort, setSort] = useState('featured');
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  useEffect(() => {
    const category = getCategoryFromRoute(route);
    setFilters((current) => ({
      ...current,
      category: category ? [category] : [],
    }));
  }, [route]);

  const filteredProducts = useMemo(() => {
    const normalizedSearch = searchQuery.trim().toLowerCase();

    const result = products.filter((product) => {
      const searchableText = `${product.name} ${product.brand} ${product.category} ${product.description}`.toLowerCase();
      const matchesSearch = !normalizedSearch || searchableText.includes(normalizedSearch);
      const matchesCategory = !filters.category.length || filters.category.includes(product.category);
      const matchesBrand = !filters.brands.length || filters.brands.includes(product.brand);
      const matchesColor = !filters.colors.length || filters.colors.includes(product.color);
      const matchesSize = !filters.sizes.length || filters.sizes.includes(product.size);
      const matchesPrice = product.price <= filters.maxPrice;
      const matchesRating = product.rating >= filters.minRating;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesBrand &&
        matchesColor &&
        matchesSize &&
        matchesPrice &&
        matchesRating
      );
    });

    return [...result].sort((a, b) => {
      if (sort === 'price-low') return a.price - b.price;
      if (sort === 'price-high') return b.price - a.price;
      if (sort === 'rating') return b.rating - a.rating;
      return Number(b.featured) - Number(a.featured);
    });
  }, [filters, searchQuery, sort]);

  return (
    <main>
      <section className="page-hero content-shell">
        <p className="eyebrow">EXPLORE + NARROW</p>
        <h1>Find your hydration device</h1>
        <p>
          Start broad, combine filters, and reduce the collection until the right bottle remains.
        </p>
      </section>

      <CategoryRail navigate={navigate} />

      <section className="shop-layout content-shell section">
        <button
          type="button"
          className="button button--outline mobile-filter-button"
          aria-expanded={showMobileFilters}
          onClick={() => setShowMobileFilters((visible) => !visible)}
        >
          {showMobileFilters ? 'Hide Filters' : 'Show Filters'}
        </button>

        <div className={showMobileFilters ? 'filter-column filter-column--open' : 'filter-column'}>
          <FilterPanel filters={filters} setFilters={setFilters} resultCount={filteredProducts.length} />
        </div>

        <div className="shop-results">
          <div className="results-toolbar">
            <p aria-live="polite">
              <strong>{filteredProducts.length}</strong> matching products
              {searchQuery && <> for “{searchQuery}”</>}
            </p>
            <label>
              Sort by
              <select value={sort} onChange={(event) => setSort(event.target.value)}>
                <option value="featured">Featured</option>
                <option value="price-low">Price: low to high</option>
                <option value="price-high">Price: high to low</option>
                <option value="rating">Rating</option>
              </select>
            </label>
          </div>

          {filteredProducts.length ? (
            <div className="product-grid">
              {filteredProducts.map((product) => <ProductCard product={product} key={product.id} />)}
            </div>
          ) : (
            <div className="empty-state">
              <h2>No bottles match those choices.</h2>
              <p>Remove one or more filters to widen the results.</p>
              <button className="button button--dark" type="button" onClick={() => setFilters(defaultFilters)}>
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
