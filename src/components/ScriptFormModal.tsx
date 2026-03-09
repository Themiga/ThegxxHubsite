import React, { useState, useEffect } from 'react';
import { Script, ScriptStatus, ScriptType } from '../types';
import { X, Save, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ScriptFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (script: Partial<Script>) => void;
  initialData?: Script | null;
}

const EXECUTORS = ['Synapse X', 'Fluxus', 'Arceus X', 'Delta', 'Hydrogen', 'KRNL', 'Solara'];
const ICONS = ['Code2', 'Terminal', 'Cpu', 'Zap', 'Shield', 'Rocket', 'Gem', 'Ghost', 'Gamepad2', 'Crosshair', 'Swords'];

export default function ScriptFormModal({ isOpen, onClose, onSave, initialData }: ScriptFormModalProps) {
  const [formData, setFormData] = useState<Partial<Script>>({
    name: '',
    code: '',
    gameName: '',
    gameLink: '',
    status: 'undetected',
    features: '',
    executors: [],
    type: 'free',
    icon: 'Code2',
    description: '',
  });
  const [otherExecutor, setOtherExecutor] = useState('');

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    } else {
      setFormData({
        name: '',
        code: '',
        gameName: '',
        gameLink: '',
        status: 'undetected',
        features: '',
        executors: [],
        type: 'free',
        icon: 'Code2',
        description: '',
      });
    }
  }, [initialData, isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleExecutorToggle = (executor: string) => {
    setFormData(prev => {
      const current = prev.executors || [];
      if (current.includes(executor)) {
        return { ...prev, executors: current.filter(e => e !== executor) };
      } else {
        return { ...prev, executors: [...current, executor] };
      }
    });
  };

  const handleAddOtherExecutor = () => {
    if (otherExecutor.trim() && !formData.executors?.includes(otherExecutor.trim())) {
      setFormData(prev => ({
        ...prev,
        executors: [...(prev.executors || []), otherExecutor.trim()]
      }));
      setOtherExecutor('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="bg-[#141414] border border-[#8B0000]/30 rounded-2xl shadow-2xl w-full max-w-3xl my-8 overflow-hidden flex flex-col max-h-[90vh]"
        >
          <div className="flex justify-between items-center p-6 border-b border-[#8B0000]/20 sticky top-0 bg-[#141414] z-10">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              {initialData ? <Save className="w-5 h-5 text-[#FF0000]" /> : <Plus className="w-5 h-5 text-[#FF0000]" />}
              {initialData ? 'Edit Script' : 'New Script'}
            </h2>
            <button 
              onClick={onClose}
              className="text-gray-400 hover:text-white transition-colors p-1 rounded-md hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 overflow-y-auto">
            <form id="script-form" onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Script Name</label>
                  <input
                    required
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-[#0a0a0a] border border-[#8B0000]/50 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-[#FF0000] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Thumbnail Icon</label>
                  <select
                    name="icon"
                    value={formData.icon}
                    onChange={handleChange}
                    className="w-full bg-[#0a0a0a] border border-[#8B0000]/50 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-[#FF0000] transition-colors appearance-none"
                  >
                    {ICONS.map(i => <option key={i} value={i}>{i}</option>)}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Game Name</label>
                  <input
                    required
                    type="text"
                    name="gameName"
                    value={formData.gameName}
                    onChange={handleChange}
                    className="w-full bg-[#0a0a0a] border border-[#8B0000]/50 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-[#FF0000] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Game Link (URL)</label>
                  <input
                    required
                    type="url"
                    name="gameLink"
                    value={formData.gameLink}
                    onChange={handleChange}
                    className="w-full bg-[#0a0a0a] border border-[#8B0000]/50 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-[#FF0000] transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Detection Status</label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className="w-full bg-[#0a0a0a] border border-[#8B0000]/50 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-[#FF0000] transition-colors appearance-none"
                  >
                    <option value="undetected">🟢 Undetected</option>
                    <option value="detected">🔴 Detected</option>
                    <option value="maintenance">🟡 Maintenance</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Script Type</label>
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    className="w-full bg-[#0a0a0a] border border-[#8B0000]/50 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-[#FF0000] transition-colors appearance-none"
                  >
                    <option value="free">Free</option>
                    <option value="paid">Paid</option>
                    <option value="premium">Premium</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Short Description</label>
                <textarea
                  required
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={2}
                  className="w-full bg-[#0a0a0a] border border-[#8B0000]/50 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-[#FF0000] transition-colors resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Features (comma separated)</label>
                <textarea
                  required
                  name="features"
                  value={formData.features}
                  onChange={handleChange}
                  rows={2}
                  placeholder="Aimbot, ESP, Speed, Infinite Jump..."
                  className="w-full bg-[#0a0a0a] border border-[#8B0000]/50 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-[#FF0000] transition-colors resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-3">Supported Executors</label>
                <div className="flex flex-wrap gap-3 mb-3">
                  {EXECUTORS.map(executor => (
                    <label key={executor} className="flex items-center gap-2 cursor-pointer group">
                      <div className="relative flex items-center justify-center">
                        <input
                          type="checkbox"
                          checked={formData.executors?.includes(executor) || false}
                          onChange={() => handleExecutorToggle(executor)}
                          className="peer sr-only"
                        />
                        <div className="w-5 h-5 border-2 border-[#8B0000]/50 rounded bg-[#0a0a0a] peer-checked:bg-[#FF0000] peer-checked:border-[#FF0000] transition-colors"></div>
                        <svg className="absolute w-3 h-3 text-white opacity-0 peer-checked:opacity-100 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-sm text-gray-400 group-hover:text-white transition-colors">{executor}</span>
                    </label>
                  ))}
                  
                  {/* Custom executors that aren't in the default list */}
                  {formData.executors?.filter(e => !EXECUTORS.includes(e)).map(executor => (
                    <label key={executor} className="flex items-center gap-2 cursor-pointer group">
                      <div className="relative flex items-center justify-center">
                        <input
                          type="checkbox"
                          checked={true}
                          onChange={() => handleExecutorToggle(executor)}
                          className="peer sr-only"
                        />
                        <div className="w-5 h-5 border-2 border-[#8B0000]/50 rounded bg-[#0a0a0a] peer-checked:bg-[#FF0000] peer-checked:border-[#FF0000] transition-colors"></div>
                        <svg className="absolute w-3 h-3 text-white opacity-0 peer-checked:opacity-100 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-sm text-gray-400 group-hover:text-white transition-colors">{executor}</span>
                    </label>
                  ))}
                </div>
                
                <div className="flex gap-2 mt-2">
                  <input
                    type="text"
                    value={otherExecutor}
                    onChange={(e) => setOtherExecutor(e.target.value)}
                    placeholder="Other executor..."
                    className="flex-grow bg-[#0a0a0a] border border-[#8B0000]/50 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-[#FF0000] transition-colors"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddOtherExecutor();
                      }
                    }}
                  />
                  <button
                    type="button"
                    onClick={handleAddOtherExecutor}
                    className="bg-[#1a0000] hover:bg-[#8B0000] border border-[#8B0000]/50 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                  >
                    Add
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Script Code</label>
                <textarea
                  required
                  name="code"
                  value={formData.code}
                  onChange={handleChange}
                  rows={8}
                  className="w-full bg-[#0a0a0a] border border-[#8B0000]/50 rounded-lg px-4 py-3 text-white font-mono text-sm focus:outline-none focus:border-[#FF0000] transition-colors resize-y"
                  placeholder="loadstring(game:HttpGet('...'))()"
                />
              </div>
            </form>
          </div>

          <div className="p-6 border-t border-[#8B0000]/20 bg-[#141414] sticky bottom-0 z-10 flex justify-end gap-4">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2.5 rounded-lg font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              form="script-form"
              className="bg-[#8B0000] hover:bg-[#CC0000] text-white font-bold py-2.5 px-6 rounded-lg transition-colors flex items-center gap-2 shadow-lg shadow-[#8B0000]/20"
            >
              <Save className="w-5 h-5" />
              {initialData ? 'Save Changes' : 'Create Script'}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
