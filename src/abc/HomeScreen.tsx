import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { TOPICS, type TopicId, type TopicMeta } from '../data/learningConfig';
import { ItemIllustration } from './Illustrations';
import { useViewportLayout, type LayoutOrientation } from './useViewportLayout';
import { StarCounterControl } from './StarCounterControl';

interface HomeScreenProps {
  stars: number;
  muted: boolean;
  onToggleMute: () => void;
  onResetStars: () => void;
  onSelectTopic: (topicId: TopicId) => void;
}

const MascotBear: React.FC<{ compact?: boolean }> = ({ compact }) => (
  <svg
    viewBox="0 0 180 180"
    className={`${
      compact ? 'w-16 h-16 sm:w-20 sm:h-20' : 'w-20 h-20 sm:w-28 sm:h-28 md:w-32 md:h-32'
    } shrink-0 drop-shadow-[0_10px_14px_rgba(32,68,108,0.18)] animate-idle-bob`}
    aria-hidden="true"
  >
    {/* Ears */}
    <circle cx="48" cy="48" r="24" fill="#C97E4B" stroke="#5A331C" strokeWidth="5" />
    <circle cx="48" cy="48" r="12" fill="#FFD0B0" />
    <circle cx="132" cy="48" r="24" fill="#C97E4B" stroke="#5A331C" strokeWidth="5" />
    <circle cx="132" cy="48" r="12" fill="#FFD0B0" />
    {/* Little crown star */}
    <path
      d="M90 12 L94.8 22.8 L106.5 24 L97.5 31.8 L100 43.2 L90 37.2 L80 43.2 L82.5 31.8 L73.5 24 L85.2 22.8 Z"
      fill="#FFD94A"
      stroke="#C97B06"
      strokeWidth="3.5"
      strokeLinejoin="round"
    />
    {/* Head */}
    <ellipse cx="90" cy="96" rx="58" ry="52" fill="#E39A64" stroke="#5A331C" strokeWidth="5.5" />
    {/* Muzzle */}
    <ellipse cx="90" cy="112" rx="26" ry="20" fill="#FFF3E0" />
    {/* Rosy cheeks */}
    <ellipse cx="52" cy="108" rx="11" ry="7" fill="#FF7EA3" opacity="0.55" />
    <ellipse cx="128" cy="108" rx="11" ry="7" fill="#FF7EA3" opacity="0.55" />
    {/* Blinking eyes */}
    <g className="animate-eye-blink">
      <circle cx="67" cy="88" r="11" fill="#FFFFFF" stroke="#452716" strokeWidth="3.5" />
      <circle cx="113" cy="88" r="11" fill="#FFFFFF" stroke="#452716" strokeWidth="3.5" />
      <circle cx="68.5" cy="89" r="5.5" fill="#452716" />
      <circle cx="114.5" cy="89" r="5.5" fill="#452716" />
      <circle cx="71" cy="85.5" r="2.5" fill="#FFFFFF" />
      <circle cx="117" cy="85.5" r="2.5" fill="#FFFFFF" />
    </g>
    {/* Cute nose & happy smile */}
    <ellipse cx="90" cy="104" rx="9" ry="6.5" fill="#5A331C" />
    <path
      d="M78 115 Q90 128 102 115"
      fill="none"
      stroke="#5A331C"
      strokeWidth="4.8"
      strokeLinecap="round"
    />
    {/* Waving paws */}
    <ellipse cx="32" cy="134" rx="15" ry="12" transform="rotate(-28 32 134)" fill="#E39A64" stroke="#5A331C" strokeWidth="4.5" />
    <ellipse cx="148" cy="134" rx="15" ry="12" transform="rotate(28 148 134)" fill="#E39A64" stroke="#5A331C" strokeWidth="4.5" />
  </svg>
);

