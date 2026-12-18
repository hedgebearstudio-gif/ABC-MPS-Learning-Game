import React from 'react';
import type { LearningItem } from '../data/learningConfig';

interface LetterButtonProps {
  item: LearningItem;
  isActive: boolean;
  isDimmed: boolean;
  disabled: boolean;
  sizePx?: number;
  onSelect: (item: LearningItem) => void;
}

const BigFunnyFace: React.FC<{
  variant: LearningItem['faceVariant'];
  seed: number;
  happy: boolean;
  cheek: string;
}> = ({ variant, seed, happy, cheek }) => {
  return (
    <svg
      viewBox="0 0 140 66"
      className="w-[74%] max-w-[140px] h-auto overflow-visible"
      aria-hidden="true"
    >
      <ellipse cx="18" cy="42" rx={happy ? 14 : 11} ry={happy ? 8.5 : 6.5} fill={cheek} opacity="0.48" />
      <ellipse cx="122" cy="42" rx={happy ? 14 : 11} ry={happy ? 8.5 : 6.5} fill={cheek} opacity="0.48" />

      {happy ? (
        variant === 0 || variant === 2 ? (
          <>
            <path
              d="M42 4 L47 16 L60 17.5 L50.2 26 L53 38.5 L42 32 L31 38.5 L33.8 26 L24 17.5 L37 16 Z"
              fill="#FFFDF0"
              stroke="#3B2322"
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            <path
              d="M98 4 L103 16 L116 17.5 L106.2 26 L109 38.5 L98 32 L87 38.5 L89.8 26 L80 17.5 L93 16 Z"
              fill="#FFFDF0"
              stroke="#3B2322"
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
          </>
        ) : (
          <>
            <path d="M25 27 Q42 6 59 27" fill="none" stroke="#3B2322" strokeWidth="7" strokeLinecap="round" />
            <path d="M81 27 Q98 6 115 27" fill="none" stroke="#3B2322" strokeWidth="7" strokeLinecap="round" />
          </>
        )
      ) : (
        <g className="animate-eye-blink" style={{ animationDelay: `${(seed % 5) * 0.65}s` }}>
          <circle cx="42" cy="24" r="14.5" fill="#FFFFFF" stroke="#3B2322" strokeWidth="3.8" />
          <circle cx="98" cy="24" r="14.5" fill="#FFFFFF" stroke="#3B2322" strokeWidth="3.8" />
          <circle cx={variant === 2 ? 46 : 42} cy={variant === 3 ? 21 : 25} r="7.5" fill="#3B2322" />
          <circle cx={variant === 2 ? 102 : 98} cy={variant === 3 ? 27 : 25} r="7.5" fill="#3B2322" />
          <circle cx={variant === 2 ? 49 : 45.5} cy="20" r="3.2" fill="#FFFFFF" />
          <circle cx={variant === 2 ? 105 : 101.5} cy="20" r="3.2" fill="#FFFFFF" />
          <circle cx={variant === 2 ? 43 : 39} cy="28" r="1.6" fill="#FFFFFF" />
          <circle cx={variant === 2 ? 99 : 95} cy="28" r="1.6" fill="#FFFFFF" />
        </g>
      )}

      {happy ? (
        <g>
          <path
            d="M49 38 Q70 35 91 38 C91 58 82 64 70 64 C58 64 49 58 49 38 Z"
            fill="#5C1D2A"
            stroke="#3B2322"
            strokeWidth="3.8"
            strokeLinejoin="round"
          />
          <ellipse cx="70" cy="56" rx="12" ry="6" fill="#FF7597" />
        </g>
      ) : variant === 0 ? (
        <g>
          <path d="M53 42 Q70 55 87 42" fill="none" stroke="#3B2322" strokeWidth="5" strokeLinecap="round" />
          <path d="M68 47 C68 60 82 60 82 46" fill="#FF7597" stroke="#3B2322" strokeWidth="3.4" />
        </g>
      ) : variant === 1 ? (
        <path
          d="M51 44 Q60.5 55 70 46 Q79.5 55 89 44"
          fill="none"
          stroke="#3B2322"
          strokeWidth="5.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : variant === 2 ? (
        <ellipse cx="70" cy="48" rx="10" ry="11.5" fill="#5C1D2A" stroke="#3B2322" strokeWidth="3.8" />
      ) : (
        <path d="M52 47 Q71 57 90 40" fill="none" stroke="#3B2322" strokeWidth="5.4" strokeLinecap="round" />
      )}
    </svg>
  );
};

export const LetterButton: React.FC<LetterButtonProps> = ({
  item,
  isActive,
  isDimmed,
  disabled,
  sizePx,
  onSelect,
}) => {
  const { theme } = item;
  const computedFontSize = sizePx
    ? `${Math.max(22, Math.round(sizePx * (item.upper ? 0.31 : 0.35)))}px`
    : item.upper
      ? 'clamp(2.2rem, min(4.8vw, 7.2dvh), 3.7rem)'
      : 'clamp(2.4rem, min(5.2vw, 7.6dvh), 3.9rem)';

  const shadowDepth = sizePx && sizePx < 110 ? 6 : 9;

  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      disabled={disabled && !isActive}
      aria-label={`${item.symbol} ${item.word}`}
      className={`group relative flex flex-col items-center justify-center rounded-full aspect-square border-[4px] sm:border-[5px] cursor-pointer focus-visible:outline-4 focus-visible:outline-white transition-all duration-300 ease-out ${
        isActive
          ? 'z-30 animate-active-wiggle'
          : isDimmed
            ? 'scale-[0.83] opacity-40'
            : 'animate-idle-bob hover:scale-[1.05] active:scale-[0.93]'
      }`}
      style={{
        width: sizePx ? `${sizePx}px` : 'min(100%, 24dvh, 196px)',
        height: sizePx ? `${sizePx}px` : undefined,
        background: `radial-gradient(circle at 35% 22%, ${theme.bgTop} 0%, ${theme.bgBottom} 82%)`,
        borderColor: theme.border,
        boxShadow: isActive
          ? `0 ${shadowDepth + 5}px 0 ${theme.shadow}, 0 22px 34px rgba(24, 52, 82, 0.28)`
          : `0 ${shadowDepth}px 0 ${theme.shadow}, 0 12px 18px rgba(24, 52, 82, 0.17)`,
        animationDelay: isActive || isDimmed ? '0s' : `${item.idleDelaySec}s`,
      }}
    >
      <div
        className="pointer-events-none absolute top-[8%] left-[22%] right-[22%] h-[12%] rounded-full opacity-55"
        style={{ background: `linear-gradient(180deg, #FFFFFF 0%, ${theme.highlight} 100%)` }}
      />

      <div className="relative z-10 w-full flex justify-center mt-0.5">
        <BigFunnyFace
          variant={item.faceVariant}
          seed={item.id.charCodeAt(item.id.length - 1)}
          happy={isActive}
          cheek={theme.cheek}
        />
      </div>

      <div
        className="relative z-10 font-storybook font-bold leading-none tracking-tight text-white flex items-baseline justify-center gap-0.5 mt-0.5 mb-0.5"
        style={{
          fontSize: computedFontSize,
          textShadow: `0 ${sizePx && sizePx < 110 ? 3 : 4}px 0 ${theme.shadow}`,
        }}
      >
        {item.upper && item.lower ? (
          <>
            <span>{item.upper}</span>
            <span style={{ fontSize: '0.88em' }}>{item.lower}</span>
          </>
        ) : (
          <span>{item.symbol}</span>
        )}
      </div>
    </button>
  );
};
