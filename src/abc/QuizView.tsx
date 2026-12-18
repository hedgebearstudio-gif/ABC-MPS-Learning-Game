import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Volume2 } from 'lucide-react';
import { ITEMS_BY_TOPIC, type LearningItem, type TopicId } from '../data/learningConfig';
import { ItemIllustration } from './Illustrations';
import { useViewportLayout } from './useViewportLayout';
import type { ToddlerSoundEngine } from './soundEngine';

interface QuizViewProps {
  topic: TopicId;
  sound: ToddlerSoundEngine;
  onEarnStar: () => void;
  onRegisterReplay: (fn: () => void) => void;
}

interface QuizRound {
  roundId: number;
  target: LearningItem;
  options: LearningItem[];
}

const BOOM_PUFFS = [
  { bx: '-96px', by: '-78px', color: '#FFB703', size: 42, shape: 'cloud', delay: '180ms' },
  { bx: '98px', by: '-74px', color: '#FF6B8B', size: 40, shape: 'cloud', delay: '195ms' },
  { bx: '-105px', by: '42px', color: '#FFE066', size: 36, shape: 'cloud', delay: '210ms' },
  { bx: '104px', by: '46px', color: '#FFA94D', size: 38, shape: 'cloud', delay: '200ms' },
  { bx: '0px', by: '-112px', color: '#FFFFFF', size: 44, shape: 'cloud', delay: '190ms' },
  { bx: '-62px', by: '-104px', color: '#FF9E64', size: 28, shape: 'star', delay: '205ms' },
  { bx: '68px', by: '-102px', color: '#FFD166', size: 28, shape: 'star', delay: '215ms' },
  { bx: '-70px', by: '92px', color: '#4CC9F0', size: 26, shape: 'star', delay: '220ms' },
  { bx: '72px', by: '90px', color: '#C084FC', size: 26, shape: 'star', delay: '210ms' },
];

const WIN_CONFETTI = [
  { tx: '-320px', ty: '-220px', rot: '-260deg', color: '#FF6B8B', shape: 'star', delay: '0ms' },
  { tx: '-240px', ty: '-280px', rot: '210deg', color: '#FFD166', shape: 'circle', delay: '40ms' },
  { tx: '-130px', ty: '-310px', rot: '-180deg', color: '#4CC9F0', shape: 'ribbon', delay: '20ms' },
  { tx: '-20px', ty: '-320px', rot: '250deg', color: '#56CC9D', shape: 'star', delay: '50ms' },
  { tx: '120px', ty: '-300px', rot: '-210deg', color: '#FF9E64', shape: 'ribbon', delay: '15ms' },
  { tx: '240px', ty: '-260px', rot: '230deg', color: '#C084FC', shape: 'star', delay: '35ms' },
  { tx: '330px', ty: '-190px', rot: '-195deg', color: '#FFE066', shape: 'circle', delay: '60ms' },
  { tx: '-350px', ty: '-40px', rot: '185deg', color: '#56CC9D', shape: 'ribbon', delay: '30ms' },
  { tx: '350px', ty: '-35px', rot: '-200deg', color: '#FF6B8B', shape: 'star', delay: '45ms' },
  { tx: '-290px', ty: '150px', rot: '-160deg', color: '#4CC9F0', shape: 'circle', delay: '55ms' },
  { tx: '290px', ty: '155px', rot: '175deg', color: '#FFD166', shape: 'ribbon', delay: '25ms' },
  { tx: '-160px', ty: '240px', rot: '220deg', color: '#C084FC', shape: 'star', delay: '40ms' },
  { tx: '160px', ty: '240px', rot: '-230deg', color: '#FF9E64', shape: 'circle', delay: '50ms' },
  { tx: '0px', ty: '260px', rot: '190deg', color: '#FF6B8B', shape: 'star', delay: '30ms' },
];

function buildNextRound(
  items: LearningItem[],
  prevTargetId: string | null,
  roundId: number,
  optionCount: number
): QuizRound {
  const candidates = items.filter((it) => it.id !== prevTargetId);
  const pool = candidates.length > 0 ? candidates : items;
  const target = pool[Math.floor(Math.random() * pool.length)];

  const distractors = items
    .filter((it) => it.id !== target.id)
    .sort(() => Math.random() - 0.5)
    .slice(0, Math.max(1, optionCount - 1));

  const options = [target, ...distractors].sort(() => Math.random() - 0.5);
  return { roundId, target, options };
}

