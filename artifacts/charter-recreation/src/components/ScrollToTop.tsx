import { useEffect } from 'react';
import { useLocation } from 'wouter';

function scrollToHash(hash: string, behavior: ScrollBehavior = 'smooth') {
  if (!hash || hash === '#') return false;
  const id = decodeURIComponent(hash.replace(/^#/, ''));
  const el = document.getElementById(id);
  if (!el) return false;
  el.scrollIntoView({ behavior, block: 'start' });
  return true;
}

/** Retry briefly while route/page content mounts (AnimatePresence). */
function scrollToHashWhenReady(hash: string) {
  let attempts = 0;
  const run = () => {
    if (scrollToHash(hash) || attempts++ > 30) return;
    window.setTimeout(run, 40);
  };
  run();
}

export function scrollToContact(behavior: ScrollBehavior = 'smooth') {
  const el = document.getElementById('get-started');
  if (!el) return false;
  el.scrollIntoView({ behavior, block: 'start' });
  try {
    const url = `${window.location.pathname}${window.location.search}#get-started`;
    window.history.replaceState(window.history.state, '', url);
  } catch {
    /* ignore */
  }
  return true;
}

export function ScrollToTop() {
  const [location] = useLocation();

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const hash = window.location.hash;
    if (hash) {
      // Wait for the exiting route to unmount so hash targets are unique.
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      const timer = window.setTimeout(() => scrollToHashWhenReady(hash), 420);
      return () => window.clearTimeout(timer);
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    return undefined;
  }, [location]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const onHashChange = () => {
      if (window.location.hash) scrollToHashWhenReady(window.location.hash);
    };

    // pushState with a hash does not always fire hashchange — catch it here.
    const onPush = () => {
      if (window.location.hash) scrollToHashWhenReady(window.location.hash);
    };

    window.addEventListener('hashchange', onHashChange);
    window.addEventListener('pushState', onPush);
    window.addEventListener('replaceState', onPush);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      window.removeEventListener('pushState', onPush);
      window.removeEventListener('replaceState', onPush);
    };
  }, []);

  return null;
}
