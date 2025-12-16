import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  type?: 'success' | 'info' | 'gameover';
}

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children, type = 'info' }) => {
  const bgColors = {
    success: 'bg-green-100 border-green-500',
    info: 'bg-blue-100 border-blue-500',
    gameover: 'bg-yellow-100 border-yellow-500',
  };

  const textColors = {
    success: 'text-green-800',
    info: 'text-blue-800',
    gameover: 'text-yellow-800',
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          />
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className={`
              relative w-full max-w-md p-6 rounded-3xl shadow-2xl border-4
              ${bgColors[type]}
            `}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className={`text-2xl font-black uppercase ${textColors[type]} flex items-center gap-2`}>
                {type === 'success' && <Sparkles className="w-6 h-6" />}
                {title}
              </h2>
              <button 
                onClick={onClose}
                className="p-2 bg-white/50 rounded-full hover:bg-white/80 transition-colors"
              >
                <X className={`w-6 h-6 ${textColors[type]}`} />
              </button>
            </div>
            <div className={`text-lg font-medium leading-relaxed ${textColors[type]}`}>
              {children}
            </div>
            
            <div className="mt-6 flex justify-end">
              <button
                onClick={onClose}
                className={`
                  px-6 py-2 rounded-xl font-bold text-white shadow-md transform active:scale-95 transition-all
                  ${type === 'success' ? 'bg-green-500 hover:bg-green-600' : ''}
                  ${type === 'info' ? 'bg-blue-500 hover:bg-blue-600' : ''}
                  ${type === 'gameover' ? 'bg-yellow-500 hover:bg-yellow-600' : ''}
                `}
              >
                Lanjut Main!
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};