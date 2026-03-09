import React, { useState } from 'react';
import { Script } from '../types';
import { Copy, Check, ThumbsUp, ThumbsDown, Gamepad2, Edit2, Trash2 } from 'lucide-react';
import * as Icons from 'lucide-react';
import { motion } from 'motion/react';

interface ScriptCardProps {
  key?: React.Key;
  script: Script;
  isAdmin: boolean;
  onEdit: (script: Script) => void;
  onDelete: (id: number) => void;
  onVote: (id: number, type: 'like' | 'dislike', isUndo?: boolean, previousVote?: 'like' | 'dislike' | null) => void;
}

export default function ScriptCard({ script, isAdmin, onEdit, onDelete, onVote }: ScriptCardProps) {
  const [copied, setCopied] = useState(false);
  const [userVote, setUserVote] = useState<'like' | 'dislike' | null>(() => {
    const savedVotes = JSON.parse(localStorage.getItem('thegxx_votes') || '{}');
    return savedVotes[script.id] || null;
  });

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(script.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      const textArea = document.createElement('textarea');
      textArea.value = script.code;
      document.body.appendChild(textArea);
      textArea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (e) {
        console.error('Copy failed', e);
      }
      document.body.removeChild(textArea);
    }
  };

  const handleVote = (type: 'like' | 'dislike') => {
    const savedVotes = JSON.parse(localStorage.getItem('thegxx_votes') || '{}');
    
    if (userVote === type) {
      // Undo vote
      setUserVote(null);
      delete savedVotes[script.id];
      localStorage.setItem('thegxx_votes', JSON.stringify(savedVotes));
      onVote(script.id, type, true);
    } else {
      const previousVote = userVote;
      setUserVote(type);
      savedVotes[script.id] = type;
      localStorage.setItem('thegxx_votes', JSON.stringify(savedVotes));
      onVote(script.id, type, false, previousVote);
    }
  };

  const getStatusBadge = () => {
    switch (script.status) {
      case 'undetected':
        return <span className="flex items-center gap-1 bg-green-900/40 text-green-400 text-xs font-semibold px-2.5 py-1 rounded-full border border-green-800/50">🟢 Undetected</span>;
      case 'detected':
        return <span className="flex items-center gap-1 bg-red-900/40 text-red-400 text-xs font-semibold px-2.5 py-1 rounded-full border border-red-800/50">🔴 Detected</span>;
      case 'maintenance':
        return <span className="flex items-center gap-1 bg-yellow-900/40 text-yellow-400 text-xs font-semibold px-2.5 py-1 rounded-full border border-yellow-800/50">🟡 Maintenance</span>;
    }
  };

  const totalVotes = script.likes + script.dislikes;
  const likeRatio = totalVotes > 0 ? (script.likes / totalVotes) * 100 : 50;

  // @ts-ignore
  const IconComponent = Icons[script.icon] || Icons.Code2;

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
                onClick={() => onEdit(script)}
                className="p-1.5 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-md transition-colors"
                title="Edit Script"
              >
                <Edit2 className="w-4 h-4" />
              </button>
              <button 
                onClick={() => {
                  if (window.confirm('Are you sure you want to delete this script?')) {
                    onDelete(script.id);
                  }
                }}
                className="p-1.5 bg-red-900/40 hover:bg-red-800/60 text-red-400 rounded-md transition-colors"
                title="Delete Script"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
          <IconComponent className="w-6 h-6 text-[#FF0000]" /> {script.name}
        </h3>
        
        <a 
          href={script.gameLink} 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-[#FF0000] transition-colors mb-4"
        >
          <Gamepad2 className="w-4 h-4" />
          {script.gameName}
        </a>

        <p className="text-gray-300 text-sm mb-4 line-clamp-3 flex-grow">
          {script.description}
        </p>

        <div className="mb-4">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Features</p>
          <p className="text-sm text-gray-300">{script.features}</p>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {script.executors.map((executor) => (
            <span 
              key={executor} 
              className="bg-[#1a0000] text-gray-300 text-xs px-2 py-1 rounded border border-[#8B0000]/30"
            >
              [{executor}]
            </span>
          ))}
        </div>
      </div>

      <div className="p-5 bg-[#0a0a0a] border-t border-[#8B0000]/20 mt-auto">
        <button
          onClick={handleCopy}
          className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-lg font-medium transition-all duration-200 mb-4 ${
            copied 
              ? 'bg-green-600 hover:bg-green-700 text-white' 
              : 'bg-[#8B0000] hover:bg-[#CC0000] text-white'
          }`}
        >
          {copied ? (
            <>
              <Check className="w-5 h-5" />
              <span>Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-5 h-5" />
              <span>Copy Script</span>
            </>
          )}
        </button>

        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-center">
            <button 
              onClick={() => handleVote('like')}
              className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${
                userVote === 'like' ? 'text-green-400' : 'text-gray-400 hover:text-green-400'
              }`}
            >
              <ThumbsUp className={`w-4 h-4 ${userVote === 'like' ? 'fill-current' : ''}`} />
              <span>{script.likes}</span>
            </button>
            <button 
              onClick={() => handleVote('dislike')}
              className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${
                userVote === 'dislike' ? 'text-red-400' : 'text-gray-400 hover:text-red-400'
              }`}
            >
              <span>{script.dislikes}</span>
              <ThumbsDown className={`w-4 h-4 ${userVote === 'dislike' ? 'fill-current' : ''}`} />
            </button>
          </div>
          
          <div className="h-1.5 w-full bg-red-900/30 rounded-full overflow-hidden flex">
            <div 
              className="h-full bg-green-500 transition-all duration-500" 
              style={{ width: `${likeRatio}%` }}
            />
            <div 
              className="h-full bg-red-500 transition-all duration-500" 
              style={{ width: `${100 - likeRatio}%` }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
