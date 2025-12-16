import React, { useState, useRef, useEffect, useCallback } from 'react';
import { INITIAL_ITEMS, BINS } from './constants';
import { BinType, TrashItem as TrashItemType } from './types';
import { RecycleBin } from './components/RecycleBin';
import { TrashItem } from './components/TrashItem';
import { Modal } from './components/Modal';
import { explainRecycling } from './services/geminiService';
import { audioService } from './services/audioService';
import { RefreshCw, Trophy, Info, Trash2 } from 'lucide-react';
import { PanInfo } from 'framer-motion';

export default function App() {
  const [items, setItems] = useState(INITIAL_ITEMS);
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<{ show: boolean, title: string, message: string, type: 'success' | 'info' | 'gameover' }>({
    show: false,
    title: '',
    message: '',
    type: 'info'
  });
  const [loadingExplanation, setLoadingExplanation] = useState(false);

  // Refs for checking collision areas
  const binRefs = useRef<Record<BinType, HTMLDivElement | null>>({
    [BinType.PAPER]: null,
    [BinType.PLASTIC]: null,
    [BinType.GLASS]: null,
    [BinType.ORGANIC]: null,
  });

  const remainingItems = items.filter(i => !i.isSorted);
  const isGameOver = remainingItems.length === 0;

  const handleRestart = () => {
    setItems(INITIAL_ITEMS.map(i => ({ ...i, isSorted: false })));
    setScore(0);
    setSelectedItemId(null);
    setFeedback({ ...feedback, show: false });
    audioService.resume(); // Ensure audio context is active
  };

  const handleCorrectSort = async (item: TrashItemType, binId: BinType) => {
    audioService.playCorrect();
    
    // Optimistic Update
    setItems(prev => prev.map(i => i.id === item.id ? { ...i, isSorted: true } : i));
    setScore(prev => prev + 10);
    setSelectedItemId(null);

    // Trigger AI explanation occasionally or for specific interesting items
    setLoadingExplanation(true);
    const binLabel = BINS.find(b => b.id === binId)?.label || '';
    const explanation = await explainRecycling(item.name, binLabel);
    setLoadingExplanation(false);

    setFeedback({
      show: true,
      title: 'Hebat! Benar Sekali! 🌟',
      message: explanation,
      type: 'success'
    });
  };

  const handleIncorrectSort = () => {
    audioService.playIncorrect();
    setScore(prev => Math.max(0, prev - 5));
    // Shake animation logic could go here, handled via visual feedback for now
    alert("Ups! Salah tempat. Coba lagi ya! 😉"); // Simple fallback, usually toast is better
    setSelectedItemId(null);
  };

  const processSortingAttempt = (item: TrashItemType, targetBinId: BinType) => {
    if (item.type === targetBinId) {
      handleCorrectSort(item, targetBinId);
    } else {
      handleIncorrectSort();
    }
  };

  // Drag End Logic (Collision Detection)
  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo, item: TrashItemType) => {
    const point = info.point;
    let droppedInBin: BinType | null = null;

    // Check if point is inside any bin rect
    (Object.keys(binRefs.current) as BinType[]).forEach((key) => {
      const ref = binRefs.current[key];
      if (ref) {
        const rect = ref.getBoundingClientRect();
        if (
          point.x >= rect.left &&
          point.x <= rect.right &&
          point.y >= rect.top &&
          point.y <= rect.bottom
        ) {
          droppedInBin = key;
        }
      }
    });

    if (droppedInBin) {
      processSortingAttempt(item, droppedInBin);
    }
  };

  // Click-to-Sort Logic (Accessibility/Mobile alternative)
  const handleBinClick = (binId: BinType) => {
    if (!selectedItemId) return;
    const item = items.find(i => i.id === selectedItemId);
    if (item) {
      processSortingAttempt(item, binId);
    }
  };

  const handleItemSelect = (item: TrashItemType) => {
    // Play sound only if we are selecting a new item (not just toggling off, although toggling off sound is fine too)
    // Here we just play it on any interaction for better feedback
    audioService.playSelect();
    setSelectedItemId(item.id === selectedItemId ? null : item.id);
  };

  useEffect(() => {
    if (isGameOver && !feedback.show) {
      audioService.playWin();
    }
  }, [isGameOver, feedback.show]);

  return (
    <div className="min-h-screen bg-[#FEF3C7] flex flex-col font-sans overflow-hidden">
      
      {/* Header */}
      <header className="p-3 sm:p-4 bg-white shadow-sm flex justify-between items-center z-30 gap-2">
        <div className="flex-1 min-w-0">
          <h1 className="text-lg sm:text-3xl font-black text-orange-500 tracking-tight leading-none truncate">
            TEMPAT SAMPAH <br className="sm:hidden"/> <span className="text-orange-400">DAUR ULANG</span>
          </h1>
          <p className="hidden sm:block text-gray-500 text-xs sm:text-sm mt-1">Cocokkan gambar dengan tempat sampah yang benar!</p>
        </div>
        
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          
          {/* Remaining Items Box */}
          <div className="bg-green-100 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl sm:rounded-2xl flex flex-col items-center border-2 border-green-200 min-w-[50px] sm:min-w-[60px]">
            <span className="text-[10px] sm:text-xs text-green-700 font-bold uppercase flex items-center gap-1">
              Sisa <Trash2 className="w-3 h-3" />
            </span>
            <span className="text-lg sm:text-2xl font-black text-green-700 leading-none">{remainingItems.length}</span>
          </div>

          {/* Score Box */}
          <div className="bg-orange-100 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl sm:rounded-2xl flex flex-col items-center border-2 border-orange-200 min-w-[50px] sm:min-w-[60px]">
            <span className="text-[10px] sm:text-xs text-orange-600 font-bold uppercase">Skor</span>
            <span className="text-lg sm:text-2xl font-black text-orange-600 leading-none">{score}</span>
          </div>
          
          <button 
            onClick={handleRestart}
            className="p-2 sm:p-3 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
            title="Ulangi Permainan"
          >
            <RefreshCw className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
          </button>
        </div>
      </header>

      {/* Main Game Area */}
      <main className="flex-1 relative max-w-4xl mx-auto w-full flex flex-col">
        
        {/* Drop Zone (Bins) - Placed at bottom for easier thumb reach on mobile */}
        <div className="absolute bottom-0 left-0 right-0 p-4 pb-8 bg-gradient-to-t from-[#FEF3C7] via-[#FEF3C7] to-transparent z-10">
           <div className="flex justify-around items-end gap-2 sm:gap-4 w-full">
            {BINS.map((bin) => (
              <RecycleBin
                key={bin.id}
                ref={(el) => { binRefs.current[bin.id] = el; }}
                bin={bin}
                isHighlighted={selectedItemId !== null} // Visual cue to drop here
                onSelect={handleBinClick}
              />
            ))}
          </div>
        </div>

        {/* Trash Items Grid */}
        <div className="flex-1 p-4 sm:p-8 pb-48 overflow-y-auto no-scroll">
          {isGameOver ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-8">
              <Trophy className="w-24 h-24 text-yellow-500 mb-4 animate-bounce" />
              <h2 className="text-4xl font-black text-gray-800 mb-2">Hore! Selesai! 🎉</h2>
              <p className="text-gray-600 text-lg mb-8">Kamu berhasil memilah semua sampah. Lingkungan jadi bersih!</p>
              <button 
                onClick={handleRestart}
                className="px-8 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-2xl font-bold text-xl shadow-lg transform hover:scale-105 transition-all"
              >
                Main Lagi
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-4 sm:gap-8 justify-items-center">
              {items.map((item) => (
                <TrashItem
                  key={item.id}
                  item={item}
                  isSelected={selectedItemId === item.id}
                  onSelect={handleItemSelect}
                  onDragEnd={handleDragEnd}
                />
              ))}
            </div>
          )}
        </div>

        {/* Instruction Overlay (Only visible when no selection and start) */}
        {!selectedItemId && !isGameOver && score === 0 && (
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-50">
            <span className="text-4xl animate-pulse">👆</span>
          </div>
        )}

      </main>

      {/* Feedback Modal */}
      <Modal
        isOpen={feedback.show}
        onClose={() => setFeedback({ ...feedback, show: false })}
        title={feedback.title}
        type={feedback.type}
      >
        {loadingExplanation ? (
           <div className="flex items-center gap-2">
             <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-green-600"></div>
             <span>Guru Daur Ulang sedang mengetik...</span>
           </div>
        ) : (
          feedback.message
        )}
      </Modal>

      {/* Footer Info */}
      <footer className="p-2 text-center text-gray-400 text-xs">
        <div className="flex items-center justify-center gap-1">
          <Info className="w-3 h-3" />
          <span>Klik item lalu klik tong sampah, atau geser (drag) item ke tong sampah.</span>
        </div>
      </footer>
    </div>
  );
}