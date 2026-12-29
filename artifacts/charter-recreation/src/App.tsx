import { AnimatePresence } from 'framer-motion';
import { Redirect, Route, Router, Switch, useLocation } from 'wouter';
import DataFactoryPage from './components/DataFactoryPage';
import { ScrollToTop } from './components/ScrollToTop';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import DevelopersPage from './pages/DevelopersPage';
import IndustriesPage from './pages/IndustriesPage';
import NotFound from './pages/not-found';
import QuickJobsPage from './pages/QuickJobsPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import ProjectsPage from './pages/ProjectsPage';
import ServicesPage from './pages/ServicesPage';
import SystemDetailPage from './pages/SystemDetailPage';

const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '') || '';

function AnimatedRoutes() {
  const [location] = useLocation();
  const path = location.split('?')[0].split('#')[0] || '/';

  return (
    <AnimatePresence mode="wait">
      <Switch location={path} key={path}>
        <Route path="/" component={DataFactoryPage} />
        <Route path="/services" component={ServicesPage} />
        <Route path="/quick-jobs" component={QuickJobsPage} />
        <Route path="/developers" component={DevelopersPage} />
        <Route path="/services/:slug" component={SystemDetailPage} />
        <Route path="/projects/:slug" component={ProjectDetailPage} />
        <Route path="/projects" component={ProjectsPage} />
        {/* Links shared before "Products" became "Projects" */}
        <Route path="/products/:slug">{({ slug }) => <Redirect to={`/services/${slug}`} replace />}</Route>
        <Route path="/products"><Redirect to="/projects" replace /></Route>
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
