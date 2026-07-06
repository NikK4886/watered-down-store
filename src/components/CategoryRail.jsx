import ImagePlaceholder from './ImagePlaceholder';
import { categories } from '../data/products';

export default function CategoryRail({ navigate }) {
  return (
    <section className="section content-shell" aria-labelledby="category-heading">
      <div className="section-heading-row">
        <div>
          <p className="eyebrow">SHOP BY USE</p>
          <h2 id="category-heading">Find your type of hydration</h2>
        </div>
        <button className="text-link" type="button" onClick={() => navigate('/shop')}>
          View every product →
        </button>
      </div>

      <div className="category-rail">
        {categories.map((category) => (
          <button
            type="button"
            className="category-card"
            key={category.name}
            onClick={() => navigate(`/shop?category=${encodeURIComponent(category.name)}`)}
          >
            <ImagePlaceholder
              src={category.image}
              alt={category.imageAlt}
              label={category.name}
              fit="cover"
            />
            <span>
              <strong>{category.name}</strong>
              <small>{category.caption}</small>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
