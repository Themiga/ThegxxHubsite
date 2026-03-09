import React, { useState, useMemo } from 'react';
import { Script, ScriptStatus } from '../types';
import ScriptCard from '../components/ScriptCard';
import ScriptFormModal from '../components/ScriptFormModal';
import { Search, Plus, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAppContext } from '../context/AppContext';

export default function ScriptsPage() {
  const { scripts, setScripts, isAdmin } = useAppContext();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<ScriptStatus | 'all'>('all');
  
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingScript, setEditingScript] = useState<Script | null>(null);

  const filteredScripts = useMemo(() => {
    return scripts.filter(script => {
      const matchesSearch = 
        script.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        script.gameName.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesStatus = statusFilter === 'all' || script.status === statusFilter;
      
      return matchesSearch && matchesStatus;
    });
  }, [scripts, searchQuery, statusFilter]);

  const handleSaveScript = (scriptData: Partial<Script>) => {
    if (editingScript) {
      setScripts(prev => prev.map(s => s.id === editingScript.id ? { ...s, ...scriptData } as Script : s));
    } else {
      const newScript: Script = {
        ...scriptData,
        id: Date.now(),
        likes: 0,
        dislikes: 0,
        createdAt: new Date().toISOString()
      } as Script;
      setScripts(prev => [newScript, ...prev]);
    }
    setIsFormOpen(false);
    setEditingScript(null);
  };

  const handleDeleteScript = (id: number) => {
    setScripts(prev => prev.filter(s => s.id !== id));
  };

  const handleVote = (id: number, type: 'like' | 'dislike', isUndo?: boolean, previousVote?: 'like' | 'dislike' | null) => {
    setScripts(prev => prev.map(s => {
      if (s.id === id) {
        let newLikes = s.likes;
        let newDislikes = s.dislikes;

        if (isUndo) {
          if (type === 'like') newLikes = Math.max(0, newLikes - 1);
          if (type === 'dislike') newDislikes = Math.max(0, newDislikes - 1);
        } else {
          if (type === 'like') {
            newLikes += 1;
            if (previousVote === 'dislike') newDislikes = Math.max(0, newDislikes - 1);
          }
          if (type === 'dislike') {
            newDislikes += 1;
            if (previousVote === 'like') newLikes = Math.max(0, newLikes - 1);
          }
        }

        return {
          ...s,
          likes: newLikes,
          dislikes: newDislikes
        };
      }
      return s;
    }));
  };

  const openEditModal = (script: Script) => {
    setEditingScript(script);
    setIsFormOpen(true);
  };

  const openCreateModal = () => {
    setEditingScript(null);
    setIsFormOpen(true);
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-10">
        <div className="relative w-full md:w-96">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-500" />
          </div>
          <input
            type="text"
            placeholder="Search scripts or games..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="block w-full pl-11 pr-4 py-3 bg-[#141414] border border-[#8B0000]/30 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#FF0000] focus:ring-1 focus:ring-[#FF0000] transition-all shadow-lg"
          />
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
          <div className="flex items-center gap-2 bg-[#141414] p-1.5 rounded-xl border border-[#8B0000]/30 shadow-lg whitespace-nowrap">
            <Filter className="w-4 h-4 text-gray-400 ml-2 hidden sm:block" />
            <button
              onClick={() => setStatusFilter('all')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                statusFilter === 'all' ? 'bg-[#8B0000] text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setStatusFilter('undetected')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                statusFilter === 'undetected' ? 'bg-green-900/40 text-green-400 border border-green-800/50' : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              🟢 Undetected
            </button>
            <button
              onClick={() => setStatusFilter('detected')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                statusFilter === 'detected' ? 'bg-red-900/40 text-red-400 border border-red-800/50' : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              🔴 Detected
            </button>
            <button
              onClick={() => setStatusFilter('maintenance')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                statusFilter === 'maintenance' ? 'bg-yellow-900/40 text-yellow-400 border border-yellow-800/50' : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              🟡 Maintenance
            </button>
          </div>
        </div>
      </div>

      {filteredScripts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredScripts.map(script => (
              <ScriptCard
                key={script.id}
                script={script}
                isAdmin={isAdmin}
                onEdit={openEditModal}
                onDelete={handleDeleteScript}
                onVote={handleVote}
              />
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <div className="text-center py-20 bg-[#141414] border border-[#8B0000]/20 rounded-2xl">
          <p className="text-xl text-gray-400 font-medium">No scripts found matching your criteria.</p>
          <button 
            onClick={() => {
              setSearchQuery('');
              setStatusFilter('all');
            }}
            className="mt-4 text-[#FF0000] hover:text-white underline transition-colors"
          >
            Clear filters
          </button>
        </div>
      )}

      <AnimatePresence>
        {isAdmin && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={openCreateModal}
            className="fixed bottom-8 right-8 bg-[#FF0000] hover:bg-[#CC0000] text-white p-4 rounded-full shadow-2xl shadow-[#FF0000]/40 z-40 transition-transform hover:scale-110 flex items-center justify-center group"
            title="Add New Script"
          >
            <Plus className="w-8 h-8" />
            <span className="absolute right-full mr-4 bg-[#1a0000] text-white px-3 py-1.5 rounded-lg text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border border-[#8B0000]/50">
              New Script
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      <ScriptFormModal 
        isOpen={isFormOpen} 
        onClose={() => setIsFormOpen(false)} 
        onSave={handleSaveScript}
        initialData={editingScript}
      />
    </main>
  );
}
