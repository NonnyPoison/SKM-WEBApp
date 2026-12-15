import { useEffect, useState } from 'react';
import { SchoolStoreProvider } from './context/SchoolStoreContext';
import { RouterProvider, useRouter } from './context/RouterContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { GlobalOverlays } from './components/GlobalOverlays';
import { HomePage } from './pages/HomePage';
import {
  AboutPage,
  AchievementsPage,
  CalendarPage,
  CampusPage,
  DataCenterPage,
  LearningMediaPage,
  NewsPage,
  ObecEServicePage,
  OnetPage,
  OpenDataPage,
  SarPage,
  ServicesPage,
  SkmNewsPage,
  StaffPage,
} from './pages/FunctionPages';
import { AdminPage } from './pages/AdminPage';
import { StudentsPage } from './pages/StudentsPage';

function AppShell() {
  const { path, navigate } = useRouter();
  const [lang, setLang] = useState('th');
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
  const [preselectedFacility, setPreselectedFacility] = useState('');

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

  function handleBookFacility(facilityName) {
    setPreselectedFacility(facilityName);
    setEserviceTab('booking');
    navigate('/services');
  }

  function handleJumpToTracker() {
    setEserviceTab('track');
    navigate('/services');
  }

  function handleJumpToServiceTab(tabName) {
    setEserviceTab(tabName);
    navigate('/services');
  }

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
        return <CampusPage onBookFacility={handleBookFacility} />;
      case '/obec-eservice':
        return <ObecEServicePage />;
      case '/services':
        return (
          <ServicesPage
            activeTab={eserviceTab}
            setActiveTab={setEserviceTab}
            preselectedFacility={preselectedFacility}
          />
        );
      case '/admin':
        return <AdminPage />;
      case '/':
      default:
        return (
          <HomePage
            lang={lang}
            persona={persona}
            setPersona={setPersona}
            onOpenCertModal={() => setCertOpen(true)}
            onJumpToTracker={handleJumpToTracker}
            onJumpToServiceTab={handleJumpToServiceTab}
            onOpenChat={() => setChatOpen(true)}
          />
        );
    }
  }

  return (
    <>
      <a href="#main-content" className="skip-link">
        ข้ามไปยังเนื้อหาหลัก
      </a>

      <Header
        lang={lang}
        setLang={setLang}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        highContrast={highContrast}
        setHighContrast={setHighContrast}
        fontSize={fontSize}
        setFontSize={setFontSize}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenPortal={() => setPortalOpen(true)}
        portalUser={portalUser}
      />

      <main id="main-content">{renderPage()}</main>

      <Footer />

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
    <SchoolStoreProvider>
      <RouterProvider>
        <AppShell />
      </RouterProvider>
    </SchoolStoreProvider>
  );
}

export default App;
