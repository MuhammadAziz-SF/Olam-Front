import { LanguageProvider } from './context/LanguageContext';
import { RouteSeo } from './components/seo';
import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { MainLayout } from './components/layout';
import { HomePage, AboutPage, ContactsPage, ServicePage } from './pages';
import { DoctorsPage } from './pages/doctors';
import { DoctorDetailPage } from './pages/doctors/detail';
import { ServiceDetailPage } from './pages/service/detail';
import { NotFoundPage } from './pages/not-found';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function App() {
  return (
    <BrowserRouter><LanguageProvider>
      <RouteSeo />
      <ScrollToTop />
      <MainLayout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contacts" element={<ContactsPage />} />
          <Route path="/services" element={<ServicePage />} />
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
          <Route path="/doctors" element={<DoctorsPage />} />
          <Route path="/doctors/:slug" element={<DoctorDetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </MainLayout>
    </LanguageProvider></BrowserRouter>
  );
}

export default App;
