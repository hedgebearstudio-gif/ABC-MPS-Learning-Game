import React, { useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';

interface StarCounterControlProps {
  stars: number;
  starPopKey?: number;
  onResetStars: () => void;
}

export const StarCounterControl: React.FC<StarCounterControlProps> = ({
  stars,
  starPopKey = 0,
  onResetStars,
}) => {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!confirmOpen) return;
    const handleOutside = (e: PointerEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setConfirmOpen(false);
      }
    };
    window.addEventListener('pointerdown', handleOutside);
    return () => window.removeEventListener('pointerdown', handleOutside);
  }, [confirmOpen]);

  const handleConfirmReset = () => {
    setConfirmOpen(false);
    onResetStars();
  };

  return (
    <div ref={wrapperRef} className="relative flex items-center gap-1.5 sm:gap-2">
      <div
        key={starPopKey}
        className={`flex items-center gap-1 sm:gap-2 h-11 sm:h-14 rounded-full bg-white/95 border-[3px] sm:border-[4px] border-[#FFE484] px-2.5 sm:px-4 shadow-[0_5px_0_#E5A910,0_8px_16px_rgba(24,52,82,0.14)] ${
          starPopKey > 0 ? 'animate-star-pop' : ''
        }`}
        aria-label={`目前累積 ${stars} 顆星星`}
      >
        <svg viewBox="0 0 36 36" className="w-6 h-6 sm:w-8 sm:h-8 shrink-0" aria-hidden="true">
          <path
            d="M18 3 L22.4 12.2 L32.6 13.5 L25 20.5 L27 30.6 L18 25.6 L9 30.6 L11 20.5 L3.4 13.5 L13.6 12.2 Z"
            fill="#FFD43B"
            stroke="#D9860B"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
        </svg>
        <span className="font-storybook font-bold text-lg sm:text-2xl md:text-3xl text-[#C97600] tabular-nums leading-none">
          {stars}
        </span>
      </div>

      {/* 星星歸零輔助按鈕 */}
      <button
        type="button"
        onClick={() => {
          if (stars === 0) return;
          setConfirmOpen((prev) => !prev);
        }}
        disabled={stars === 0}
        title="將星星歸零"
        aria-label="將星星歸零"
        className={`flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/92 border-[3px] border-white text-[#D97706] shadow-[0_4px_0_#E2C896] transition-transform ${
          stars === 0
            ? 'opacity-45 cursor-not-allowed'
            : 'cursor-pointer hover:scale-105 active:scale-90'
        }`}
      >
        <RotateCcw className="w-5 h-5 sm:w-5.5 sm:h-5.5 stroke-[2.6]" />
      </button>

      {/* 防誤觸輕量確認氣泡 */}
      {confirmOpen && (
        <div
          role="dialog"
          aria-label="確認將星星歸零"
          className="absolute right-0 top-[calc(100%+10px)] z-50 w-48 rounded-3xl bg-white border-[4px] border-[#FFE484] p-3 shadow-[0_8px_0_#E5A910,0_16px_32px_rgba(24,52,82,0.22)] flex flex-col items-center gap-2.5"
        >
          <p className="font-bold text-base text-[#5A4228] text-center leading-tight">
            確定要把星星歸零嗎？
          </p>
          <div className="w-full flex items-center gap-2">
            <button
              type="button"
              onClick={() => setConfirmOpen(false)}
              className="flex-1 h-9 rounded-full bg-[#EEF5FA] text-[#4A6B8A] font-bold text-sm cursor-pointer active:scale-95"
            >
              取消
            </button>
            <button
              type="button"
              onClick={handleConfirmReset}
              className="flex-1 h-9 rounded-full bg-gradient-to-b from-[#FFA94D] to-[#FF7E26] text-white font-bold text-sm shadow-[0_3px_0_#CC5500] cursor-pointer active:scale-95"
            >
              歸零
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
