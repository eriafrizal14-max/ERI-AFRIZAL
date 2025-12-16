import React, { forwardRef } from 'react';
import { BinConfig, BinType } from '../types';
import { motion } from 'framer-motion';

interface RecycleBinProps {
  bin: BinConfig;
  isHighlighted: boolean;
  onSelect: (id: BinType) => void;
}

export const RecycleBin = forwardRef<HTMLDivElement, RecycleBinProps>(({ bin, isHighlighted, onSelect }, ref) => {
  return (
    <div 
      ref={ref}
      className="flex flex-col items-center flex-1 min-w-[80px]"
    >
      <motion.div
        animate={{ 
          scale: isHighlighted ? 1.1 : 1,
          y: isHighlighted ? -10 : 0
        }}
        onClick={() => onSelect(bin.id)}
        className={`
          relative w-20 h-28 sm:w-24 sm:h-32 md:w-28 md:h-36 
          rounded-b-xl rounded-t-md cursor-pointer transition-colors duration-300
          ${bin.colorClass} border-4 ${bin.borderColorClass}
          flex flex-col items-center justify-end pb-4 shadow-lg
        `}
      >
        {/* Lid Area (Stylized) */}
        <div className={`absolute -top-4 w-[110%] h-6 rounded-full ${bin.colorClass} border-4 ${bin.borderColorClass} z-10 shadow-sm`} />
        
        {/* Recycle Icon */}
        <div className="text-white text-3xl sm:text-4xl font-bold opacity-80 select-none">
          ♻️
        </div>
        
        {/* Mobile Touch Target overlay */}
        <div className="absolute inset-0 z-20" />
      </motion.div>
      
      <span className={`
        mt-2 font-black text-sm sm:text-lg tracking-wider uppercase 
        px-2 py-1 rounded-full text-white ${bin.borderColorClass.replace('border', 'bg')}
      `}>
        {bin.label}
      </span>
    </div>
  );
});

RecycleBin.displayName = 'RecycleBin';