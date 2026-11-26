import { Route, Router, Switch } from 'wouter';
import DataFactoryPage from './components/DataFactoryPage';
import { ScrollToTop } from './components/ScrollToTop';
import AboutPage from './pages/AboutPage';
import IndustriesPage from './pages/IndustriesPage';
import NotFound from './pages/not-found';
import ProductDetailPage from './pages/ProductDetailPage';
import ProductsPage from './pages/ProductsPage';
import ServicesPage from './pages/ServicesPage';

const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '') || '';

function App() {
  return (
    <Router base={base}>
      <ScrollToTop />
      <Switch>
        <Route path="/" component={DataFactoryPage} />
        <Route path="/services" component={ServicesPage} />
        <Route path="/products/:slug" component={ProductDetailPage} />
        <Route path="/products" component={ProductsPage} />
        <Route path="/industries" component={IndustriesPage} />
        <Route path="/about" component={AboutPage} />
        <Route component={NotFound} />
      </Switch>
    </Router>
  );
}

export default App;
