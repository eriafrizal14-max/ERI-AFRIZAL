import React from 'react';
import { TrashItem as TrashItemType } from '../types';
import { motion, PanInfo } from 'framer-motion';

interface TrashItemProps {
  item: TrashItemType;
  isSelected: boolean;
  onSelect: (item: TrashItemType) => void;
  onDragEnd: (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo, item: TrashItemType) => void;
}

export const TrashItem: React.FC<TrashItemProps> = ({ item, isSelected, onSelect, onDragEnd }) => {
  if (item.isSorted) return null;

  return (
    <motion.div
      drag
      dragElastic={0.2}
      dragMomentum={false}
      whileDrag={{ scale: 1.2, zIndex: 50, cursor: 'grabbing' }}
      whileHover={{ scale: 1.1, cursor: 'grab' }}
      onDragStart={() => onSelect(item)}
      onDragEnd={(e, info) => onDragEnd(e, info, item)}
      onClick={() => onSelect(item)}
      animate={{
        scale: isSelected ? 0.9 : 1, // Zoom out effect (mengecil sedikit saat dipilih)
        borderColor: isSelected ? '#60A5FA' : 'transparent', // Warna biru cerah
        boxShadow: isSelected ? '0 0 0 4px #60A5FA' : 'none'
      }}
      className={`
        w-20 h-20 sm:w-24 sm:h-24 bg-white rounded-full border-4 border-gray-200 
        flex items-center justify-center shadow-md relative touch-none select-none
        transition-colors
      `}
    >
      <div className="flex flex-col items-center justify-center pointer-events-none">
        <span className="text-4xl sm:text-5xl drop-shadow-sm leading-none mb-1">
          {item.emoji}
        </span>
      </div>
    </motion.div>
  );
};