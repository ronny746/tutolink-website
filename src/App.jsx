import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingActionWidget from './components/FloatingActionWidget';
import LeadFormModal from './components/LeadFormModal';
import Toast from './components/Toast';
import { submitLead } from './utils/leadCapture';

// Multi-Page Views
import HomePage from './pages/HomePage';
import FeaturesPage from './pages/FeaturesPage';
import DemoPage from './pages/DemoPage';
import AboutPage from './pages/AboutPage';
import PricingPage from './pages/PricingPage';
import ContactPage from './pages/ContactPage';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught error:", error, errorInfo);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="p-8 max-w-xl mx-auto my-12 text-center bg-white border border-red-200 rounded-3xl shadow-lg space-y-4">
          <h2 className="text-xl font-black text-red-700">Something went wrong loading this section</h2>
          <p className="text-xs text-slate-600 font-mono bg-red-50 p-3 rounded-xl break-all">
            {this.state.error?.message || "Unknown error"}
          </p>
          <button
            onClick={() => {
              this.setState({ hasError: false });
              window.location.hash = 'home';
              window.location.reload();
            }}
            className="px-5 py-2.5 bg-[#7B9D60] text-white rounded-xl text-xs font-bold hover:bg-[#638249] transition cursor-pointer"
          >
            Reload Website
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  // Read initial page from hash or default to 'home'
  const getInitialPage = () => {
    if (typeof window !== 'undefined') {
      const hash = window.location.hash.replace('#', '').trim();
      const validPages = ['home', 'features', 'demo', 'about', 'pricing', 'contact'];
      if (validPages.includes(hash)) return hash;
    }
    return 'home';
  };

  const [activePage, setActivePage] = useState(getInitialPage);
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Synchronize hash with browser back/forward buttons
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '').trim();
      const validPages = ['home', 'features', 'demo', 'about', 'pricing', 'contact'];
      if (validPages.includes(hash)) {
        setActivePage(hash);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (page) => {
    setActivePage(page);
    window.location.hash = page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenDemoModal = () => {
    setIsDemoModalOpen(true);
  };

  const handleCloseDemoModal = () => {
    setIsDemoModalOpen(false);
  };

  const handleSubmitLead = async (leadData) => {
    try {
      await submitLead(leadData);
    } catch (error) {
      setToastMessage(error.message);
      setTimeout(() => setToastMessage(''), 8000);
      return false;
    }
    setToastMessage(`Thank you ${leadData.ownerName || leadData.instituteName}! Our Senior EdTech Advisor will connect with you at ${leadData.mobile}.`);
    setTimeout(() => {
      setToastMessage('');
    }, 6000);
    return true;
  };

  return (
    <div className="min-h-screen bg-[#fdfff9] text-[#28371B] selection:bg-[#7B9D60] selection:text-white font-sans antialiased overflow-x-hidden flex flex-col justify-between">
      
      {/* Top Header Navigation with Multi-Page Tabs */}
      <Navbar 
        activePage={activePage} 
        onNavigate={navigateTo} 
        onOpenDemoModal={handleOpenDemoModal} 
      />

      {/* Main Multi-Page View Container */}
      <ErrorBoundary>
        <main className="flex-1">
          {(!['features', 'demo', 'about', 'pricing', 'contact'].includes(activePage) || activePage === 'home') && (
            <HomePage 
              onNavigate={navigateTo} 
              onOpenDemoModal={handleOpenDemoModal} 
              onSubmitLead={handleSubmitLead} 
            />
          )}

          {activePage === 'features' && (
            <FeaturesPage 
              onNavigate={navigateTo} 
              onOpenDemoModal={handleOpenDemoModal} 
            />
          )}

          {activePage === 'demo' && (
            <DemoPage 
              onNavigate={navigateTo} 
              onOpenDemoModal={handleOpenDemoModal} 
            />
          )}

          {activePage === 'about' && (
            <AboutPage 
              onNavigate={navigateTo} 
              onOpenDemoModal={handleOpenDemoModal} 
            />
          )}

          {activePage === 'pricing' && (
            <PricingPage 
              onNavigate={navigateTo} 
              onOpenDemoModal={handleOpenDemoModal} 
            />
          )}

          {activePage === 'contact' && (
            <ContactPage 
              onNavigate={navigateTo} 
              onOpenDemoModal={handleOpenDemoModal} 
              onSubmitLead={handleSubmitLead} 
            />
          )}
        </main>
      </ErrorBoundary>

      {/* Enterprise Footer with Cross-Page Links */}
      <Footer 
        onNavigate={navigateTo} 
        onOpenDemoModal={handleOpenDemoModal} 
      />

      {/* Persistent Floating WhatsApp & Demo Action Widget */}
      <FloatingActionWidget onOpenDemoModal={handleOpenDemoModal} />

      {/* Lead Generation Dialog Modal */}
      <LeadFormModal
        isOpen={isDemoModalOpen}
        onClose={handleCloseDemoModal}
        onSubmitLead={handleSubmitLead}
      />

      {/* Toast Notification */}
      <Toast 
        message={toastMessage} 
        onClose={() => setToastMessage('')} 
      />

    </div>
  );
}
