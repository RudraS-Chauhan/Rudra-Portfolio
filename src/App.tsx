import React, { useEffect, useState } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  Navigate,
} from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { EditorialContactModal } from './components/LandingModals';
import { Index } from './pages/Index';
import { WorkPage } from './pages/WorkPage';
import { ResumePage } from './pages/ResumePage';

const ScrollManager: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return null;
};

const AppShell: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen bg-bg text-text-primary font-body relative selection:bg-[#4E85BF]/30 selection:text-white">
      <ScrollManager />

      <AnimatePresence mode="wait">
        {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      <Navbar onSayHiClick={() => setIsContactOpen(true)} />

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={
              <Index
                ready={!isLoading}
                onOpenContact={() => setIsContactOpen(true)}
              />
            }
          />
          <Route
            path="/work"
            element={<WorkPage onOpenContact={() => setIsContactOpen(true)} />}
          />
          <Route
            path="/resume"
            element={<ResumePage onOpenContact={() => setIsContactOpen(true)} />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>

      <EditorialContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </div>
  );
};

export function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

export default App;
