import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider, useAppContext } from './context/AppContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Footer from './components/Footer';
import ScriptsPage from './pages/ScriptsPage';
import ExecutorsPage from './pages/ExecutorsPage';
import AdminLoginModal from './components/AdminLoginModal';

function AppContent() {
  const { isAdmin, setIsAdmin } = useAppContext();
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  const handleLogin = (password: string) => {
    // Simple cryptography: Base64 encoding check to avoid plain text password in source code
    if (btoa(password) === 'UjBibDB4JEh1YiNBRE0yMDI2IQ==') {
      setIsAdmin(true);
      setIsLoginOpen(false);
    }
  };

  const handleLogout = () => {
    setIsAdmin(false);
  };

  return (
    <div className="min-h-screen bg-[#0d0d0d] text-white font-sans selection:bg-[#FF0000]/30 flex flex-col">
      <Navbar 
        isAdmin={isAdmin} 
        onLoginClick={() => setIsLoginOpen(true)} 
        onLogoutClick={handleLogout} 
      />
      
      <Hero />

      <div className="flex-grow">
        <Routes>
          <Route path="/" element={<ScriptsPage />} />
          <Route path="/executors" element={<ExecutorsPage />} />
        </Routes>
      </div>

      <Footer />

      <AdminLoginModal 
        isOpen={isLoginOpen} 
        onClose={() => setIsLoginOpen(false)} 
        onLogin={handleLogin} 
      />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </AppProvider>
  );
}
