export default function HelpPage({ navigate }) {
  return (
    <main className="content-shell section help-page">
      <div className="page-hero page-hero--compact">
        <p className="eyebrow">HELP + DOCUMENTATION</p>
        <h1>How to use Watered Down</h1>
        <p>Short instructions keep the prototype self-guided and easy to test.</p>
      </div>

      <div className="help-grid">
        <article>
          <span>01</span>
          <h2>Explore</h2>
          <p>Open Shop, enter a search term, or select a visual category card.</p>
        </article>
        <article>
          <span>02</span>
          <h2>Filter</h2>
          <p>Combine category, price, brand, colour, size, and rating. Use Clear Filters to start again.</p>
        </article>
        <article>
          <span>03</span>
          <h2>Buy</h2>
          <p>Add a product, review the cart, and follow the visible checkout progress indicator.</p>
        </article>
        <article>
          <span>04</span>
          <h2>Recover</h2>
          <p>Read highlighted field messages, correct the named problem, and submit again.</p>
        </article>
      </div>

      <section className="faq-section">
        <h2>Common questions</h2>
        <details>
          <summary>Does this website process real payments?</summary>
          <p>No. It is a high-fidelity student prototype. Use test payment information only.</p>
        </details>
        <details>
          <summary>How do I remove filters?</summary>
          <p>Uncheck individual options or press the Clear Filters button at the bottom of the filter panel.</p>
        </details>
        <details>
          <summary>How do I change an order before submitting?</summary>
          <p>Return to the cart to change quantities, or use the Edit links on the review step.</p>
        </details>
      </section>

      <button className="button button--dark" type="button" onClick={() => navigate('/shop')}>Start Shopping</button>
    </main>
  );
}
