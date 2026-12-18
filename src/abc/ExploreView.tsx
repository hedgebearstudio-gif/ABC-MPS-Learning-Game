import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ITEMS_BY_TOPIC, type LearningItem, type TopicId } from '../data/learningConfig';
import { LetterButton } from './LetterButton';
import { WordPopupStage } from './WordPopupStage';
import { computeExploreGrid, useViewportLayout } from './useViewportLayout';
import type { ToddlerSoundEngine } from './soundEngine';

interface ExploreViewProps {
  topic: TopicId;
  sound: ToddlerSoundEngine;
  onRegisterReplay: (fn: () => void) => void;
}

interface StorybookPage {
  label: string;
  items: LearningItem[];
  accentTop: string;
  accentBottom: string;
  accentShadow: string;
}

function buildTopicPages(topic: TopicId, items: LearningItem[]): StorybookPage[] {
  if (topic === 'abc' && items.length === 26) {
    return [
      {
        label: 'A – I',
        items: items.slice(0, 9),
        accentTop: '#FF85A1',
        accentBottom: '#FF5C82',
        accentShadow: '#D63861',
      },
      {
        label: 'J – R',
        items: items.slice(9, 18),
        accentTop: '#FFD95A',
        accentBottom: '#FFB830',
        accentShadow: '#D9860B',
      },
      {
        label: 'S – Z',
        items: items.slice(18, 26),
        accentTop: '#67DAFF',
        accentBottom: '#35B8EB',
        accentShadow: '#1687B8',
      },
    ];
  }

  return [
    {
      label: topic.toUpperCase(),
      items,
      accentTop: '#FF85A1',
      accentBottom: '#FF5C82',
      accentShadow: '#D63861',
    },
  ];
}

