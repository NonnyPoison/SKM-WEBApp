import { Suspense, lazy, useEffect, useState } from 'react';
import { SchoolStoreProvider } from './context/SchoolStoreContext';
import { RouterProvider, useRouter } from './context/RouterContext';
import { LangProvider, useLang } from './context/LangContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { GlobalOverlays } from './components/GlobalOverlays';
import { FestivalAmbientLayer, FestivalTopBanner } from './components/FestivalLayer';
import { HomePage } from './pages/HomePage';

const loadFnPages = () => import('./pages/FunctionPages');
const lazyPage = (load, name) => lazy(() => load().then((m) => ({ default: m[name] })));

const AboutPage = lazyPage(loadFnPages, 'AboutPage');
const StaffPage = lazyPage(loadFnPages, 'StaffPage');
const AchievementsPage = lazyPage(loadFnPages, 'AchievementsPage');
const NewsPage = lazyPage(loadFnPages, 'NewsPage');
const CalendarPage = lazyPage(loadFnPages, 'CalendarPage');
const SkmNewsPage = lazyPage(loadFnPages, 'SkmNewsPage');
const LearningMediaPage = lazyPage(loadFnPages, 'LearningMediaPage');
const DataCenterPage = lazyPage(loadFnPages, 'DataCenterPage');
const SarPage = lazyPage(loadFnPages, 'SarPage');
const OnetPage = lazyPage(loadFnPages, 'OnetPage');
const OpenDataPage = lazyPage(loadFnPages, 'OpenDataPage');
const CampusPage = lazyPage(loadFnPages, 'CampusPage');
const ObecEServicePage = lazyPage(loadFnPages, 'ObecEServicePage');
const ServicesPage = lazyPage(loadFnPages, 'ServicesPage');
const StudentsPage = lazyPage(() => import('./pages/StudentsPage'), 'StudentsPage');
const AdminPage = lazyPage(() => import('./pages/AdminPage'), 'AdminPage');

function AppShell() {
  const { path } = useRouter();
  const { t } = useLang();
  const [persona, setPersona] = useState(() => {
    try {
      return localStorage.getItem('skm_persona') || 'parent';
    } catch {
      return 'parent';
    }
  });
  const [darkMode, setDarkMode] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const [fontSize, setFontSize] = useState('md');

  const [chatOpen, setChatOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [portalOpen, setPortalOpen] = useState(false);
  const [portalUser, setPortalUser] = useState(null);
  const [certOpen, setCertOpen] = useState(false);
  const [eserviceTab, setEserviceTab] = useState('admissions');

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', darkMode);
    root.classList.toggle('high-contrast', highContrast);
    root.classList.toggle('font-sm', fontSize === 'sm');
    root.classList.toggle('font-lg', fontSize === 'lg');
  }, [darkMode, highContrast, fontSize]);

  useEffect(() => {
    try {
      localStorage.setItem('skm_persona', persona);
    } catch {
      // ignore
    }
  }, [persona]);

  function renderPage() {
    switch (path) {
      case '/about':
        return <AboutPage />;
      case '/staff':
        return <StaffPage />;
      case '/achievements':
        return <AchievementsPage />;
      case '/news':
        return <NewsPage />;
      case '/calendar':
        return <CalendarPage />;
      case '/skm-news':
        return <SkmNewsPage />;
      case '/learning-media':
        return <LearningMediaPage />;
      case '/data-center':
        return <DataCenterPage />;
      case '/students':
        return <StudentsPage />;
      case '/sar':
        return <SarPage />;
      case '/onet':
        return <OnetPage />;
      case '/open-data':
        return <OpenDataPage />;
      case '/campus':
        return <CampusPage />;
      case '/obec-eservice':
        return <ObecEServicePage />;
      case '/services':
        return <ServicesPage activeTab={eserviceTab} setActiveTab={setEserviceTab} />;
      case '/admin':
        return <AdminPage />;
      case '/':
      default:
        return (
          <HomePage
            persona={persona}
            setPersona={setPersona}
            onOpenCertModal={() => setCertOpen(true)}
            onOpenChat={() => setChatOpen(true)}
          />
        );
    }
  }

  return (
    <>
      <a href="#main-content" className="skip-link">
        {t('ข้ามไปยังเนื้อหาหลัก', 'Skip to main content')}
      </a>

      <FestivalTopBanner />

      <Header
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        highContrast={highContrast}
        setHighContrast={setHighContrast}
        fontSize={fontSize}
        setFontSize={setFontSize}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main id="main-content">
        <Suspense fallback={<div className="container" style={{ padding: '48px 20px', color: 'var(--ink-muted)' }}>{t('กำลังโหลด...', 'Loading...')}</div>}>
          {renderPage()}
        </Suspense>
      </main>

      <Footer />

      <FestivalAmbientLayer />

      <GlobalOverlays
        persona={persona}
        chatOpen={chatOpen}
        setChatOpen={setChatOpen}
        searchOpen={searchOpen}
        setSearchOpen={setSearchOpen}
        portalOpen={portalOpen}
        setPortalOpen={setPortalOpen}
        portalUser={portalUser}
        setPortalUser={setPortalUser}
        certOpen={certOpen}
        setCertOpen={setCertOpen}
      />
    </>
  );
}

export function App() {
  return (
    <LangProvider>
      <SchoolStoreProvider>
        <RouterProvider>
          <AppShell />
        </RouterProvider>
      </SchoolStoreProvider>
    </LangProvider>
  );
}

export default App;