const TopicCard: React.FC<{
  topic: TopicMeta;
  index: number;
  direction: LayoutOrientation;
  compact: boolean;
  onSelect: (id: TopicId) => void;
}> = ({ topic, index, direction, compact, onSelect }) => {
  const { theme } = topic;
  const previewIllustration = topic.id === 'abc' ? 'apple' : 'cat';
  const isVerticalStack = direction === 'vertical';

  return (
    <button
      type="button"
      onClick={() => onSelect(topic.id)}
      aria-label={`進入 ${topic.title} ${topic.subtitle}`}
      className={`group relative flex items-center justify-center rounded-[2.2rem] md:rounded-[3rem] border-[5px] sm:border-[6px] cursor-pointer transition-transform duration-200 hover:scale-[1.03] active:scale-[0.95] focus-visible:outline-4 focus-visible:outline-white animate-idle-bob ${
        isVerticalStack
          ? 'flex-row gap-5 px-6 py-5 w-full'
          : compact
            ? 'flex-row gap-4 px-5 py-4'
            : 'flex-col justify-between px-5 py-6 md:px-7 md:py-8'
      }`}
      style={{
        background: `linear-gradient(175deg, ${theme.bgTop} 0%, ${theme.bgBottom} 100%)`,
        borderColor: theme.border,
        boxShadow: `0 11px 0 ${theme.shadow}, 0 20px 32px rgba(24, 52, 82, 0.22)`,
        animationDelay: `${index * 0.45}s`,
      }}
    >
      {/* Gloss highlight */}
      <div
        className="pointer-events-none absolute top-2.5 left-8 right-8 h-4 rounded-full opacity-50"
        style={{ background: `linear-gradient(180deg, #FFFFFF 0%, ${theme.highlight} 100%)` }}
      />

      {/* Cute white circular badge holding storybook illustration */}
      <div
        className={`relative z-10 flex items-center justify-center rounded-full bg-white/95 border-[5px] border-white shadow-[0_8px_16px_rgba(0,0,0,0.12)] shrink-0 ${
          isVerticalStack || compact
            ? 'w-22 h-22 sm:w-26 sm:h-26'
            : 'w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36 mt-1'
        }`}
      >
        <ItemIllustration
          id={previewIllustration}
          alt={topic.title}
          animated={false}
          className={
            isVerticalStack || compact
              ? 'w-18 h-18 sm:w-22 sm:h-22'
              : 'w-22 h-22 sm:w-26 sm:h-26 md:w-28 md:h-28'
          }
        />
      </div>

      {/* Big readable title */}
      <div
        className={`relative z-10 flex flex-col ${
          isVerticalStack || compact ? 'items-start' : 'items-center mt-3 md:mt-4'
        }`}
      >
        <span
          className="font-storybook font-bold text-white leading-none tracking-tight"
          style={{
            fontSize: isVerticalStack
              ? 'clamp(2.4rem, 9vw, 3.6rem)'
              : 'clamp(2.2rem, min(5.4vw, 8dvh), 4.2rem)',
            textShadow: `0 5px 0 ${theme.shadow}`,
          }}
        >
          {topic.title}
        </span>
        <span
          className="mt-2 px-4 py-1 rounded-full bg-white/25 text-white font-bold tracking-wide"
          style={{ fontSize: 'clamp(0.95rem, 1.9vw, 1.35rem)' }}
        >
          {topic.subtitle}
        </span>
      </div>
    </button>
  );
};

export const HomeScreen: React.FC<HomeScreenProps> = ({
  stars,
  muted,
  onToggleMute,
  onResetStars,
  onSelectTopic,
}) => {
  const { homeDirection, isCompactHeight } = useViewportLayout();

  return (
    <div className="relative z-10 w-full h-full flex flex-col justify-between px-4 sm:px-8 md:px-12 py-3 sm:py-5">
      {/* Top Bar: Accumulated Stars + Reset Auxiliary Button & Mute Toggle */}
      <div className="w-full flex items-center justify-end gap-2 sm:gap-3 shrink-0">
        <StarCounterControl stars={stars} onResetStars={onResetStars} />

        <button
          type="button"
          onClick={onToggleMute}
          aria-label={muted ? '開啟聲音' : '靜音'}
          className="flex items-center justify-center w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-white/92 border-[4px] border-white text-[#4A6B8A] shadow-[0_6px_0_#BDD9EE,0_10px_18px_rgba(24,52,82,0.14)] cursor-pointer transition-transform active:scale-90 hover:scale-105"
        >
          {muted ? <VolumeX className="w-6 h-6 text-[#FF5C82]" /> : <Volume2 className="w-6 h-6 text-[#2596D1]" />}
        </button>
      </div>

      {/* Hero Title + Cute Mascot */}
      <div className="flex items-center justify-center gap-3 sm:gap-5 shrink-0 my-1">
        <MascotBear compact={isCompactHeight} />
        <div className="flex flex-col items-start">
          <h1
            className="font-storybook font-bold tracking-tight leading-none text-[#FF5C82]"
            style={{
              fontSize: 'clamp(2rem, min(5.8vw, 8.2dvh), 4.5rem)',
              textShadow: '0 4px 0 #FFFFFF, 0 8px 0 rgba(214, 56, 97, 0.22)',
            }}
          >
            快樂發音樂園
          </h1>
          <p
            className="mt-1.5 font-bold text-[#3B6488] bg-white/75 rounded-full px-3.5 sm:px-4 py-1 shadow-sm"
            style={{ fontSize: 'clamp(0.88rem, 1.8vw, 1.3rem)' }}
          >
            選一個喜歡的主題一起玩吧！
          </p>
        </div>
      </div>

      {/* RWD Topic Cards: Vertical on portrait phone, Horizontal on wider/landscape screens */}
      <div
        className={`flex-1 min-h-0 flex items-center justify-center w-full mx-auto py-2 ${
          homeDirection === 'vertical' ? 'max-w-md' : 'max-w-3xl'
        }`}
      >
        <div
          className={`w-full grid items-stretch ${
            homeDirection === 'vertical'
              ? 'grid-cols-1 gap-5'
              : 'grid-cols-2 gap-5 sm:gap-8 md:gap-10'
          }`}
        >
          {TOPICS.map((topic, idx) => (
            <TopicCard
              key={topic.id}
              topic={topic}
              index={idx}
              direction={homeDirection}
              compact={isCompactHeight}
              onSelect={onSelectTopic}
            />
          ))}
        </div>
      </div>

      {/* Subtle bottom breathing room */}
      <div className="h-1 shrink-0" />
    </div>
  );
};
