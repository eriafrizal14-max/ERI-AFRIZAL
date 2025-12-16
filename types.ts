export enum BinType {
  PAPER = 'PAPER',
  PLASTIC = 'PLASTIC',
  GLASS = 'GLASS',
  ORGANIC = 'ORGANIC',
}

export interface BinConfig {
  id: BinType;
  label: string;
  colorClass: string; // Tailwind bg color class
  borderColorClass: string;
  icon: string; // Emoji
  description: string;
}

export interface TrashItem {
  id: string;
  name: string;
  type: BinType;
  emoji: string; // Using emojis as visuals for simplicity and load speed
  isSorted: boolean;
}

export interface GameState {
  items: TrashItem[];
  score: number;
  gameOver: boolean;
  streak: number;
}