function resizeRoundOptions(
  current: QuizRound,
  items: LearningItem[],
  desiredCount: number
): QuizRound {
  if (current.options.length === desiredCount) return current;
  const target = current.target;
  const existingDistractors = current.options.filter((opt) => opt.id !== target.id);

  if (current.options.length > desiredCount) {
    const keptDistractors = existingDistractors.slice(0, Math.max(1, desiredCount - 1));
    const keptIds = new Set([target.id, ...keptDistractors.map((d) => d.id)]);
    return {
      ...current,
      options: current.options.filter((opt) => keptIds.has(opt.id)),
    };
  }

  const usedIds = new Set(current.options.map((opt) => opt.id));
  const extraNeeded = desiredCount - current.options.length;
  const extras = items
    .filter((it) => !usedIds.has(it.id))
    .sort(() => Math.random() - 0.5)
    .slice(0, extraNeeded);

  return {
    ...current,
    options: [...current.options, ...extras],
  };
}

export const QuizView: React.FC<QuizViewProps> = ({
  topic,
  sound,
  onEarnStar,
  onRegisterReplay,
}) => {
  const items = ITEMS_BY_TOPIC[topic];
  const { quizOptionCount, quizDirection, isCompactHeight } = useViewportLayout();
  const optionCountRef = useRef(quizOptionCount);
  optionCountRef.current = quizOptionCount;

  const roundCounterRef = useRef(1);
  const timersRef = useRef<number[]>([]);

  const [round, setRound] = useState<QuizRound>(() =>
    buildNextRound(items, null, 1, quizOptionCount)
  );
  const [solved, setSolved] = useState(false);
  const [explodingId, setExplodingId] = useState<string | null>(null);
  const [recoveringId, setRecoveringId] = useState<string | null>(null);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  // Start a fresh round whenever topic changes
  useEffect(() => {
    clearTimers();
    roundCounterRef.current += 1;
    const fresh = buildNextRound(
      ITEMS_BY_TOPIC[topic],
      null,
      roundCounterRef.current,
      optionCountRef.current
    );
    setRound(fresh);
    setSolved(false);
    setExplodingId(null);
    setRecoveringId(null);

    const speakTimer = window.setTimeout(() => {
      void sound.playQuizQuestion(fresh.target);
    }, 180);
    timersRef.current.push(speakTimer);

    return () => {
      clearTimers();
    };
  }, [topic, sound, clearTimers]);

  // Smoothly adapt option count when user resizes window or rotates tablet/phone
  useEffect(() => {
    setRound((prev) => resizeRoundOptions(prev, items, quizOptionCount));
  }, [quizOptionCount, items]);

  // Register replay action for the top-right extra-large speaker button
  useEffect(() => {
    onRegisterReplay(() => {
      void sound.playQuizQuestion(round.target);
    });
  }, [onRegisterReplay, sound, round.target]);

  const handleSelectOption = (option: LearningItem) => {
    if (solved || explodingId === option.id) return;

    if (option.id === round.target.id) {
      // ===== 答對：彩帶 + 輕快慶祝音效 + 稱讚語音 + 收集 1 顆星星 =====
      clearTimers();
      setSolved(true);
      setExplodingId(null);
      setRecoveringId(null);

      // 同步呼叫語音與音效（iPad Safari 友好）
      void sound.playPraise(round.target);
      sound.playCorrectFanfare();
      onEarnStar();

      const nextTimer = window.setTimeout(() => {
        roundCounterRef.current += 1;
        const nextRound = buildNextRound(
          items,
          round.target.id,
          roundCounterRef.current,
          optionCountRef.current
        );
        setRound(nextRound);
        setSolved(false);
        setExplodingId(null);
        setRecoveringId(null);
        void sound.playQuizQuestion(nextRound.target);
      }, 2250);
      timersRef.current.push(nextTimer);
    } else {
      // ===== 答錯：不扣分、無紅叉，劇烈搖晃並卡通爆炸，接著彈回繼續選 =====
      setRecoveringId(null);
      setExplodingId(option.id);
      sound.playCartoonBoom();

      const recoverTimer = window.setTimeout(() => {
        setExplodingId((curr) => (curr === option.id ? null : curr));
        setRecoveringId(option.id);

        const clearRecover = window.setTimeout(() => {
          setRecoveringId((curr) => (curr === option.id ? null : curr));
        }, 460);
        timersRef.current.push(clearRecover);
      }, 860);
      timersRef.current.push(recoverTimer);
    }
  };

  const isVertical = quizDirection === 'vertical';
  const gridContainerStyle: React.CSSProperties = isVertical
    ? { gridTemplateColumns: '1fr', gridTemplateRows: `repeat(${round.options.length}, minmax(0, 1fr))` }
    : { gridTemplateColumns: `repeat(${round.options.length}, minmax(0, 1fr))` };

  return (
    <main className="relative z-10 flex-1 min-h-0 w-full flex flex-col items-center justify-between px-3 sm:px-7 md:px-10 pb-4 pt-1 sm:pt-2">
      {/* Friendly Audio Prompt Bubble (tappable to replay) */}
      <div className="shrink-0 flex items-center justify-center my-0.5 sm:my-1">
        <button
          type="button"
          onClick={() => void sound.playQuizQuestion(round.target)}
          className="flex items-center gap-2.5 sm:gap-3 px-5 sm:px-8 py-2 sm:py-3 rounded-full bg-white/95 border-[4px] border-[#A7E6FF] shadow-[0_5px_0_#6ECBF2,0_10px_20px_rgba(24,52,82,0.14)] cursor-pointer transition-transform hover:scale-103 active:scale-95"
        >
          <span className="flex items-center justify-center w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-gradient-to-b from-[#67DAFF] to-[#29B0E8] text-white shadow-inner shrink-0">
            <Volume2 className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.6]" />
          </span>
          <span
            className="font-storybook font-bold text-[#2E5475] tracking-wide leading-none"
            style={{ fontSize: 'clamp(1.1rem, 2.5vw, 1.9rem)' }}
          >
            聽聽看！哪一個是正確的呢？
          </span>
        </button>
      </div>

      {/* RWD Giant Picture + Word Option Cards (Dynamic 2/3/4 count & Horizontal/Vertical layout) */}
      <div
        className={`flex-1 min-h-0 w-full flex items-center justify-center py-2 ${
          isVertical ? 'max-w-xl' : round.options.length === 4 ? 'max-w-6xl' : 'max-w-5xl'
        }`}
      >
        <div
          key={round.roundId}
          className={`w-full grid items-stretch ${
            isVertical
              ? 'h-full gap-3.5 sm:gap-5'
              : round.options.length === 4
                ? 'gap-4 md:gap-6'
                : 'gap-3.5 sm:gap-6 md:gap-8'
          }`}
          style={gridContainerStyle}
          role="group"
          aria-label="找找趣選項按鈕"
        >
          {round.options.map((option, idx) => {
            const isTarget = option.id === round.target.id;
            const isExploding = explodingId === option.id;
            const isRecovering = recoveringId === option.id;
            const isWinner = solved && isTarget;
            const isLoserAfterWin = solved && !isTarget;

            return (
              <div key={option.id} className="relative flex items-center justify-center min-h-0">
                {/* Cartoon Explosion Burst Layer when wrong option booms */}
                {isExploding && (
                  <div className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center overflow-visible">
                    <div
                      className="animate-boom-ring w-36 h-36 sm:w-48 sm:h-48 rounded-full border-[10px] border-[#FFB703] bg-[#FFF0A6]/70"
                      style={{ animationDelay: '220ms' }}
                    />
                    {BOOM_PUFFS.map((p, pIdx) => (
                      <div
                        key={pIdx}
                        className="animate-boom-puff absolute"
                        style={
                          {
                            '--bx': p.bx,
                            '--by': p.by,
                            animationDelay: p.delay,
                          } as React.CSSProperties
                        }
                      >
                        {p.shape === 'star' ? (
                          <svg viewBox="0 0 32 32" style={{ width: p.size, height: p.size }}>
                            <path
                              d="M16 2 L19.8 11.2 L29.6 12.2 L22.2 18.8 L24.4 28.4 L16 23.4 L7.6 28.4 L9.8 18.8 L2.4 12.2 L12.2 11.2 Z"
                              fill={p.color}
                              stroke="#FFFFFF"
                              strokeWidth="2.5"
                              strokeLinejoin="round"
                            />
                          </svg>
                        ) : (
                          <div
                            className="rounded-full border-[3px] border-white shadow-sm"
                            style={{
                              width: p.size,
                              height: p.size,
                              backgroundColor: p.color,
                            }}
                          />
                        )}
                      </div>
                    ))}
                    <span
                      className="animate-boom-ring absolute font-storybook font-bold text-3xl sm:text-4xl text-[#FF5C00] drop-shadow-[0_3px_0_#FFFFFF]"
                      style={{ animationDelay: '240ms' }}
                    >
                      砰！
                    </span>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => handleSelectOption(option)}
                  disabled={solved}
                  aria-label={`${option.symbol} ${option.word}`}
                  className={`relative w-full h-full flex items-center rounded-[2rem] sm:rounded-[2.6rem] md:rounded-[3rem] bg-white/96 border-[5px] sm:border-[6px] cursor-pointer transition-all duration-300 focus-visible:outline-4 focus-visible:outline-white ${
                    isVertical
                      ? 'flex-row justify-around gap-4 px-5 py-3 sm:px-8 sm:py-4'
                      : 'flex-col justify-between px-3 py-3.5 sm:px-5 sm:py-6'
                  } ${
                    isExploding
                      ? 'animate-wrong-boom pointer-events-none'
                      : isRecovering
                        ? 'animate-card-recover'
                        : isWinner
                          ? 'z-20 scale-[1.06] ring-8 ring-[#FFD94A]/80'
                          : isLoserAfterWin
                            ? 'scale-[0.88] opacity-35'
                            : 'hover:scale-[1.03] active:scale-[0.94]'
                  }`}
                  style={{
                    borderColor: isWinner ? '#FFD43B' : option.theme.bgTop,
                    boxShadow: isWinner
                      ? '0 12px 0 #E5A910, 0 22px 40px rgba(245, 180, 12, 0.38)'
                      : `0 10px 0 ${option.theme.shadow}99, 0 16px 26px rgba(24, 52, 82, 0.16)`,
                    minHeight: isVertical
                      ? undefined
                      : isCompactHeight
                        ? 'min(52dvh, 210px)'
                        : 'min(48dvh, 330px)',
                    animationDelay: isExploding || isRecovering ? '0ms' : `${idx * 0.12}s`,
                  }}
                >
                  {/* Top cute color strip */}
                  <div
                    className="pointer-events-none absolute top-2.5 left-7 right-7 h-2.5 sm:h-3 rounded-full opacity-45"
                    style={{ backgroundColor: option.theme.highlight }}
                  />

                  {/* Big Illustration */}
                  <div
                    className={`flex items-center justify-center ${
                      isVertical ? 'shrink-0' : 'flex-1 w-full mt-1'
                    }`}
                  >
                    <ItemIllustration
                      id={option.illustrationId}
                      customImageUrl={option.customImageUrl}
                      alt={option.word}
                      animated={isWinner}
                      className={
                        isVertical
                          ? 'w-24 h-24 sm:w-32 sm:h-32'
                          : isCompactHeight
                            ? 'w-20 h-20 sm:w-24 sm:h-24'
                            : round.options.length === 4
                              ? 'w-28 h-28 md:w-36 md:h-36'
                              : 'w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44'
                      }
                    />
                  </div>

                  {/* Big Symbol + Word Label */}
                  <div
                    className={`flex flex-col ${
                      isVertical ? 'items-start flex-1' : 'items-center w-full mt-1.5'
                    }`}
                  >
                    <div
                      className="font-storybook font-bold leading-none tracking-tight flex items-baseline justify-center gap-1"
                      style={{
                        color: option.theme.wordAccent,
                        fontSize: isVertical
                          ? 'clamp(2.2rem, 8vw, 3.6rem)'
                          : 'clamp(1.9rem, min(4.5vw, 6.6dvh), 3.5rem)',
                      }}
                    >
                      {option.upper && option.lower ? (
                        <>
                          <span>{option.upper}</span>
                          <span style={{ fontSize: '0.86em' }}>{option.lower}</span>
                        </>
                      ) : (
                        <span>{option.symbol}</span>
                      )}
                    </div>

                    <div
                      className={`mt-1 font-bold text-[#493D43] leading-tight ${
                        isVertical ? 'text-left' : 'text-center'
                      }`}
                      style={{
                        fontSize: isVertical
                          ? 'clamp(1.15rem, 4.2vw, 1.75rem)'
                          : 'clamp(1rem, 2vw, 1.6rem)',
                      }}
                    >
                      {option.word}
                      {option.topic === 'abc' && option.subLabel ? (
                        <span className="ml-1.5 text-[#7A6B72] text-[0.82em]">{option.subLabel}</span>
                      ) : null}
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Correct Celebration Confetti + Giant Gold Star */}
      {solved && (
        <div className="fixed inset-0 z-40 pointer-events-none flex items-center justify-center p-4">
          {WIN_CONFETTI.map((p, idx) => (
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
                <svg viewBox="0 0 32 32" className="w-9 h-9">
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
                  className="w-7 h-7 rounded-full border-[3px] border-white"
                  style={{ backgroundColor: p.color }}
                />
              ) : (
                <div
                  className="w-8 h-4 rounded-full border-2 border-white"
                  style={{ backgroundColor: p.color }}
                />
              )}
            </div>
          ))}

          <div className="animate-stage-in flex items-center gap-3 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-white/95 border-[6px] border-[#FFD94A] shadow-[0_12px_0_#E5A910,0_24px_48px_rgba(24,52,82,0.25)]">
            <svg viewBox="0 0 40 40" className="w-11 h-11 sm:w-14 sm:h-14 shrink-0" aria-hidden="true">
              <path
                d="M20 3 L24.8 13.4 L36.2 14.8 L27.8 22.8 L30 34.2 L20 28.6 L10 34.2 L12.2 22.8 L3.8 14.8 L15.2 13.4 Z"
                fill="#FFD43B"
                stroke="#D9860B"
                strokeWidth="3"
                strokeLinejoin="round"
              />
            </svg>
            <span className="font-storybook font-bold text-2xl sm:text-4xl text-[#D97706]">
              好棒！+1 顆星星！
            </span>
          </div>
        </div>
      )}
    </main>
  );
};
