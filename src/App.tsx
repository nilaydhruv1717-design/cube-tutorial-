/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { Layout } from './components/Layout';
import type { RoutePath } from './data/siteData';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { CoursesPage } from './pages/CoursesPage';
import { DemoClassPage } from './pages/DemoClassPage';
import { FacultyPage } from './pages/FacultyPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { ResultsPage } from './pages/ResultsPage';
import { WhyCubePage } from './pages/WhyCubePage';

const VALID_PATHS: RoutePath[] = [
  '/',
  '/about',
  '/courses',
  '/faculty',
  '/results',
  '/why-cube',
  '/gallery',
  '/contact',
  '/demo-class',
];

function parseHash(): { path: RoutePath; params: URLSearchParams } {
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw) return { path: '/', params: new URLSearchParams() };
  const [pathnamePart, searchPart = ''] = raw.split('?');
  const normalized = (
    pathnamePart.startsWith('/') ? pathnamePart : `/${pathnamePart}`
  ) as RoutePath;
  const path = VALID_PATHS.includes(normalized) ? normalized : '/';
  return { path, params: new URLSearchParams(searchPart) };
}

export default function App() {
  const [route, setRoute] = useState<{
    path: RoutePath;
    params: URLSearchParams;
  }>(() => parseHash());

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((path: RoutePath, query?: string) => {
    const nextHash = query ? `#${path}?${query}` : `#${path}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      setRoute({ path, params: new URLSearchParams(query || '') });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const renderPage = () => {
    switch (route.path) {
      case '/about':
        return <AboutPage onNavigate={navigate} />;
      case '/courses':
        return (
          <CoursesPage
            initialCategory={route.params.get('category')}
            onNavigate={navigate}
          />
        );
      case '/faculty':
        return <FacultyPage onNavigate={navigate} />;
      case '/results':
        return <ResultsPage onNavigate={navigate} />;
      case '/why-cube':
        return <WhyCubePage onNavigate={navigate} />;
      case '/gallery':
        return <GalleryPage onNavigate={navigate} />;
      case '/contact':
        return <ContactPage onNavigate={navigate} />;
      case '/demo-class':
        return (
          <DemoClassPage
            prefillCourse={route.params.get('course')}
            onNavigate={navigate}
          />
        );
      case '/':
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <Layout currentPath={route.path} onNavigate={navigate}>
      {renderPage()}
    </Layout>
  );
}
