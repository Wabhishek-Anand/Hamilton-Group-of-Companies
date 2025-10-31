import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { AboutPage } from './pages/AboutPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { TeamPage } from './pages/TeamPage';
import { ContactPage } from './pages/ContactPage';
import { CareersPage } from './pages/CareersPage';
import { InteriorDesignPage } from './pages/service-pages/InteriorDesignPage';
import { RealEstatePage } from './pages/service-pages/RealEstatePage';
import { ArchitecturePage } from './pages/service-pages/ArchitecturePage';
import { HospitalityPage } from './pages/service-pages/HospitalityPage';
import { HelmetProvider } from "react-helmet-async";

export default function App() {
  return (
    <HelmetProvider>
    <Router>
      <div className="min-h-screen">
        <Header />
        <main className="pt-20">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/interior-design" element={<InteriorDesignPage />} />
            <Route path="/services/real-estate" element={<RealEstatePage />} />
            <Route path="/services/architecture" element={<ArchitecturePage />} />
            <Route path="/services/hospitality" element={<HospitalityPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/portfolio" element={<PortfolioPage />} />
            <Route path="/team" element={<TeamPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/careers" element={<CareersPage />} />
            {/* Catch-all route - redirects any unmatched paths to home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </Router>
    </HelmetProvider>
  );
}