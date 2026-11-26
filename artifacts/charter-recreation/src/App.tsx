import { AnimatePresence } from 'framer-motion';
import { Route, Router, Switch, useLocation } from 'wouter';
import DataFactoryPage from './components/DataFactoryPage';
import { ScrollToTop } from './components/ScrollToTop';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import DevelopersPage from './pages/DevelopersPage';
import IndustriesPage from './pages/IndustriesPage';
import NotFound from './pages/not-found';
import ProductDetailPage from './pages/ProductDetailPage';
import ProductsPage from './pages/ProductsPage';
import ServicesPage from './pages/ServicesPage';

const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '') || '';

function AnimatedRoutes() {
  const [location] = useLocation();
  const path = location.split('?')[0].split('#')[0] || '/';

  return (
    <AnimatePresence mode="wait">
      <Switch location={path} key={path}>
        <Route path="/" component={DataFactoryPage} />
        <Route path="/services" component={ServicesPage} />
        <Route path="/developers" component={DevelopersPage} />
        <Route path="/products/:slug" component={ProductDetailPage} />
        <Route path="/products" component={ProductsPage} />
        <Route path="/industries" component={IndustriesPage} />
        <Route path="/about" component={AboutPage} />
        <Route path="/contact" component={ContactPage} />
        <Route component={NotFound} />
      </Switch>
    </AnimatePresence>
  );
}

function App() {
  return (
    <Router base={base}>
      <ScrollToTop />
      <AnimatedRoutes />
    </Router>
  );
}

export default App;
