import React from 'react';
import { Executor } from '../types';
import { Download, Edit2, Trash2 } from 'lucide-react';
import * as Icons from 'lucide-react';
import { motion } from 'motion/react';

interface ExecutorCardProps {
  key?: React.Key;
  executor: Executor;
  isAdmin: boolean;
  onEdit: (executor: Executor) => void;
  onDelete: (id: number) => void;
}

export default function ExecutorCard({ executor, isAdmin, onEdit, onDelete }: ExecutorCardProps) {
  const getStatusBadge = () => {
    switch (executor.status) {
      case 'working':
        return <span className="flex items-center gap-1 bg-green-900/40 text-green-400 text-xs font-semibold px-2.5 py-1 rounded-full border border-green-800/50">🟢 Working</span>;
      case 'patched':
        return <span className="flex items-center gap-1 bg-red-900/40 text-red-400 text-xs font-semibold px-2.5 py-1 rounded-full border border-red-800/50">🔴 Patched</span>;
      case 'updating':
        return <span className="flex items-center gap-1 bg-yellow-900/40 text-yellow-400 text-xs font-semibold px-2.5 py-1 rounded-full border border-yellow-800/50">🟡 Updating</span>;
    }
  };

  // @ts-ignore
  const IconComponent = Icons[executor.icon] || Icons.Terminal;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-[#141414] border border-[#8B0000]/20 rounded-2xl overflow-hidden hover:border-[#8B0000]/50 transition-all duration-300 shadow-lg flex flex-col h-full"
    >
      <div className="p-5 flex-grow flex flex-col">
        <div className="flex justify-between items-start mb-4">
          {getStatusBadge()}
          
          {isAdmin && (
            <div className="flex gap-2">
              <button 
                onClick={() => onEdit(executor)}
                className="p-1.5 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-md transition-colors"
                title="Edit Executor"
              >
                <Edit2 className="w-4 h-4" />
              </button>
              <button 
                onClick={() => {
                  if (window.confirm('Are you sure you want to delete this executor?')) {
                    onDelete(executor.id);
                  }
                }}
                className="p-1.5 bg-red-900/40 hover:bg-red-800/60 text-red-400 rounded-md transition-colors"
                title="Delete Executor"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
          <IconComponent className="w-6 h-6 text-[#FF0000]" /> {executor.name}
        </h3>
        
        <div className="flex items-center gap-2 mb-4">
          <span className="text-sm font-medium text-gray-400">UNC Score:</span>
          <div className="flex-grow h-2 bg-gray-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-[#FF0000] transition-all duration-500" 
              style={{ width: `${executor.unc}%` }}
            />
          </div>
          <span className="text-sm font-bold text-white">{executor.unc}%</span>
        </div>

        <p className="text-gray-300 text-sm mb-4 line-clamp-3 flex-grow">
          {executor.description}
        </p>
      </div>

      <div className="p-5 bg-[#0a0a0a] border-t border-[#8B0000]/20 mt-auto">
        <a
          href={executor.downloadLink}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg font-medium transition-all duration-200 bg-[#8B0000] hover:bg-[#CC0000] text-white"
        >
          <Download className="w-5 h-5" />
          <span>Download</span>
        </a>
      </div>
    </motion.div>
  );
}
