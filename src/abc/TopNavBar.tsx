import React from 'react';
import { Home, Volume2, VolumeX, Sparkles, Ear } from 'lucide-react';
import { TOPICS, type GameMode, type TopicId } from '../data/learningConfig';
import { StarCounterControl } from './StarCounterControl';

interface TopNavBarProps {
  topic: TopicId;
  mode: GameMode;
  stars: number;
  starPopKey: number;
  muted: boolean;
  onGoHome: () => void;
  onChangeMode: (mode: GameMode) => void;
  onReplayAudio: () => void;
  onResetStars: () => void;
  onToggleMute: () => void;
}

export const TopNavBar: React.FC<TopNavBarProps> = ({
  topic,
  mode,
  stars,
  starPopKey,
  muted,
  onGoHome,
  onChangeMode,
  onReplayAudio,
  onResetStars,
  onToggleMute,
}) => {
  const topicMeta = TOPICS.find((t) => t.id === topic) ?? TOPICS[0];

  return (
    <header className="relative z-30 w-full shrink-0 flex items-center justify-between gap-1.5 sm:gap-2 px-2.5 sm:px-5 md:px-7 pt-2 sm:pt-3 pb-1 sm:pb-1.5">
      {/* Top-Left: Home Button + Current Topic Tag */}
      <div className="flex items-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={onGoHome}
          aria-label="回首頁"
          className="flex items-center justify-center gap-1.5 h-11 sm:h-14 px-3 sm:px-4 rounded-2xl bg-white/95 border-[3px] sm:border-[4px] border-[#FFD6E0] text-[#FF5C82] font-bold shadow-[0_5px_0_#E68AA1,0_8px_14px_rgba(24,52,82,0.14)] cursor-pointer transition-transform hover:scale-105 active:scale-92"
        >
          <Home className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2.6]" />
          <span className="hidden sm:inline text-lg md:text-xl leading-none">首頁</span>
        </button>

        <div
          className="hidden lg:flex items-center px-4 h-12 rounded-2xl text-white font-storybook font-bold text-xl border-[3px]"
          style={{
            background: `linear-gradient(180deg, ${topicMeta.theme.bgTop}, ${topicMeta.theme.bgBottom})`,
            borderColor: topicMeta.theme.border,
            boxShadow: `0 4px 0 ${topicMeta.theme.shadow}`,
          }}
        >
          {topicMeta.title}
        </div>
      </div>

      {/* Top-Center: 2-Mode Switcher (點點樂 / 找找趣) */}
      <div
        role="tablist"
        aria-label="選擇遊戲模式"
        className="flex items-center gap-1 sm:gap-2 p-1 sm:p-1.5 rounded-[1.35rem] sm:rounded-[1.5rem] bg-white/88 border-[3px] sm:border-[4px] border-white shadow-[0_5px_0_#C2DDF0,0_8px_16px_rgba(24,52,82,0.12)]"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'explore'}
          onClick={() => onChangeMode('explore')}
          className={`flex items-center gap-1 sm:gap-2 px-2.5 sm:px-5 h-9 sm:h-12 rounded-xl sm:rounded-2xl font-bold text-sm sm:text-lg md:text-xl cursor-pointer transition-all ${
            mode === 'explore'
              ? 'bg-gradient-to-b from-[#FF85A1] to-[#FF5C82] text-white shadow-[0_3px_0_#D63861]'
              : 'text-[#4C6E8C] hover:bg-[#EAF6FF]'
          }`}
        >
          <Sparkles className="w-4 h-4 sm:w-6 sm:h-6 shrink-0" />
          <span>點點樂</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={mode === 'quiz'}
          onClick={() => onChangeMode('quiz')}
          className={`flex items-center gap-1 sm:gap-2 px-2.5 sm:px-5 h-9 sm:h-12 rounded-xl sm:rounded-2xl font-bold text-sm sm:text-lg md:text-xl cursor-pointer transition-all ${
            mode === 'quiz'
              ? 'bg-gradient-to-b from-[#67DAFF] to-[#2BB2EA] text-white shadow-[0_3px_0_#1382B5]'
              : 'text-[#4C6E8C] hover:bg-[#EAF6FF]'
          }`}
        >
          <Ear className="w-4 h-4 sm:w-6 sm:h-6 shrink-0" />
          <span>找找趣</span>
        </button>
      </div>

      {/* Top-Right: Extra-Large Replay Speaker + Star Counter + Mute */}
      <div className="flex items-center gap-1.5 sm:gap-3">
        <button
          type="button"
          onClick={onReplayAudio}
          aria-label="重聽一次"
          className="flex items-center justify-center gap-1.5 sm:gap-2 h-12 sm:h-15 px-3 sm:px-5 rounded-full bg-gradient-to-b from-[#FFA94D] to-[#FF7E26] border-[3px] sm:border-[4px] border-[#FFE4C4] text-white font-bold shadow-[0_5px_0_#CC5500,0_10px_18px_rgba(24,52,82,0.16)] cursor-pointer transition-transform hover:scale-105 active:scale-92"
        >
          <Volume2 className="w-6 h-6 sm:w-8 sm:h-8 stroke-[2.7] shrink-0" />
          <span className="hidden md:inline text-lg lg:text-xl leading-none">重聽一次</span>
        </button>

        <StarCounterControl
          stars={stars}
          starPopKey={starPopKey}
          onResetStars={onResetStars}
        />

        <button
          type="button"
          onClick={onToggleMute}
          aria-label={muted ? '開啟聲音' : '靜音'}
          className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/92 border-[3px] border-white text-[#4A6B8A] shadow-[0_4px_0_#BDD9EE] cursor-pointer transition-transform active:scale-90 hover:scale-105"
        >
          {muted ? <VolumeX className="w-5 h-5 sm:w-6 sm:h-6 text-[#FF5C82]" /> : <Volume2 className="w-5 h-5 sm:w-6 sm:h-6 text-[#2596D1]" />}
        </button>
      </div>
    </header>
  );
};
