import { Lock, Unlock, MessageCircle, Code2, Terminal } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

interface NavbarProps {
  isAdmin: boolean;
  onLoginClick: () => void;
  onLogoutClick: () => void;
}

export default function Navbar({ isAdmin, onLoginClick, onLogoutClick }: NavbarProps) {
  const location = useLocation();

  return (
    <nav className="sticky top-0 z-50 w-full bg-[#1a0000]/80 backdrop-blur-md border-b border-[#8B0000]/30 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-6">
            <Link to="/" className="flex items-center gap-3">
              <img 
                src="https://i.ibb.co/FknJDjrF/logo.png" 
                alt="Logo" 
                className="h-8 w-8 object-contain"
                onError={(e) => {
                  e.currentTarget.src = 'https://picsum.photos/seed/roblox/32/32';
                }}
              />
              <span className="text-xl font-bold text-white tracking-tight hidden sm:block">
                Thegxx <span className="text-[#FF0000]">HUB</span>
              </span>
            </Link>

            <div className="flex items-center gap-4 ml-4 border-l border-[#8B0000]/30 pl-4">
              <Link 
                to="/" 
                className={`flex items-center gap-2 text-sm font-medium transition-colors ${location.pathname === '/' ? 'text-[#FF0000]' : 'text-gray-300 hover:text-white'}`}
              >
                <Code2 className="w-4 h-4" />
                Scripts
              </Link>
              <Link 
                to="/executors" 
                className={`flex items-center gap-2 text-sm font-medium transition-colors ${location.pathname === '/executors' ? 'text-[#FF0000]' : 'text-gray-300 hover:text-white'}`}
              >
                <Terminal className="w-4 h-4" />
                Executors
              </Link>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <a 
              href="https://discord.gg/G4Xx38bgjQ" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              <span className="hidden sm:inline text-sm font-medium">Discord</span>
            </a>
            
            {isAdmin ? (
              <button 
                onClick={onLogoutClick}
                className="flex items-center gap-2 bg-[#8B0000] hover:bg-[#CC0000] text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
              >
                <Unlock className="w-4 h-4" />
                <span className="hidden sm:inline">Logado (Sair)</span>
              </button>
            ) : (
              <button 
                onClick={onLoginClick}
                className="flex items-center gap-2 bg-[#1a0000] border border-[#8B0000] hover:bg-[#8B0000] text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
              >
                <Lock className="w-4 h-4" />
                <span className="hidden sm:inline">Admin Login</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
