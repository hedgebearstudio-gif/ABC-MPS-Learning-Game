import React from 'react';
import type { LearningItem } from '../data/learningConfig';
import { ItemIllustration } from './Illustrations';

interface WordPopupStageProps {
  item: LearningItem;
  closing: boolean;
}

const CONFETTI_PIECES = [
  { tx: '-200px', ty: '-150px', rot: '-210deg', color: '#FF6B8B', shape: 'star', delay: '0ms' },
  { tx: '-150px', ty: '-205px', rot: '180deg', color: '#FFD166', shape: 'circle', delay: '30ms' },
  { tx: '-72px', ty: '-225px', rot: '-150deg', color: '#4CC9F0', shape: 'ribbon', delay: '20ms' },
  { tx: '25px', ty: '-230px', rot: '220deg', color: '#56CC9D', shape: 'star', delay: '45ms' },
  { tx: '130px', ty: '-200px', rot: '160deg', color: '#FF9E64', shape: 'ribbon', delay: '10ms' },
  { tx: '200px', ty: '-140px', rot: '240deg', color: '#C084FC', shape: 'star', delay: '35ms' },
  { tx: '-235px', ty: '-38px', rot: '-190deg', color: '#FFE066', shape: 'circle', delay: '25ms' },
  { tx: '235px', ty: '-30px', rot: '195deg', color: '#FF6B8B', shape: 'circle', delay: '40ms' },
  { tx: '-200px', ty: '90px', rot: '-140deg', color: '#56CC9D', shape: 'ribbon', delay: '50ms' },
  { tx: '200px', ty: '95px', rot: '145deg', color: '#4CC9F0', shape: 'star', delay: '30ms' },
  { tx: '-120px', ty: '165px', rot: '210deg', color: '#C084FC', shape: 'circle', delay: '45ms' },
  { tx: '120px', ty: '165px', rot: '-220deg', color: '#FFD166', shape: 'ribbon', delay: '20ms' },
];

export const WordPopupStage: React.FC<WordPopupStageProps> = ({ item, closing }) => {
  const isAbc = item.topic === 'abc';
  const firstChar = item.word[0];
  const restChars = item.word.slice(1);

  return (
    <div className="fixed inset-0 z-40 pointer-events-none flex items-center justify-center p-4">
      {!closing && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          {CONFETTI_PIECES.map((p, idx) => (
            <div
              key={idx}
              className="animate-confetti absolute"
              style={
                {
                  '--tx': p.tx,
                  '--ty': p.ty,
                  '--rot': p.rot,
                  animationDelay: p.delay,
                } as React.CSSProperties
              }
            >
              {p.shape === 'star' ? (
                <svg viewBox="0 0 32 32" className="w-8 h-8">
                  <path
                    d="M16 2 L19.8 11.2 L29.6 12.2 L22.2 18.8 L24.4 28.4 L16 23.4 L7.6 28.4 L9.8 18.8 L2.4 12.2 L12.2 11.2 Z"
                    fill={p.color}
                    stroke="#FFFFFF"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  />
                </svg>
              ) : p.shape === 'circle' ? (
                <div
                  className="w-6 h-6 rounded-full border-[3px] border-white"
                  style={{ backgroundColor: p.color }}
                />
              ) : (
                <div
                  className="w-7 h-3.5 rounded-full border-2 border-white"
                  style={{ backgroundColor: p.color }}
                />
              )}
            </div>
          ))}
        </div>
      )}

      <div
        className={`relative flex flex-col items-center justify-center rounded-[3rem] px-10 py-6 md:px-14 md:py-7 bg-white/96 border-[6px] ${
          closing ? 'animate-stage-out' : 'animate-stage-in'
        }`}
        style={{
          borderColor: item.theme.bgTop,
          boxShadow: `0 16px 0 ${item.theme.bgBottom}44, 0 28px 60px rgba(20, 48, 80, 0.24)`,
        }}
      >
        <ItemIllustration
          id={item.illustrationId}
          customImageUrl={item.customImageUrl}
          alt={item.word}
          animated
          className="w-48 h-48 md:w-56 md:h-56"
        />

        <div
          className="font-storybook font-bold tracking-tight leading-none mt-1"
          style={{ fontSize: 'clamp(2.8rem, 6vw, 4.6rem)' }}
        >
          {isAbc ? (
            <>
              <span style={{ color: item.theme.wordAccent }}>{firstChar}</span>
              <span className="text-[#3A2D32]">{restChars}</span>
            </>
          ) : (
            <span style={{ color: item.theme.wordAccent }}>{item.word}</span>
          )}
        </div>

        {item.subLabel && (
          <div
            className="font-bold tracking-wider mt-2 text-[#5B4D54]"
            style={{ fontSize: 'clamp(1.5rem, 3vw, 2.2rem)' }}
          >
            {item.subLabel}
          </div>
        )}
      </div>
    </div>
  );
};
