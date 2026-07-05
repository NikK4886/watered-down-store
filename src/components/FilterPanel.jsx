import { brands, categories, colors, sizes } from '../data/products';

export const defaultFilters = {
  category: [],
  brands: [],
  colors: [],
  sizes: [],
  maxPrice: 120,
  minRating: 4.5,
};

const toggleArrayValue = (values, value) =>
  values.includes(value) ? values.filter((item) => item !== value) : [...values, value];

export default function FilterPanel({ filters, setFilters, resultCount }) {
  const updateArrayFilter = (key, value) => {
    setFilters((current) => ({
      ...current,
      [key]: toggleArrayValue(current[key], value),
    }));
  };

  const clearFilters = () => setFilters(defaultFilters);

  return (
    <aside className="filter-panel" aria-labelledby="filter-heading">
      <div className="filter-panel__heading">
        <div>
          <p className="eyebrow">FACETED SEARCH</p>
          <h2 id="filter-heading">Filter products</h2>
        </div>
        <span className="result-pill">{resultCount} results</span>
      </div>

      <fieldset>
        <legend>Category</legend>
        {categories.map((category) => (
          <label className="check-row" key={category.name}>
            <input
              type="checkbox"
              checked={filters.category.includes(category.name)}
              onChange={() => updateArrayFilter('category', category.name)}
            />
            <span>{category.name}</span>
          </label>
        ))}
      </fieldset>

      <fieldset>
        <legend>Maximum price: ${filters.maxPrice}</legend>
        <input
          aria-label="Maximum product price"
          type="range"
          min="0"
          max="120"
          step="5"
          value={filters.maxPrice}
          onChange={(event) =>
            setFilters((current) => ({ ...current, maxPrice: Number(event.target.value) }))
          }
        />
        <div className="range-labels"><span>$0</span><span>$120</span></div>
      </fieldset>

      <fieldset>
        <legend>Brand</legend>
        {brands.map((brand) => (
          <label className="check-row" key={brand}>
            <input
              type="checkbox"
              checked={filters.brands.includes(brand)}
              onChange={() => updateArrayFilter('brands', brand)}
            />
            <span>{brand}</span>
          </label>
        ))}
      </fieldset>

      <fieldset>
        <legend>Colour</legend>
        <div className="color-options">
          {colors.map((color) => (
            <label className="color-option" key={color} title={color}>
              <input
                type="checkbox"
                checked={filters.colors.includes(color)}
                onChange={() => updateArrayFilter('colors', color)}
              />
              <span className={`swatch swatch--${color.toLowerCase()}`} aria-hidden="true" />
              <small>{color}</small>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend>Size</legend>
        {sizes.map((size) => (
          <label className="check-row" key={size}>
            <input
              type="checkbox"
              checked={filters.sizes.includes(size)}
              onChange={() => updateArrayFilter('sizes', size)}
            />
            <span>{size}</span>
          </label>
        ))}
      </fieldset>

      <fieldset>
        <legend>Minimum rating: {filters.minRating.toFixed(1)} stars</legend>
        <input
          aria-label="Minimum product rating"
          type="range"
          min="4.5"
          max="5"
          step="0.1"
          value={filters.minRating}
          onChange={(event) =>
            setFilters((current) => ({ ...current, minRating: Number(event.target.value) }))
          }
        />
        <div className="range-labels"><span>4.5</span><span>5.0</span></div>
      </fieldset>

      <button className="button button--outline button--full" type="button" onClick={clearFilters}>
        Clear Filters
      </button>
    </aside>
  );
}
