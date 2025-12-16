import { BinType, BinConfig, TrashItem } from './types';

export const BINS: BinConfig[] = [
  {
    id: BinType.PAPER,
    label: 'KERTAS',
    colorClass: 'bg-blue-500',
    borderColorClass: 'border-blue-700',
    icon: '🗑️',
    description: 'Kertas, kardus, koran, dan buku bekas.'
  },
  {
    id: BinType.PLASTIC,
    label: 'PLASTIK',
    colorClass: 'bg-yellow-400',
    borderColorClass: 'border-yellow-600',
    icon: '🥤',
    description: 'Botol plastik, gelas plastik, dan kantong kresek.'
  },
  {
    id: BinType.GLASS,
    label: 'KACA',
    colorClass: 'bg-green-500',
    borderColorClass: 'border-green-700',
    icon: '🏺',
    description: 'Botol kaca, gelas kaca, dan pecahan kaca.'
  },
  {
    id: BinType.ORGANIC,
    label: 'ORGANIK',
    colorClass: 'bg-red-500',
    borderColorClass: 'border-red-700',
    icon: '🍂',
    description: 'Sisa makanan, kulit buah, dan daun.'
  },
];

export const INITIAL_ITEMS: TrashItem[] = [
  { id: '1', name: 'Kulit Semangka', type: BinType.ORGANIC, emoji: '🍉', isSorted: false },
  { id: '2', name: 'Kertas Remuk', type: BinType.PAPER, emoji: '📄', isSorted: false },
  { id: '3', name: 'Kantong Plastik', type: BinType.PLASTIC, emoji: '🛍️', isSorted: false },
  { id: '4', name: 'Botol Kaca', type: BinType.GLASS, emoji: '🍾', isSorted: false },
  { id: '5', name: 'Buku Bekas', type: BinType.PAPER, emoji: '📚', isSorted: false },
  { id: '6', name: 'Bohlam', type: BinType.GLASS, emoji: '💡', isSorted: false },
  { id: '7', name: 'Sisa Apel', type: BinType.ORGANIC, emoji: '🍎', isSorted: false },
  { id: '8', name: 'Pecahan Kaca', type: BinType.GLASS, emoji: '🍷', isSorted: false },
  { id: '9', name: 'Botol Plastik', type: BinType.PLASTIC, emoji: '🧴', isSorted: false },
  { id: '10', name: 'Kulit Pisang', type: BinType.ORGANIC, emoji: '🍌', isSorted: false },
  { id: '11', name: 'Gelas Plastik', type: BinType.PLASTIC, emoji: '🥤', isSorted: false },
  { id: '12', name: 'Tas Kertas', type: BinType.PAPER, emoji: '🥡', isSorted: false },
];