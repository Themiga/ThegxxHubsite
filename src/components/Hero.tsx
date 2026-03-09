import { Code2, Terminal } from 'lucide-react';

export default function Hero() {
  return (
    <div className="relative overflow-hidden bg-[#0d0d0d] py-16 sm:py-24">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a0000]/50 to-[#0d0d0d] z-0" />
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white mb-6">
          The Ultimate <span className="text-[#FF0000]">Thegxx HUB</span>
        </h1>
        
        <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-400 mb-10">
          Find the best, undetected, and most powerful scripts and executors for your favorite Roblox games.
        </p>
      </div>
    </div>
  );
}
