import { BrowserRouter, Routes, Route, useLocation, useNavigate, Link, Navigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import { SITE_URL, PAGE_METADATA, getRouteStructuredData } from './seo/routeMeta';
const DrVayuGuide            = lazy(() => import('./components/DrVayuGuide'));
const HomePage               = lazy(() => import('./pages/HomePage'));
const AboutPage              = lazy(() => import('./pages/AboutPage'));
const DoctorPage             = lazy(() => import('./pages/DoctorPage'));
const ClinicsPage            = lazy(() => import('./pages/ClinicsPage'));
const ServicesPage           = lazy(() => import('./pages/ServicesPage'));
const LaparoscopicSurgeryPage = lazy(() => import('./pages/LaparoscopicSurgeryPage'));
const AppointmentPage        = lazy(() => import('./pages/AppointmentPage'));
const TestimonialsPage       = lazy(() => import('./pages/TestimonialsPage'));
const ContactPage            = lazy(() => import('./pages/ContactPage'));
const PrivacyPage            = lazy(() => import('./pages/PrivacyPage'));
const TermsPage              = lazy(() => import('./pages/TermsPage'));
const DisclaimerPage         = lazy(() => import('./pages/DisclaimerPage'));

function TitleUpdater() {
  const { pathname } = useLocation();
  useEffect(() => {
    const normalizedPath = pathname.length > 1 && pathname.endsWith('/')
      ? pathname.slice(0, -1)
      : pathname;
    const isKnownRoute = Object.prototype.hasOwnProperty.call(PAGE_METADATA, normalizedPath);
    const meta = PAGE_METADATA[normalizedPath] ?? {
      title: 'Page Not Found | Gastro Clinic 27',
      description: 'The requested page could not be found on Gastro Clinic 27.',
    };

    // 1. Title
    document.title = meta.title;

    // 2. Meta description & OpenGraph description
    let descMeta = document.querySelector('meta[name="description"]');
    if (!descMeta) {
      descMeta = document.createElement('meta');
      descMeta.setAttribute('name', 'description');
      document.head.appendChild(descMeta);
    }
    descMeta.setAttribute('content', meta.description);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute('content', meta.description);
    }

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', meta.title);
    }

    // 3. Canonical Tag & OpenGraph URL Management
    // For valid indexable routes, maintain exactly one self-referencing absolute canonical URL.
    // For 404 error routes, remove canonical link to prevent conflicting signals with noindex.
    const canonicalLinks = document.querySelectorAll('link[rel="canonical"]');
    const ogUrl = document.querySelector('meta[property="og:url"]');

    if (isKnownRoute) {
      const canonicalPath = normalizedPath === '/' ? '/' : normalizedPath;
      const canonicalHref = `${SITE_URL}${canonicalPath}`;

      let canonicalLink = canonicalLinks[0];
      if (!canonicalLink) {
        canonicalLink = document.createElement('link');
        canonicalLink.setAttribute('rel', 'canonical');
        document.head.appendChild(canonicalLink);
      }
      canonicalLink.setAttribute('href', canonicalHref);

      // Clean up any extraneous duplicate canonical tags
      for (let i = 1; i < canonicalLinks.length; i++) {
        canonicalLinks[i].remove();
      }

      if (ogUrl) {
        ogUrl.setAttribute('content', canonicalHref);
      }
    } else {
      // 404 / unknown route: remove canonical link so search engines do not canonicalize non-existent URLs
      canonicalLinks.forEach((link) => link.remove());
      if (ogUrl) {
        ogUrl.removeAttribute('content');
      }
    }

    // 4. Prevent indexing of soft 404s for unknown routes
    let robotsMeta = document.querySelector('meta[name="robots"]');
    if (!isKnownRoute) {
      if (!robotsMeta) {
        robotsMeta = document.createElement('meta');
        robotsMeta.setAttribute('name', 'robots');
        document.head.appendChild(robotsMeta);
      }
      robotsMeta.setAttribute('content', 'noindex, nofollow');
    } else if (robotsMeta) {
      robotsMeta.setAttribute('content', 'index, follow');
    }

    // 5. Page-level Structured Data (JSON-LD)
    let pageSchemaScript = document.getElementById('route-schema');
    if (isKnownRoute) {
      const schemaData = getRouteStructuredData(normalizedPath, meta);
      if (schemaData) {
        if (!pageSchemaScript) {
          pageSchemaScript = document.createElement('script');
          pageSchemaScript.id = 'route-schema';
          pageSchemaScript.type = 'application/ld+json';
          document.head.appendChild(pageSchemaScript);
        }
        pageSchemaScript.textContent = JSON.stringify(schemaData);
      } else if (pageSchemaScript) {
        pageSchemaScript.remove();
      }
    } else if (pageSchemaScript) {
      pageSchemaScript.remove();
    }
  }, [pathname]);
  return null;
}

function UrlNormalizer() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const { pathname, search, hash } = location;

    // Detect /index.html, uppercase characters, trailing slashes on subpages, or repeated slashes
    const isIndexHtml = pathname.toLowerCase() === '/index.html';
    const hasUpperCase = /[A-Z]/.test(pathname);
    const hasTrailingSlash = pathname.length > 1 && pathname.endsWith('/');
    const hasRepeatedSlashes = /\/{2,}/.test(pathname);

    if (isIndexHtml || hasUpperCase || hasTrailingSlash || hasRepeatedSlashes) {
      let normalizedPath = pathname
        .replace(/\/+/g, '/')
        .toLowerCase()
        .replace(/(.+)\/$/, '$1');

      if (normalizedPath === '/index.html') {
        normalizedPath = '/';
      }

      navigate(`${normalizedPath}${search}${hash}`, { replace: true });
    }
  }, [location, navigate]);

  return null;
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      // Wait for the page transition animation (0.4s) to finish before scrolling
      const timer = setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) {
          const navbarOffset = 80; // info banner (~22px) + sticky header (~90px)
          const top = el.getBoundingClientRect().top + window.scrollY - navbarOffset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }, 450);
      return () => clearTimeout(timer);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname, hash]);
  return null;
}

const pageVariants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.2 } },
};

function AnimatedRoutes() {
  const location = useLocation();
  return (
    
    <AnimatePresence initial={false} mode="wait">
      <motion.div key={location.pathname} variants={pageVariants} initial="initial" animate="animate" exit="exit">
        <Suspense fallback={<div className="min-h-screen" />}>
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/home" element={<Navigate to="/" replace />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/doctor" element={<DoctorPage />} />
          <Route path="/clinics" element={<ClinicsPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/laparoscopic-surgery" element={<LaparoscopicSurgeryPage />} />
          <Route path="/appointment" element={<AppointmentPage />} />
          <Route path="/testimonials" element={<TestimonialsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/disclaimer" element={<DisclaimerPage />} />
          <Route path="*" element={
            <div className="min-h-screen flex items-center justify-center flex-col gap-4">
              <h1 className="font-display text-6xl font-bold text-primary-600">404</h1>
              <p className="text-gray-500">Page not found.</p>
              <Link to="/" className="btn-primary">Go Home</Link>
            </div>
          } />
        </Routes>
        </Suspense>
      </motion.div>
    </AnimatePresence>
     
  );
}

export function AppShell() {
  return (
    <>
      <UrlNormalizer />
      <ScrollToTop />
      <TitleUpdater />
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1"><AnimatedRoutes /></main>
        <Footer />
        <WhatsAppButton />
        <Suspense fallback={null}>
          <DrVayuGuide />
        </Suspense>
      </div>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <AppShell />
    </BrowserRouter>
  );
}
