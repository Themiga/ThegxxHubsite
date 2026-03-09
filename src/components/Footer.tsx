import { MessageCircle } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0a0a0a] border-t border-[#8B0000]/20 py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center gap-6">
        <div className="flex items-center gap-3">
          <img 
            src="https://i.ibb.co/FknJDjrF/logo.png" 
            alt="Logo" 
            className="h-8 w-8 object-contain opacity-50 grayscale"
            onError={(e) => {
              e.currentTarget.src = 'https://picsum.photos/seed/roblox/32/32';
            }}
          />
          <span className="text-xl font-bold text-gray-500 tracking-tight">
            Roblox <span className="text-gray-600">Hub</span>
          </span>
        </div>

        <a 
          href="https://discord.gg/G4Xx38bgjQ" 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-[#1a0000] hover:bg-[#8B0000] border border-[#8B0000]/30 hover:border-[#FF0000]/50 text-gray-300 hover:text-white px-6 py-3 rounded-xl transition-all duration-300 shadow-lg"
        >
          <MessageCircle className="w-5 h-5" />
          <span className="font-medium">Join our Discord</span>
        </a>

        <div className="text-center text-gray-600 text-sm mt-4">
          <p>© {currentYear} Roblox Script Hub. All rights reserved.</p>
          <p className="mt-1 text-xs">This site is not affiliated with Roblox Corporation.</p>
        </div>
      </div>
    </footer>
  );
}
