import React, { useState, useEffect } from 'react';
import { Executor } from '../types';
import { X, Save, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ExecutorFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (executor: Partial<Executor>) => void;
  initialData?: Executor | null;
}

const ICONS = ['Terminal', 'Cpu', 'Zap', 'Shield', 'Code2', 'Rocket', 'Gem', 'Ghost'];

export default function ExecutorFormModal({ isOpen, onClose, onSave, initialData }: ExecutorFormModalProps) {
  const [formData, setFormData] = useState<Partial<Executor>>({
    name: '',
    description: '',
    unc: 100,
    status: 'working',
    downloadLink: '',
    icon: 'Terminal',
  });

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    } else {
      setFormData({
        name: '',
        description: '',
        unc: 100,
        status: 'working',
        downloadLink: '',
        icon: 'Terminal',
      });
    }
  }, [initialData, isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: name === 'unc' ? Number(value) : value }));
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
          className="bg-[#141414] border border-[#8B0000]/30 rounded-2xl shadow-2xl w-full max-w-2xl my-8 overflow-hidden flex flex-col max-h-[90vh]"
        >
          <div className="flex justify-between items-center p-6 border-b border-[#8B0000]/20 sticky top-0 bg-[#141414] z-10">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              {initialData ? <Save className="w-5 h-5 text-[#FF0000]" /> : <Plus className="w-5 h-5 text-[#FF0000]" />}
              {initialData ? 'Edit Executor' : 'New Executor'}
            </h2>
            <button 
              onClick={onClose}
              className="text-gray-400 hover:text-white transition-colors p-1 rounded-md hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 overflow-y-auto">
            <form id="executor-form" onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Executor Name</label>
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
                  <label className="block text-sm font-medium text-gray-300 mb-2">Icon</label>
                  <select
                    name="icon"
                    value={formData.icon}
                    onChange={handleChange}
                    className="w-full bg-[#0a0a0a] border border-[#8B0000]/50 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-[#FF0000] transition-colors appearance-none"
                  >
                    {ICONS.map(icon => <option key={icon} value={icon}>{icon}</option>)}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">UNC Score (%)</label>
                  <input
                    required
                    type="number"
                    min="0"
                    max="100"
                    name="unc"
                    value={formData.unc}
                    onChange={handleChange}
                    className="w-full bg-[#0a0a0a] border border-[#8B0000]/50 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-[#FF0000] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Status</label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className="w-full bg-[#0a0a0a] border border-[#8B0000]/50 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-[#FF0000] transition-colors appearance-none"
                  >
                    <option value="working">🟢 Working</option>
                    <option value="patched">🔴 Patched</option>
                    <option value="updating">🟡 Updating</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Download Link (URL)</label>
                <input
                  required
                  type="url"
                  name="downloadLink"
                  value={formData.downloadLink}
                  onChange={handleChange}
                  className="w-full bg-[#0a0a0a] border border-[#8B0000]/50 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-[#FF0000] transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
                <textarea
                  required
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={4}
                  className="w-full bg-[#0a0a0a] border border-[#8B0000]/50 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-[#FF0000] transition-colors resize-none"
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
              form="executor-form"
              className="bg-[#8B0000] hover:bg-[#CC0000] text-white font-bold py-2.5 px-6 rounded-lg transition-colors flex items-center gap-2 shadow-lg shadow-[#8B0000]/20"
            >
              <Save className="w-5 h-5" />
              {initialData ? 'Save Changes' : 'Create Executor'}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
