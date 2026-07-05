import AnnouncementBar from './components/AnnouncementBar';
import Footer from './components/Footer';
import Header from './components/Header';
import Toast from './components/Toast';
import { useHashRoute } from './hooks/useHashRoute';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import HelpPage from './pages/HelpPage';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import SurveyPage from './pages/SurveyPage';

export default function App() {
  const { route, navigate } = useHashRoute();
  const baseRoute = route.split('?')[0];

  const renderPage = () => {
    switch (baseRoute) {
      case '/shop':
        return <ShopPage route={route} navigate={navigate} />;
      case '/cart':
        return <CartPage navigate={navigate} />;
      case '/checkout':
        return <CheckoutPage navigate={navigate} />;
      case '/survey':
        return <SurveyPage navigate={navigate} />;
      case '/help':
        return <HelpPage navigate={navigate} />;
      case '/':
      default:
        return <HomePage navigate={navigate} />;
    }
  };

  return (
    <div className="app-shell">
      <button
        className="skip-link"
        type="button"
        onClick={() => {
          const main = document.getElementById('main-content');
          main?.focus();
          main?.scrollIntoView({ behavior: 'smooth' });
        }}
      >
        Skip to main content
      </button>
      <AnnouncementBar />
      <Header route={baseRoute} navigate={navigate} />
      <div id="main-content" tabIndex="-1">{renderPage()}</div>
      <Footer navigate={navigate} />
      <Toast />
    </div>
  );
}
