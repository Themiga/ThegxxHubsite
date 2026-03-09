import React, { useState, useMemo } from 'react';
import { Executor } from '../types';
import ExecutorCard from '../components/ExecutorCard';
import ExecutorFormModal from '../components/ExecutorFormModal';
import { Search, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAppContext } from '../context/AppContext';

export default function ExecutorsPage() {
  const { executors, setExecutors, isAdmin } = useAppContext();
  const [searchQuery, setSearchQuery] = useState('');
  
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingExecutor, setEditingExecutor] = useState<Executor | null>(null);

  const filteredExecutors = useMemo(() => {
    return executors.filter(executor => 
      executor.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [executors, searchQuery]);

  const handleSaveExecutor = (executorData: Partial<Executor>) => {
    if (editingExecutor) {
      setExecutors(prev => prev.map(e => e.id === editingExecutor.id ? { ...e, ...executorData } as Executor : e));
    } else {
      const newExecutor: Executor = {
        ...executorData,
        id: Date.now(),
      } as Executor;
      setExecutors(prev => [newExecutor, ...prev]);
    }
    setIsFormOpen(false);
    setEditingExecutor(null);
  };

  const handleDeleteExecutor = (id: number) => {
    setExecutors(prev => prev.filter(e => e.id !== id));
  };

  const openEditModal = (executor: Executor) => {
    setEditingExecutor(executor);
    setIsFormOpen(true);
  };

  const openCreateModal = () => {
    setEditingExecutor(null);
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
            placeholder="Search executors..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="block w-full pl-11 pr-4 py-3 bg-[#141414] border border-[#8B0000]/30 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#FF0000] focus:ring-1 focus:ring-[#FF0000] transition-all shadow-lg"
          />
        </div>
      </div>

      {filteredExecutors.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredExecutors.map(executor => (
              <ExecutorCard
                key={executor.id}
                executor={executor}
                isAdmin={isAdmin}
                onEdit={openEditModal}
                onDelete={handleDeleteExecutor}
              />
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <div className="text-center py-20 bg-[#141414] border border-[#8B0000]/20 rounded-2xl">
          <p className="text-xl text-gray-400 font-medium">No executors found.</p>
          <button 
            onClick={() => setSearchQuery('')}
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
            title="Add New Executor"
          >
            <Plus className="w-8 h-8" />
            <span className="absolute right-full mr-4 bg-[#1a0000] text-white px-3 py-1.5 rounded-lg text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border border-[#8B0000]/50">
              New Executor
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      <ExecutorFormModal 
        isOpen={isFormOpen} 
        onClose={() => setIsFormOpen(false)} 
        onSave={handleSaveExecutor}
        initialData={editingExecutor}
      />
    </main>
  );
}
