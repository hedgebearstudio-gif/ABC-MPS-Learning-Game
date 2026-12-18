import { useEffect, useState } from 'react';

export type LayoutOrientation = 'horizontal' | 'vertical';

export interface ViewportLayout {
  width: number;
  height: number;
  isPortrait: boolean;
  isCompactHeight: boolean;
  /** 首頁主題卡片排列方向：窄螢幕直向改為垂直，寬螢幕/橫向維持水平 */
  homeDirection: LayoutOrientation;
  /** 點點樂圓形按鈕的動態欄數（3 / 4 / 6 欄） */
  exploreCols: number;
  /** 點點樂每顆圓形按鈕的最佳像素直徑，保證不捲動、不裁切 */
  exploreButtonSize: number;
  /** 點點樂按鈕間距 */
  exploreGap: number;
  /** 找找趣（Quiz）選項按鈕數量：依螢幕寬度/高度動態調整（2 / 3 / 4 顆） */
  quizOptionCount: 2 | 3 | 4;
  /** 找找趣（Quiz）選項按鈕排列方向：窄螢幕或直向改垂直，寬螢幕橫向採水平 */
  quizDirection: LayoutOrientation;
}

function computeViewportLayout(width: number, height: number): ViewportLayout {
  const isPortrait = height > width;
  const aspect = width / Math.max(1, height);
  const isCompactHeight = height < 540;

  // 1. 首頁卡片排列方向
  const homeDirection: LayoutOrientation = width < 640 && isPortrait ? 'vertical' : 'horizontal';

  // 2. 點點樂（12 顆圓形按鈕）動態欄數與精準直徑
  let exploreCols: number;
  if (width < 560) {
    // 手機直向：3 欄 x 4 列
    exploreCols = 3;
  } else if (isPortrait && width < 960) {
    // 平板直向：3 欄 x 4 列
    exploreCols = 3;
  } else if (isCompactHeight || aspect > 2.05) {
    // 手機橫向或超寬螢幕：6 欄 x 2 列
    exploreCols = 6;
  } else {
    // iPad 橫向與一般電腦：4 欄 x 3 列
    exploreCols = 4;
  }

  const exploreRows = Math.ceil(12 / exploreCols);
  const topNavReserve = isCompactHeight ? 68 : 88;
  const exploreGap = width < 560 || isCompactHeight ? 12 : width < 960 ? 18 : 24;
  const padX = width < 560 ? 24 : 56;
  const padY = isCompactHeight ? 18 : 30;

  const usableW = Math.min(width - padX, 1140);
  const usableH = Math.max(180, height - topNavReserve - padY);

  const maxWPerBtn = (usableW - exploreGap * (exploreCols - 1)) / exploreCols;
  const maxHPerBtn = (usableH - exploreGap * (exploreRows - 1)) / exploreRows;
  const exploreButtonSize = Math.max(72, Math.min(198, Math.floor(Math.min(maxWPerBtn, maxHPerBtn))));

  // 3. 找找趣（Quiz）依螢幕寬度自動決定「按鈕數量」與「水平／垂直排列」
  let quizOptionCount: 2 | 3 | 4;
  let quizDirection: LayoutOrientation;

  if (width < 640) {
    if (isPortrait) {
      // 直向窄手機：垂直排列；較短螢幕顯示 2 顆超大卡片，較高螢幕顯示 3 顆
      quizDirection = 'vertical';
      quizOptionCount = height < 640 ? 2 : 3;
    } else {
      // 橫向小手機：水平排列 2 顆或 3 顆
      quizDirection = 'horizontal';
      quizOptionCount = width < 540 ? 2 : 3;
    }
  } else if (isPortrait) {
    // 平板直向：垂直排列 3 顆超大橫式卡片
    quizDirection = 'vertical';
    quizOptionCount = 3;
  } else if (width >= 1280 && height >= 640) {
    // 寬螢幕桌機／大平板：水平排列 4 顆大卡片
    quizDirection = 'horizontal';
    quizOptionCount = 4;
  } else {
    // iPad 橫向與中型橫向螢幕：水平排列 3 顆大卡片
    quizDirection = 'horizontal';
    quizOptionCount = 3;
  }

  return {
    width,
    height,
    isPortrait,
    isCompactHeight,
    homeDirection,
    exploreCols,
    exploreButtonSize,
    exploreGap,
    quizOptionCount,
    quizDirection,
  };
}

export interface ExploreGridSpec {
  cols: number;
  buttonSize: number;
  gap: number;
}

/**
 * 依據當前頁面的按鈕數量（如 A–I 9 顆、S–Z 8 顆、ㄅㄆㄇ 12 顆）與螢幕實際寬高，
 * 自動挑選能讓圓形按鈕「最大、最不擁擠、完全不捲動」的最佳欄數與像素直徑。
 */
export function computeExploreGrid(
  itemCount: number,
  hasPager: boolean,
  width: number,
  height: number
): ExploreGridSpec {
  const isCompactHeight = height < 540;
  const topNavReserve = isCompactHeight ? 66 : 86;
  const bottomPagerReserve = hasPager ? (isCompactHeight ? 54 : 74) : 14;
  const sideArrowsReserve = hasPager ? (width < 640 ? 24 : 156) : width < 560 ? 24 : 56;
  const gap = width < 560 || isCompactHeight ? 12 : width < 960 ? 18 : 24;

  const usableW = Math.min(Math.max(240, width - sideArrowsReserve), 1120);
  const usableH = Math.max(170, height - topNavReserve - bottomPagerReserve - 16);

  const candidateCols =
    itemCount <= 9 ? [3, 4, 5] : [3, 4, 6];

  let bestCols = candidateCols[0];
  let bestSize = 0;

  for (const cols of candidateCols) {
    const rows = Math.ceil(itemCount / cols);
    const maxW = (usableW - gap * (cols - 1)) / cols;
    const maxH = (usableH - gap * (rows - 1)) / rows;
    const size = Math.min(maxW, maxH);
    if (size > bestSize) {
      bestSize = size;
      bestCols = cols;
    }
  }

  const buttonSize = Math.max(72, Math.min(204, Math.floor(bestSize)));
  return { cols: bestCols, buttonSize, gap };
}

export function useViewportLayout(): ViewportLayout {
  const [layout, setLayout] = useState<ViewportLayout>(() => {
    if (typeof window === 'undefined') {
      return computeViewportLayout(1024, 768);
    }
    return computeViewportLayout(window.innerWidth, window.innerHeight);
  });

  useEffect(() => {
    const update = () => {
      setLayout(computeViewportLayout(window.innerWidth, window.innerHeight));
    };
    window.addEventListener('resize', update);
    window.addEventListener('orientationchange', update);
    return () => {
      window.removeEventListener('resize', update);
      window.removeEventListener('orientationchange', update);
    };
  }, []);

  return layout;
}
