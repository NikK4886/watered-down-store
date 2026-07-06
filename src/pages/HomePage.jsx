import CategoryRail from '../components/CategoryRail';
import ImagePlaceholder from '../components/ImagePlaceholder';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import heroImage from '../assets/images/b10.webp';
import campaignImage from '../assets/images/V.12.webp';

export default function HomePage({ navigate }) {
  const featuredProducts = products.filter((product) => product.featured).slice(0, 4);

  return (
    <main>
      <section className="hero">
        <ImagePlaceholder
          src={heroImage}
          alt="Two bright blue sports bottles used in the Watered Down hero campaign"
          label="Watered Down hero campaign"
          tall
          fit="contain"
          priority
          objectPosition="78% center"
        />
        <div className="hero-overlay content-shell">
          <p className="eyebrow eyebrow--light">THE NEXT REFILL STARTS HERE</p>
          <h1>HYDRATION.<br />WITHOUT THE DRAMA.</h1>
          <p>
            Clean bottles, quick choices, and cold water when the game gets serious.
          </p>
          <div className="button-row">
            <button className="button button--light" type="button" onClick={() => navigate('/shop')}>
              Shop All
            </button>
            <button
              className="button button--blue"
              type="button"
              onClick={() => navigate('/shop?category=Sports%20Hydration')}
            >
              Shop Sports
            </button>
          </div>
        </div>
      </section>

      <CategoryRail navigate={navigate} />

      <section className="section content-shell" aria-labelledby="featured-heading">
        <div className="section-heading-row">
          <div>
            <p className="eyebrow">ATHLETE PICKS</p>
            <h2 id="featured-heading">Built for movement</h2>
          </div>
          <p className="section-note">Simple information, visible prices, and one-click cart feedback.</p>
        </div>
        <div className="product-grid product-grid--featured">
          {featuredProducts.map((product) => <ProductCard product={product} key={product.id} />)}
        </div>
      </section>

      <section className="campaign-grid content-shell section" aria-labelledby="campaign-heading">
        <div className="campaign-copy">
          <p className="eyebrow eyebrow--light">LIMITED-TIME OFFER</p>
          <h2 id="campaign-heading">SHOP TODAY.<br />SAVE 20%.</h2>
          <p>
            The Hydration Device V.12 keeps drinks cold through practice, overtime, and the trip home.
          </p>
          <button
            className="button button--light"
            type="button"
            onClick={() => navigate('/shop?category=Sports%20Hydration')}
          >
            Get the Deal
          </button>
        </div>
        <ImagePlaceholder
          src={campaignImage}
          alt="Large silver insulated bottle featured in the V.12 promotional campaign"
          label="V.12 promotional campaign"
          tall
          fit="contain"
        />
      </section>

      <section className="value-strip" aria-label="Store benefits">
        <div className="content-shell value-grid">
          <div><strong>01</strong><span>Clear product information</span></div>
          <div><strong>02</strong><span>Flexible faceted search</span></div>
          <div><strong>03</strong><span>Guided four-step checkout</span></div>
          <div><strong>04</strong><span>Optional experience survey</span></div>
        </div>
      </section>
    </main>
  );
}
