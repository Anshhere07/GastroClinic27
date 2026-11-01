import { BrowserRouter, Routes, Route, useLocation, useNavigate, Link, Navigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState, lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
const DrVayuGuide      = lazy(() => import('./components/DrVayuGuide'));
const HomePage         = lazy(() => import('./pages/HomePage'));
const AboutPage        = lazy(() => import('./pages/AboutPage'));
const DoctorPage       = lazy(() => import('./pages/DoctorPage'));
const ClinicsPage      = lazy(() => import('./pages/ClinicsPage'));
const ServicesPage     = lazy(() => import('./pages/ServicesPage'));
const AppointmentPage  = lazy(() => import('./pages/AppointmentPage'));
const TestimonialsPage = lazy(() => import('./pages/TestimonialsPage'));
const ContactPage      = lazy(() => import('./pages/ContactPage'));
const PrivacyPage      = lazy(() => import('./pages/PrivacyPage'));
const TermsPage        = lazy(() => import('./pages/TermsPage'));
const DisclaimerPage   = lazy(() => import('./pages/DisclaimerPage'));

function SplashScreen({ onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2000);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[9999] bg-white flex items-center justify-center"
      exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.75 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center gap-4"
      >
        <img src="/images/logo.webp" alt="Gastro Clinic 27" className="w-24 h-24 object-contain" width="96" height="96" decoding="async" />
        <div className="text-center">
          <p className="font-display font-bold text-primary-900 text-2xl tracking-tight">Gastro Clinic 27</p>
          <p className="text-accent-500 text-sm font-medium tracking-widest uppercase mt-1">Expert Digestive Care</p>
        </div>
        <div className="flex gap-1.5 mt-3">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="block w-2 h-2 rounded-full bg-primary-400"
              animate={{ opacity: [0.25, 1, 0.25] }}
              transition={{ duration: 1, repeat: Infinity, delay: i * 0.22 }}
            />
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}



const PAGE_METADATA = {
  '/': {
    title: 'Gastro Clinic 27 – Expert Digestive Care in Shahjahanpur',
    description: 'Specialist gastroenterology, laparoscopic surgery and digestive care across 5 clinics in Shahjahanpur region. 50,000+ patients treated since 2019. Book an appointment online.',
  },
  '/about': {
    title: 'About Us | Gastro Clinic 27',
    description: 'Learn about Gastro Clinic 27, founded in 2019 in Shahjahanpur. Our NMC-registered surgical team holds FMAS, FIAGES, and DNB qualifications for trusted digestive healthcare.',
  },
  '/doctor': {
    title: 'Dr. Akash – Consultant Laparoscopic Surgeon | Gastro Clinic 27',
    description: 'Consult Dr. Akash, MBBS, MS, DNB, FMAS, FIAGES, FALS, specialist gastro and laparoscopic surgeon at Gastro Clinic 27 across 5 clinics in Shahjahanpur region.',
  },
  '/clinics': {
    title: 'Our Clinics & OPD Schedule | Gastro Clinic 27',
    description: 'Find Gastro Clinic 27 OPD timings, contact numbers, and addresses across 5 locations: Shahjahanpur, Nigohi, Shahabad, Tilhar, and Powayan.',
  },
  '/services': {
    title: 'Specialist Digestive & Laparoscopic Services | Gastro Clinic 27',
    description: 'Explore specialist digestive care at Gastro Clinic 27: laparoscopic surgery, gallbladder stone removal, piles and fissure treatment, and IBS management.',
  },
  '/appointment': {
    title: 'Book an Appointment | Gastro Clinic 27',
    description: 'Book a gastroenterology consultation online at any of our 5 clinic locations in Shahjahanpur district. Choose your preferred clinic, date, and consultation slot.',
  },
  '/testimonials': {
    title: 'Patient Reviews & Testimonials | Gastro Clinic 27',
    description: 'Read verified patient reviews and recovery stories from patients treated for gallbladder surgery, piles, hernia, and digestive ailments at Gastro Clinic 27.',
  },
  '/contact': {
    title: 'Contact Us & Clinic Helplines | Gastro Clinic 27',
    description: 'Get in touch with Gastro Clinic 27 in Shahjahanpur. View contact numbers, email, OPD schedules, emergency guidance, and frequently asked questions.',
  },
  '/privacy': {
    title: 'Privacy Policy | Gastro Clinic 27',
    description: 'Read the Gastro Clinic 27 privacy policy regarding patient information, medical data security, and communication guidelines.',
  },
  '/terms': {
    title: 'Terms of Service | Gastro Clinic 27',
    description: 'Read the terms of service, consultation guidelines, and appointment policies for Gastro Clinic 27.',
  },
  '/disclaimer': {
    title: 'Medical Disclaimer | Gastro Clinic 27',
    description: 'Important medical disclaimer for Gastro Clinic 27. Online information and AI guidance are for informational purposes and not a substitute for direct medical evaluation.',
  },
};

const PAGE_SCHEMA_CONFIG = {
  '/': {
    type: 'WebPage',
    name: 'Home',
  },
  '/about': {
    type: 'AboutPage',
    name: 'About Us',
  },
  '/doctor': {
    type: 'MedicalWebPage',
    name: 'Doctor Profile',
  },
  '/clinics': {
    type: 'MedicalWebPage',
    name: 'Our Clinics',
  },
  '/services': {
    type: 'MedicalWebPage',
    name: 'Specialist Services',
    services: [
      {
        id: 'laparoscopic-surgery',
        name: 'Laparoscopic Surgery',
        description: 'Minimally invasive laparoscopic procedures for faster recovery, less pain, smaller scars, and shorter hospital stay.',
      },
      {
        id: 'gallbladder-stone',
        name: 'Gallbladder Stone Treatment',
        description: 'Expert diagnosis and safe laparoscopic removal of gallbladder stones with minimal downtime and quick recovery.',
      },
      {
        id: 'piles-and-fissure',
        name: 'Piles & Fissure Treatment',
        description: 'Modern, effective treatment for piles, anal fissure, and fistula including minimally invasive and surgical options.',
      },
      {
        id: 'ibs-and-colitis',
        name: 'IBS & Colitis Management',
        description: "Comprehensive management of Irritable Bowel Syndrome, Crohn's disease, and ulcerative colitis with diet guidance.",
      },
      {
        id: 'liver-and-pancreas',
        name: 'Liver & Pancreas Disorders',
        description: 'Expert evaluation and management of fatty liver, jaundice, hepatitis, pancreatitis, and other digestive organ disorders.',
      },
      {
        id: 'hernia-surgery',
        name: 'Hernia Surgery',
        description: 'Laparoscopic and open hernia repair with mesh for inguinal, umbilical, and incisional hernias with low recurrence.',
      },
    ],
  },
  '/appointment': {
    type: 'MedicalWebPage',
    name: 'Book an Appointment',
  },
  '/testimonials': {
    type: 'WebPage',
    name: 'Patient Reviews & Testimonials',
  },
  '/contact': {
    type: 'ContactPage',
    name: 'Contact Us',
  },
  '/privacy': {
    type: 'WebPage',
    name: 'Privacy Policy',
  },
  '/terms': {
    type: 'WebPage',
    name: 'Terms of Service',
  },
  '/disclaimer': {
    type: 'MedicalWebPage',
    name: 'Medical Disclaimer',
  },
};

function getRouteStructuredData(path, meta) {
  const config = PAGE_SCHEMA_CONFIG[path];
  if (!config) return null;

  const canonicalUrl = path === '/' ? 'https://gastroclinic27.com/' : `https://gastroclinic27.com${path}`;
  const graph = [];

  // 1. WebPage entity
  const webPageEntity = {
    '@type': config.type,
    '@id': `${canonicalUrl}#webpage`,
    url: canonicalUrl,
    name: meta.title,
    description: meta.description,
    isPartOf: {
      '@id': 'https://gastroclinic27.com/#website',
    },
    about: {
      '@id': 'https://gastroclinic27.com/#organization',
    },
    inLanguage: 'en-IN',
  };

  if (path !== '/') {
    webPageEntity.breadcrumb = {
      '@id': `${canonicalUrl}#breadcrumb`,
    };
  }

  graph.push(webPageEntity);

  // 2. BreadcrumbList entity for subpages
  if (path !== '/') {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://gastroclinic27.com/',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: config.name,
          item: canonicalUrl,
        },
      ],
    });
  }

  // 3. MedicalProcedure items for /services
  if (config.services && config.services.length > 0) {
    config.services.forEach((s) => {
      graph.push({
        '@type': 'MedicalProcedure',
        '@id': `https://gastroclinic27.com/services#${s.id}`,
        name: s.name,
        description: s.description,
        url: 'https://gastroclinic27.com/services',
        provider: {
          '@id': 'https://gastroclinic27.com/#organization',
        },
      });
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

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
      const canonicalHref = `https://gastroclinic27.com${canonicalPath}`;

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
    
    <AnimatePresence mode="wait">
      <motion.div key={location.pathname} variants={pageVariants} initial="initial" animate="animate" exit="exit">
        <Suspense fallback={<div className="min-h-screen" />}>
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/home" element={<Navigate to="/" replace />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/doctor" element={<DoctorPage />} />
          <Route path="/clinics" element={<ClinicsPage />} />
          <Route path="/services" element={<ServicesPage />} />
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

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  return (
      <>
      <AnimatePresence>
        {showSplash && <SplashScreen key="splash" onDone={() => setShowSplash(false)} />}
      </AnimatePresence>
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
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
    </BrowserRouter>
    </>
  );
}