export const ExploreView: React.FC<ExploreViewProps> = ({
  topic,
  sound,
  onRegisterReplay,
}) => {
  const allItems = ITEMS_BY_TOPIC[topic];
  const pages = useMemo(() => buildTopicPages(topic, allItems), [topic, allItems]);
  const hasPager = pages.length > 1;

  const [pageIdx, setPageIdx] = useState(0);
  const currentPage = pages[Math.min(pageIdx, pages.length - 1)] ?? pages[0];

  const { width, height } = useViewportLayout();
  const { cols, buttonSize, gap } = computeExploreGrid(
    currentPage.items.length,
    hasPager,
    width,
    height
  );

  const [activeId, setActiveId] = useState<string | null>(null);
  const [stageItem, setStageItem] = useState<LearningItem | null>(null);
  const [closingStage, setClosingStage] = useState(false);

  const lockedRef = useRef(false);
  const lastItemRef = useRef<LearningItem | null>(null);
  const timersRef = useRef<number[]>([]);
  const touchStartXRef = useRef<number | null>(null);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  // Reset cleanly whenever topic changes or unmounts
  useEffect(() => {
    clearTimers();
    lockedRef.current = false;
    lastItemRef.current = null;
    setPageIdx(0);
    setActiveId(null);
    setStageItem(null);
    setClosingStage(false);
    return () => {
      clearTimers();
    };
  }, [topic, clearTimers]);

  const goToPage = useCallback(
    (nextIndex: number) => {
      if (!hasPager) return;
      const wrapped = (nextIndex + pages.length) % pages.length;
      if (wrapped === pageIdx) return;

      sound.stopAll();
      clearTimers();
      lockedRef.current = false;
      setActiveId(null);
      setStageItem(null);
      setClosingStage(false);
      setPageIdx(wrapped);
      sound.playPageFlip();
    },
    [hasPager, pages.length, pageIdx, sound, clearTimers]
  );

  const handleSelectItem = useCallback(
    (item: LearningItem) => {
      if (lockedRef.current) return;
      lockedRef.current = true;
      lastItemRef.current = item;
      clearTimers();

      const itemIndex = Math.max(0, allItems.findIndex((entry) => entry.id === item.id));
      setActiveId(item.id);
      setClosingStage(false);

      let revealed = false;
      const revealWord = () => {
        if (revealed) return;
        revealed = true;
        setStageItem(item);
        sound.playWordPopAndFoley(item.illustrationId);

        const closeTimer = window.setTimeout(() => {
          setClosingStage(true);
          sound.playSoftRetract();

          const finishTimer = window.setTimeout(() => {
            setStageItem(null);
            setClosingStage(false);
            setActiveId(null);
            lockedRef.current = false;
          }, 420);
          timersRef.current.push(finishTimer);
        }, 2550);
        timersRef.current.push(closeTimer);
      };

      // 先同步觸發 Web Speech API，確保 iPad Safari 完整解鎖語音播放
      void sound.playExploreItem(item, revealWord);
      sound.playButtonBoing(itemIndex);

      // 保底：確保單字卡片一定會彈出
      const fallbackReveal = window.setTimeout(revealWord, 2200);
      timersRef.current.push(fallbackReveal);
    },
    [clearTimers, allItems, sound]
  );

  // Register replay action for the top-right big speaker button
  useEffect(() => {
    onRegisterReplay(() => {
      const target = lastItemRef.current ?? currentPage.items[0];
      if (!target) return;
      if (lockedRef.current) {
        sound.stopAll();
        clearTimers();
        lockedRef.current = false;
        setStageItem(null);
        setClosingStage(false);
        setActiveId(null);
      }
      handleSelectItem(target);
    });
  }, [onRegisterReplay, currentPage.items, sound, clearTimers, handleSelectItem]);

  // Keyboard shortcut A–Z (automatically jumps to that letter's storybook page)
  useEffect(() => {
    if (topic !== 'abc') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        goToPage(pageIdx - 1);
        return;
      }
      if (e.key === 'ArrowRight') {
        goToPage(pageIdx + 1);
        return;
      }
      const key = e.key.toUpperCase();
      const targetPageIdx = pages.findIndex((p) => p.items.some((it) => it.upper === key));
      if (targetPageIdx === -1) return;
      const matched = pages[targetPageIdx].items.find((it) => it.upper === key);
      if (!matched) return;
      if (targetPageIdx !== pageIdx) {
        setPageIdx(targetPageIdx);
      }
      handleSelectItem(matched);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [topic, pages, pageIdx, goToPage, handleSelectItem]);

  // Touch swipe left/right to flip pages smoothly on iPad/phone
  const handleTouchStart = (e: React.TouchEvent) => {
    if (!hasPager || lockedRef.current) return;
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!hasPager || lockedRef.current || touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const deltaX = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(deltaX) > 54) {
      goToPage(deltaX < 0 ? pageIdx + 1 : pageIdx - 1);
    }
  };

  const rowMaxWidth = cols * buttonSize + (cols - 1) * gap;

  return (
    <>
      <main
        className="relative z-10 flex-1 min-h-0 w-full flex flex-col items-center justify-between px-2.5 sm:px-5 pb-2.5 sm:pb-4 pt-1"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Center Stage: Side Arrows (when paged) + Perfectly Centered Button Rows */}
        <div className="flex-1 min-h-0 w-full flex items-center justify-center gap-2 sm:gap-4">
          {hasPager && (
            <button
              type="button"
              onClick={() => goToPage(pageIdx - 1)}
              aria-label="上一頁字母"
              className="hidden sm:flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-full bg-white/95 border-[4px] border-[#BAE6FD] text-[#0284C7] shadow-[0_6px_0_#7DD3FC,0_10px_20px_rgba(24,52,82,0.16)] cursor-pointer transition-transform hover:scale-108 active:scale-90 shrink-0"
            >
              <ChevronLeft className="w-9 h-9 stroke-[3]" />
            </button>
          )}

          <div
            className="flex flex-wrap items-center justify-center"
            style={{
              maxWidth: `${rowMaxWidth}px`,
              gap: `${gap}px`,
            }}
            role="group"
            aria-label={`點點樂按鈕區 ${currentPage.label}`}
          >
            {currentPage.items.map((item) => (
              <LetterButton
                key={item.id}
                item={item}
                sizePx={buttonSize}
                isActive={activeId === item.id}
                isDimmed={activeId !== null && activeId !== item.id}
                disabled={activeId !== null}
                onSelect={handleSelectItem}
              />
            ))}
          </div>

          {hasPager && (
            <button
              type="button"
              onClick={() => goToPage(pageIdx + 1)}
              aria-label="下一頁字母"
              className="hidden sm:flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-full bg-white/95 border-[4px] border-[#BAE6FD] text-[#0284C7] shadow-[0_6px_0_#7DD3FC,0_10px_20px_rgba(24,52,82,0.16)] cursor-pointer transition-transform hover:scale-108 active:scale-90 shrink-0"
            >
              <ChevronRight className="w-9 h-9 stroke-[3]" />
            </button>
          )}
        </div>

        {/* Bottom Storybook Page Selector (A–I / J–R / S–Z) */}
        {hasPager && (
          <nav
            aria-label="字母分頁切換"
            className="shrink-0 flex items-center justify-center gap-2 sm:gap-3.5 pt-1.5"
          >
            <button
              type="button"
              onClick={() => goToPage(pageIdx - 1)}
              aria-label="上一頁"
              className="flex sm:hidden items-center justify-center w-11 h-11 rounded-full bg-white/95 border-[3px] border-[#BAE6FD] text-[#0284C7] shadow-[0_4px_0_#7DD3FC] cursor-pointer active:scale-90"
            >
              <ChevronLeft className="w-6 h-6 stroke-[3]" />
            </button>

            {pages.map((page, idx) => {
              const isSelected = idx === pageIdx;
              return (
                <button
                  key={page.label}
                  type="button"
                  onClick={() => goToPage(idx)}
                  aria-current={isSelected ? 'page' : undefined}
                  className={`font-storybook font-bold rounded-full border-[4px] px-4 sm:px-6 h-11 sm:h-13 text-base sm:text-xl cursor-pointer transition-all duration-200 ${
                    isSelected
                      ? 'text-white scale-105'
                      : 'bg-white/90 border-white text-[#4A6B8A] shadow-[0_4px_0_#C2DDF0] hover:scale-103 active:scale-95'
                  }`}
                  style={
                    isSelected
                      ? {
                          background: `linear-gradient(180deg, ${page.accentTop}, ${page.accentBottom})`,
                          borderColor: '#FFFFFF',
                          boxShadow: `0 5px 0 ${page.accentShadow}, 0 8px 16px rgba(24,52,82,0.18)`,
                        }
                      : undefined
                  }
                >
                  {page.label}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => goToPage(pageIdx + 1)}
              aria-label="下一頁"
              className="flex sm:hidden items-center justify-center w-11 h-11 rounded-full bg-white/95 border-[3px] border-[#BAE6FD] text-[#0284C7] shadow-[0_4px_0_#7DD3FC] cursor-pointer active:scale-90"
            >
              <ChevronRight className="w-6 h-6 stroke-[3]" />
            </button>
          </nav>
        )}
      </main>

      {stageItem && <WordPopupStage item={stageItem} closing={closingStage} />}
    </>
  );
};
