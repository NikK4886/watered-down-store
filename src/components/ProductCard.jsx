import ImagePlaceholder from './ImagePlaceholder';
import { useStore } from '../context/StoreContext';

export default function ProductCard({ product }) {
  const { addToCart } = useStore();

  return (
    <article className="product-card">
      <div className="product-card__image-wrap">
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <ImagePlaceholder
          src={product.image}
          alt={product.imageAlt}
          label={product.name}
          tall
          fit="contain"
        />
      </div>
      <div className="product-card__body">
        <p className="product-meta">
          {product.category} · {product.color}
        </p>
        <h3>{product.name}</h3>
        <p className="product-brand">{product.brand}</p>
        <p className="product-description">{product.description}</p>
        <div className="product-details-row">
          <span>{product.size}</span>
          <span aria-label={`${product.rating} out of 5 stars`}>★ {product.rating.toFixed(1)}</span>
        </div>
        <div className="product-card__footer">
          <strong>${product.price.toFixed(2)}</strong>
          <button type="button" className="button button--dark" onClick={() => addToCart(product)}>
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}
