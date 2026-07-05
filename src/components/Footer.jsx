export default function Footer({ navigate }) {
  return (
    <footer className="site-footer">
      <div className="content-shell footer-grid">
        <div>
          <strong className="footer-brand">WATERED DOWN</strong>
          <p>Simple hydration devices for young athletes and everyday movement.</p>
        </div>
        <div>
          <h2>Shop</h2>
          <button type="button" onClick={() => navigate('/shop')}>All products</button>
          <button type="button" onClick={() => navigate('/shop?category=Sports%20Hydration')}>Sports hydration</button>
          <button type="button" onClick={() => navigate('/cart')}>Cart</button>
        </div>
        <div>
          <h2>Support</h2>
          <button type="button" onClick={() => navigate('/help')}>Help and documentation</button>
          <button type="button" onClick={() => navigate('/survey')}>Experience survey</button>
        </div>
      </div>
      <div className="footer-bottom content-shell">
        <span>© 2026 Watered Down</span>
        <span>SEG 3125 high-fidelity prototype · No real purchases are processed.</span>
      </div>
    </footer>
  );
}
