export type TopicId = 'abc' | 'bpm';
export type GameMode = 'explore' | 'quiz';

export type IllustrationId =
  // ABC (A–L)
  | 'apple'
  | 'bag'
  | 'cake'
  | 'door'
  | 'elevator'
  | 'fan'
  | 'grape'
  | 'house'
  | 'ice'
  | 'jacket'
  | 'key'
  | 'lamp'
  | 'nail'
  | 'onion'
  | 'pig'
  | 'quilt'
  | 'rug'
  | 'train'
  | 'umbrella'
  | 'violin'
  | 'whale'
  | 'xylophone'
  | 'yogurt'
  | 'zip'
  // ㄅㄆㄇ
  | 'papa'
  | 'bubble'
  | 'cat'
  | 'plane'
  | 'elephant'
  | 'rabbit'
  | 'milk'
  | 'lion'
  | 'dog'
  | 'dino'
  | 'flower'
  | 'chick'
  // 學中文
  | 'sun'
  | 'moon'
  | 'water'
  | 'fire'
  | 'mountain'
  | 'tree'
  | 'fish'
  | 'bird'
  | 'car'
  | 'flowerPink'
  | 'star'
  | 'heart';

export interface CandyTheme {
  bgTop: string;
  bgBottom: string;
  shadow: string;
  border: string;
  highlight: string;
  wordAccent: string;
  cheek: string;
}

/**
 * ============================================================================
 * 🎤🎨 統一學習內容、語音 MP3 與自訂圖片設定陣列（Data Config）
 * ============================================================================
 * 未來如果想替換成自己錄製的真人 MP3 或自訂插畫 PNG/SVG：
 * 1. 把檔案放進 `/public/audio/...` 或 `/public/images/...`
 * 2. 在下方對應項目的 `customAudio` 填入路徑（優先於瀏覽器 Web Speech API）
 * 3. 在對應項目的 `customImageUrl` 填入圖片路徑（優先於內建動態 SVG 插畫）
 * ============================================================================
 */
export interface CustomAudioPaths {
  /** 點點樂完整朗讀音檔，例如 '/audio/abc/a-full.mp3' */
  exploreFull?: string;
  /** 聽音找找看題目音檔，例如 '/audio/abc/quiz-a.mp3' */
  quizQuestion?: string;
  /** 單獨單字發音，例如 '/audio/abc/apple.mp3' */
  wordOnly?: string;
}

export interface LearningItem {
  id: string;
  topic: TopicId;
  /** 圓形按鈕上顯示的主符號（如 Aa、ㄅ、日） */
  symbol: string;
  upper?: string;
  lower?: string;
  /** 彈出卡片的主單字（如 Apple、爸爸、太陽） */
  word: string;
  /** 彈出卡片的副標（如 蘋果、ㄅㄚˋ ㄅㄚ˙） */
  subLabel?: string;
  illustrationId: IllustrationId;
  /** 可選：填入自訂圖片 URL（如 '/images/apple.png'）即可取代內建 SVG */
  customImageUrl?: string;
  /** 可選：填入自訂真人錄音 MP3 路徑 */
  customAudio?: CustomAudioPaths;
  /** Web Speech API 探索模式朗讀設定 */
  exploreSpeech: {
    kind: 'abc' | 'zh';
    letterName: string;
    phonicsSound?: string;
    word: string;
    zhFollowUp?: string;
  };
  /** Web Speech API 聽音找找看題目設定 */
  quizPrompt: {
    /** 中文前導問句（預設「請問哪一個是」） */
    prefixZh: string;
    /** 目標發音（ABC 為英文字母名、注音為注音唸法、中文為中文字詞） */
    targetText: string;
    targetLang: 'en-US' | 'zh-TW';
    /** 可選的溫柔提示詞（例如 "Apple" / "爸爸"） */
    hintText?: string;
    hintLang?: 'en-US' | 'zh-TW';
  };
  theme: CandyTheme;
  faceVariant: 0 | 1 | 2 | 3;
  idleDelaySec: number;
}

export interface TopicMeta {
  id: TopicId;
  title: string;
  subtitle: string;
  theme: CandyTheme;
}

export const TOPICS: TopicMeta[] = [
  {
    id: 'abc',
    title: 'ABC',
    subtitle: '英文字母',
    theme: {
      bgTop: '#FF85A1',
      bgBottom: '#FF5C82',
      shadow: '#D63861',
      border: '#FFD6E0',
      highlight: '#FFB8C9',
      wordAccent: '#F43F5E',
      cheek: '#FF2E63',
    },
  },
  {
    id: 'bpm',
    title: 'ㄅㄆㄇ',
    subtitle: '快樂注音',
    theme: {
      bgTop: '#FFD95A',
      bgBottom: '#FFB830',
      shadow: '#D9860B',
      border: '#FFF1BD',
      highlight: '#FFEC9E',
      wordAccent: '#EA8C00',
      cheek: '#FF7B54',
    },
  },
];

// 12 種明亮柔和繪本糖果色盤（供三個主題循環使用）
const CANDY_PALETTE: CandyTheme[] = [
  { bgTop: '#FF85A1', bgBottom: '#FF5C82', shadow: '#D63861', border: '#FFD6E0', highlight: '#FFB8C9', wordAccent: '#F43F5E', cheek: '#FF2E63' },
  { bgTop: '#FFD95A', bgBottom: '#FFB830', shadow: '#D9860B', border: '#FFF1BD', highlight: '#FFEC9E', wordAccent: '#EA8C00', cheek: '#FF7B54' },
  { bgTop: '#67DAFF', bgBottom: '#35B8EB', shadow: '#1687B8', border: '#CFF3FF', highlight: '#A9EAFF', wordAccent: '#0EA5E9', cheek: '#FF7FA8' },
  { bgTop: '#6EE7B7', bgBottom: '#34C98E', shadow: '#189664', border: '#D1FAE5', highlight: '#A7F3D0', wordAccent: '#10B981', cheek: '#FF85A1' },
  { bgTop: '#FFA96B', bgBottom: '#FF7E3E', shadow: '#D45217', border: '#FFE1CC', highlight: '#FFC8A0', wordAccent: '#EA580C', cheek: '#FF477E' },
  { bgTop: '#5EEAD4', bgBottom: '#22C3B8', shadow: '#0E918C', border: '#CCFBF1', highlight: '#99F6E4', wordAccent: '#0D9488', cheek: '#FF7FA8' },
  { bgTop: '#C084FC', bgBottom: '#9B5DE5', shadow: '#7034B8', border: '#EEDBFF', highlight: '#D8B4FE', wordAccent: '#9333EA', cheek: '#FF70A6' },
  { bgTop: '#FF9482', bgBottom: '#F26457', shadow: '#C23930', border: '#FFDAD4', highlight: '#FFBBB0', wordAccent: '#E11D48', cheek: '#FF2E63' },
  { bgTop: '#7DD3FC', bgBottom: '#3B9DF8', shadow: '#1D6FC2', border: '#D6F0FF', highlight: '#BAE6FD', wordAccent: '#0284C7', cheek: '#FF85A1' },
  { bgTop: '#B5E86A', bgBottom: '#84CC32', shadow: '#589614', border: '#E5F9C7', highlight: '#D3F4A1', wordAccent: '#65A30D', cheek: '#FF7B54' },
  { bgTop: '#FDE047', bgBottom: '#F5B818', shadow: '#C78908', border: '#FEF5B8', highlight: '#FEF08A', wordAccent: '#CA8A04', cheek: '#FF758F' },
  { bgTop: '#F9A8D4', bgBottom: '#EC6BB2', shadow: '#BD3D85', border: '#FCE1F0', highlight: '#FBCFE8', wordAccent: '#DB2777', cheek: '#FF477E' },
];

export const ABC_ITEMS: LearningItem[] = [
  {
    id: 'abc-a',
    topic: 'abc',
    symbol: 'Aa',
    upper: 'A',
    lower: 'a',
    word: 'Apple',
    subLabel: '蘋果',
    illustrationId: 'apple',
    exploreSpeech: { kind: 'abc', letterName: 'A', phonicsSound: 'ah', word: 'Apple', zhFollowUp: '蘋果' },
    quizPrompt: { prefixZh: '請問哪一個是', targetText: 'A', targetLang: 'en-US', hintText: 'Apple', hintLang: 'en-US' },
    theme: CANDY_PALETTE[0],
    faceVariant: 0,
    idleDelaySec: 0,
  },
  {
    id: 'abc-b',
    topic: 'abc',
    symbol: 'Bb',
    upper: 'B',
    lower: 'b',
    word: 'Bag',
    subLabel: '包包',
    illustrationId: 'bag',
    exploreSpeech: { kind: 'abc', letterName: 'B', phonicsSound: 'buh', word: 'Bag', zhFollowUp: '包包' },
    quizPrompt: { prefixZh: '請問哪一個是', targetText: 'B', targetLang: 'en-US', hintText: 'Bag', hintLang: 'en-US' },
    theme: CANDY_PALETTE[1],
    faceVariant: 1,
    idleDelaySec: 0.25,
  },
  {
    id: 'abc-c',
    topic: 'abc',
    symbol: 'Cc',
    upper: 'C',
    lower: 'c',
    word: 'Cake',
    subLabel: '蛋糕',
    illustrationId: 'cake',
    exploreSpeech: { kind: 'abc', letterName: 'C', phonicsSound: 'kuh', word: 'Cake', zhFollowUp: '蛋糕' },
    quizPrompt: { prefixZh: '請問哪一個是', targetText: 'C', targetLang: 'en-US', hintText: 'Cake', hintLang: 'en-US' },
    theme: CANDY_PALETTE[2],
    faceVariant: 2,
    idleDelaySec: 0.5,
  },
  {
    id: 'abc-d',
    topic: 'abc',
    symbol: 'Dd',
    upper: 'D',
    lower: 'd',
    word: 'Door',
    subLabel: '門',
    illustrationId: 'door',
    exploreSpeech: { kind: 'abc', letterName: 'D', phonicsSound: 'duh', word: 'Door', zhFollowUp: '門' },
    quizPrompt: { prefixZh: '請問哪一個是', targetText: 'D', targetLang: 'en-US', hintText: 'Door', hintLang: 'en-US' },
    theme: CANDY_PALETTE[3],
    faceVariant: 3,
    idleDelaySec: 0.75,
  },
  {
    id: 'abc-e',
    topic: 'abc',
    symbol: 'Ee',
    upper: 'E',
    lower: 'e',
    word: 'Elevator',
    subLabel: '電梯',
    illustrationId: 'elevator',
    exploreSpeech: { kind: 'abc', letterName: 'E', phonicsSound: 'eh', word: 'Elevator', zhFollowUp: '電梯' },
    quizPrompt: { prefixZh: '請問哪一個是', targetText: 'E', targetLang: 'en-US', hintText: 'Elevator', hintLang: 'en-US' },
    theme: CANDY_PALETTE[4],
    faceVariant: 1,
    idleDelaySec: 0.35,
  },
  {
    id: 'abc-f',
    topic: 'abc',
    symbol: 'Ff',
    upper: 'F',
    lower: 'f',
    word: 'Fan',
    subLabel: '電扇',
    illustrationId: 'fan',
    exploreSpeech: { kind: 'abc', letterName: 'F', phonicsSound: 'fuh', word: 'Fan', zhFollowUp: '電扇' },
    quizPrompt: { prefixZh: '請問哪一個是', targetText: 'F', targetLang: 'en-US', hintText: 'Fan', hintLang: 'en-US' },
    theme: CANDY_PALETTE[5],
    faceVariant: 2,
    idleDelaySec: 0.6,
  },
  {
    id: 'abc-g',
    topic: 'abc',
    symbol: 'Gg',
    upper: 'G',
    lower: 'g',
    word: 'Grape',
    subLabel: '葡萄',
    illustrationId: 'grape',
    exploreSpeech: { kind: 'abc', letterName: 'G', phonicsSound: 'guh', word: 'Grape', zhFollowUp: '葡萄' },
    quizPrompt: { prefixZh: '請問哪一個是', targetText: 'G', targetLang: 'en-US', hintText: 'Grape', hintLang: 'en-US' },
    theme: CANDY_PALETTE[6],
    faceVariant: 0,
    idleDelaySec: 0.85,
  },
  {
    id: 'abc-h',
    topic: 'abc',
    symbol: 'Hh',
    upper: 'H',
    lower: 'h',
    word: 'House',
    subLabel: '房子',
    illustrationId: 'house',
    exploreSpeech: { kind: 'abc', letterName: 'H', phonicsSound: 'huh', word: 'House', zhFollowUp: '房子' },
    quizPrompt: { prefixZh: '請問哪一個是', targetText: 'H', targetLang: 'en-US', hintText: 'House', hintLang: 'en-US' },
    theme: CANDY_PALETTE[7],
    faceVariant: 3,
    idleDelaySec: 1.1,
  },
  {
    id: 'abc-i',
    topic: 'abc',
    symbol: 'Ii',
    upper: 'I',
    lower: 'i',
    word: 'Ice',
    subLabel: '冰',
    illustrationId: 'ice',
    exploreSpeech: { kind: 'abc', letterName: 'I', phonicsSound: 'eye', word: 'Ice', zhFollowUp: '冰' },
    quizPrompt: { prefixZh: '請問哪一個是', targetText: 'I', targetLang: 'en-US', hintText: 'Ice', hintLang: 'en-US' },
    theme: CANDY_PALETTE[8],
    faceVariant: 2,
    idleDelaySec: 0.2,
  },
  {
    id: 'abc-j',
    topic: 'abc',
    symbol: 'Jj',
    upper: 'J',
    lower: 'j',
    word: 'Jacket',
    subLabel: '外套',
    illustrationId: 'jacket',
    exploreSpeech: { kind: 'abc', letterName: 'J', phonicsSound: 'juh', word: 'Jacket', zhFollowUp: '外套' },
    quizPrompt: { prefixZh: '請問哪一個是', targetText: 'J', targetLang: 'en-US', hintText: 'Jacket', hintLang: 'en-US' },
    theme: CANDY_PALETTE[9],
    faceVariant: 0,
    idleDelaySec: 0.45,
  },
  {
    id: 'abc-k',
    topic: 'abc',
    symbol: 'Kk',
    upper: 'K',
    lower: 'k',
    word: 'Key',
    subLabel: '鑰匙',
    illustrationId: 'key',
    exploreSpeech: { kind: 'abc', letterName: 'K', phonicsSound: 'kuh', word: 'Key', zhFollowUp: '鑰匙' },
    quizPrompt: { prefixZh: '請問哪一個是', targetText: 'K', targetLang: 'en-US', hintText: 'Key', hintLang: 'en-US' },
    theme: CANDY_PALETTE[10],
    faceVariant: 3,
    idleDelaySec: 0.7,
  },
  {
    id: 'abc-l',
    topic: 'abc',
    symbol: 'Ll',
    upper: 'L',
    lower: 'l',
    word: 'Lamp',
    subLabel: '檯燈',
    illustrationId: 'lamp',
    exploreSpeech: { kind: 'abc', letterName: 'L', phonicsSound: 'luh', word: 'Lamp', zhFollowUp: '檯燈' },
    quizPrompt: { prefixZh: '請問哪一個是', targetText: 'L', targetLang: 'en-US', hintText: 'Lamp', hintLang: 'en-US' },
    theme: CANDY_PALETTE[11],
    faceVariant: 1,
    idleDelaySec: 0.95,
  },
  {
    id: 'abc-m',
    topic: 'abc',
    symbol: 'Mm',
    upper: 'M',
    lower: 'm',
    word: 'Moon',
    subLabel: '月亮',
    illustrationId: 'moon',
    exploreSpeech: { kind: 'abc', letterName: 'M', phonicsSound: 'muh', word: 'Moon', zhFollowUp: '月亮' },
    quizPrompt: { prefixZh: '請問哪一個是', targetText: 'M', targetLang: 'en-US', hintText: 'Moon', hintLang: 'en-US' },
    theme: CANDY_PALETTE[6],
    faceVariant: 2,
    idleDelaySec: 0.1,
  },
  {
    id: 'abc-n',
    topic: 'abc',
    symbol: 'Nn',
    upper: 'N',
    lower: 'n',
    word: 'Nail',
    subLabel: '指甲',
    illustrationId: 'nail',
    customImageUrl: '/src/assets/images/nail_storybook_1797581704037.jpg',
    exploreSpeech: { kind: 'abc', letterName: 'N', phonicsSound: 'nuh', word: 'Nail', zhFollowUp: '指甲' },
    quizPrompt: { prefixZh: '請問哪一個是', targetText: 'N', targetLang: 'en-US', hintText: 'Nail', hintLang: 'en-US' },
    theme: CANDY_PALETTE[0],
    faceVariant: 0,
    idleDelaySec: 0.35,
  },
  {
    id: 'abc-o',
    topic: 'abc',
    symbol: 'Oo',
    upper: 'O',
    lower: 'o',
    word: 'Onion',
    subLabel: '洋蔥',
    illustrationId: 'onion',
    exploreSpeech: { kind: 'abc', letterName: 'O', phonicsSound: 'uh', word: 'Onion', zhFollowUp: '洋蔥' },
    quizPrompt: { prefixZh: '請問哪一個是', targetText: 'O', targetLang: 'en-US', hintText: 'Onion', hintLang: 'en-US' },
    theme: CANDY_PALETTE[4],
    faceVariant: 1,
    idleDelaySec: 0.6,
  },
  {
    id: 'abc-p',
    topic: 'abc',
    symbol: 'Pp',
    upper: 'P',
    lower: 'p',
    word: 'Pig',
    subLabel: '小豬',
    illustrationId: 'pig',
    exploreSpeech: { kind: 'abc', letterName: 'P', phonicsSound: 'puh', word: 'Pig', zhFollowUp: '小豬' },
    quizPrompt: { prefixZh: '請問哪一個是', targetText: 'P', targetLang: 'en-US', hintText: 'Pig', hintLang: 'en-US' },
    theme: CANDY_PALETTE[11],
    faceVariant: 3,
    idleDelaySec: 0.85,
  },
  {
    id: 'abc-q',
    topic: 'abc',
    symbol: 'Qq',
    upper: 'Q',
    lower: 'q',
    word: 'Quilt',
    subLabel: '被子',
    illustrationId: 'quilt',
    customImageUrl: '/src/assets/images/quilt_storybook_1797581704664.jpg',
    exploreSpeech: { kind: 'abc', letterName: 'Q', phonicsSound: 'kwuh', word: 'Quilt', zhFollowUp: '被子' },
    quizPrompt: { prefixZh: '請問哪一個是', targetText: 'Q', targetLang: 'en-US', hintText: 'Quilt', hintLang: 'en-US' },
    theme: CANDY_PALETTE[1],
    faceVariant: 2,
    idleDelaySec: 0.2,
  },
  {
    id: 'abc-r',
    topic: 'abc',
    symbol: 'Rr',
    upper: 'R',
    lower: 'r',
    word: 'Rug',
    subLabel: '地毯',
    illustrationId: 'rug',
    customImageUrl: '/src/assets/images/rug_storybook_1797581704300.jpg',
    exploreSpeech: { kind: 'abc', letterName: 'R', phonicsSound: 'ruh', word: 'Rug', zhFollowUp: '地毯' },
    quizPrompt: { prefixZh: '請問哪一個是', targetText: 'R', targetLang: 'en-US', hintText: 'Rug', hintLang: 'en-US' },
    theme: CANDY_PALETTE[2],
    faceVariant: 0,
    idleDelaySec: 0.45,
  },
  {
    id: 'abc-s',
    topic: 'abc',
    symbol: 'Ss',
    upper: 'S',
    lower: 's',
    word: 'Sun',
    subLabel: '太陽',
    illustrationId: 'sun',
    exploreSpeech: { kind: 'abc', letterName: 'S', phonicsSound: 'suh', word: 'Sun', zhFollowUp: '太陽' },
    quizPrompt: { prefixZh: '請問哪一個是', targetText: 'S', targetLang: 'en-US', hintText: 'Sun', hintLang: 'en-US' },
    theme: CANDY_PALETTE[10],
    faceVariant: 1,
    idleDelaySec: 0.7,
  },
  {
    id: 'abc-t',
    topic: 'abc',
    symbol: 'Tt',
    upper: 'T',
    lower: 't',
    word: 'Train',
    subLabel: '火車',
    illustrationId: 'train',
    exploreSpeech: { kind: 'abc', letterName: 'T', phonicsSound: 'tuh', word: 'Train', zhFollowUp: '火車' },
    quizPrompt: { prefixZh: '請問哪一個是', targetText: 'T', targetLang: 'en-US', hintText: 'Train', hintLang: 'en-US' },
    theme: CANDY_PALETTE[7],
    faceVariant: 3,
    idleDelaySec: 0.95,
  },
  {
    id: 'abc-u',
    topic: 'abc',
    symbol: 'Uu',
    upper: 'U',
    lower: 'u',
    word: 'Umbrella',
    subLabel: '雨傘',
    illustrationId: 'umbrella',
    exploreSpeech: { kind: 'abc', letterName: 'U', phonicsSound: 'uh', word: 'Umbrella', zhFollowUp: '雨傘' },
    quizPrompt: { prefixZh: '請問哪一個是', targetText: 'U', targetLang: 'en-US', hintText: 'Umbrella', hintLang: 'en-US' },
    theme: CANDY_PALETTE[5],
    faceVariant: 2,
    idleDelaySec: 0.15,
  },
  {
    id: 'abc-v',
    topic: 'abc',
    symbol: 'Vv',
    upper: 'V',
    lower: 'v',
    word: 'Violin',
    subLabel: '小提琴',
    illustrationId: 'violin',
    exploreSpeech: { kind: 'abc', letterName: 'V', phonicsSound: 'vuh', word: 'Violin', zhFollowUp: '小提琴' },
    quizPrompt: { prefixZh: '請問哪一個是', targetText: 'V', targetLang: 'en-US', hintText: 'Violin', hintLang: 'en-US' },
    theme: CANDY_PALETTE[4],
    faceVariant: 0,
    idleDelaySec: 0.4,
  },
  {
    id: 'abc-w',
    topic: 'abc',
    symbol: 'Ww',
    upper: 'W',
    lower: 'w',
    word: 'Whale',
    subLabel: '鯨魚',
    illustrationId: 'whale',
    exploreSpeech: { kind: 'abc', letterName: 'W', phonicsSound: 'wuh', word: 'Whale', zhFollowUp: '鯨魚' },
    quizPrompt: { prefixZh: '請問哪一個是', targetText: 'W', targetLang: 'en-US', hintText: 'Whale', hintLang: 'en-US' },
    theme: CANDY_PALETTE[8],
    faceVariant: 1,
    idleDelaySec: 0.65,
  },
  {
    id: 'abc-x',
    topic: 'abc',
    symbol: 'Xx',
    upper: 'X',
    lower: 'x',
    word: 'Xylophone',
    subLabel: '木琴',
    illustrationId: 'xylophone',
    exploreSpeech: { kind: 'abc', letterName: 'X', phonicsSound: 'zuh', word: 'Xylophone', zhFollowUp: '木琴' },
    quizPrompt: { prefixZh: '請問哪一個是', targetText: 'X', targetLang: 'en-US', hintText: 'Xylophone', hintLang: 'en-US' },
    theme: CANDY_PALETTE[3],
    faceVariant: 3,
    idleDelaySec: 0.9,
  },
  {
    id: 'abc-y',
    topic: 'abc',
    symbol: 'Yy',
    upper: 'Y',
    lower: 'y',
    word: 'Yogurt',
    subLabel: '優格',
    illustrationId: 'yogurt',
    customImageUrl: '/src/assets/images/yogurt_storybook_1797581705584.jpg',
    exploreSpeech: { kind: 'abc', letterName: 'Y', phonicsSound: 'yuh', word: 'Yogurt', zhFollowUp: '優格' },
    quizPrompt: { prefixZh: '請問哪一個是', targetText: 'Y', targetLang: 'en-US', hintText: 'Yogurt', hintLang: 'en-US' },
    theme: CANDY_PALETTE[9],
    faceVariant: 2,
    idleDelaySec: 0.3,
  },
  {
    id: 'abc-z',
    topic: 'abc',
    symbol: 'Zz',
    upper: 'Z',
    lower: 'z',
    word: 'Zip',
    subLabel: '拉鍊',
    illustrationId: 'zip',
    exploreSpeech: { kind: 'abc', letterName: 'Z', phonicsSound: 'zuh', word: 'Zip', zhFollowUp: '拉鍊' },
    quizPrompt: { prefixZh: '請問哪一個是', targetText: 'Z', targetLang: 'en-US', hintText: 'Zip', hintLang: 'en-US' },
    theme: CANDY_PALETTE[6],
    faceVariant: 0,
    idleDelaySec: 0.55,
  },
];

export const BPM_ITEMS: LearningItem[] = [
  {
    id: 'bpm-b',
    topic: 'bpm',
    symbol: 'ㄅ',
    word: '爸爸',
    subLabel: 'ㄅㄚˋ ㄅㄚ˙',
    illustrationId: 'papa',
    exploreSpeech: { kind: 'zh', letterName: 'ㄅ', word: '爸爸' },
    quizPrompt: { prefixZh: '請問哪一個是', targetText: 'ㄅ', targetLang: 'zh-TW', hintText: '爸爸', hintLang: 'zh-TW' },
    theme: CANDY_PALETTE[1],
    faceVariant: 0,
    idleDelaySec: 0,
  },
  {
    id: 'bpm-p',
    topic: 'bpm',
    symbol: 'ㄆ',
    word: '泡泡',
    subLabel: 'ㄆㄠˋ ㄆㄠ˙',
    illustrationId: 'bubble',
    exploreSpeech: { kind: 'zh', letterName: 'ㄆ', word: '泡泡' },
    quizPrompt: { prefixZh: '請問哪一個是', targetText: 'ㄆ', targetLang: 'zh-TW', hintText: '泡泡', hintLang: 'zh-TW' },
    theme: CANDY_PALETTE[2],
    faceVariant: 2,
    idleDelaySec: 0.25,
  },
  {
    id: 'bpm-m',
    topic: 'bpm',
    symbol: 'ㄇ',
    word: '貓咪',
    subLabel: 'ㄇㄠ ㄇㄧ',
    illustrationId: 'cat',
    exploreSpeech: { kind: 'zh', letterName: 'ㄇ', word: '貓咪' },
    quizPrompt: { prefixZh: '請問哪一個是', targetText: 'ㄇ', targetLang: 'zh-TW', hintText: '貓咪', hintLang: 'zh-TW' },
    theme: CANDY_PALETTE[4],
    faceVariant: 1,
    idleDelaySec: 0.5,
  },
  {
    id: 'bpm-f',
    topic: 'bpm',
    symbol: 'ㄈ',
    word: '飛機',
    subLabel: 'ㄈㄟ ㄐㄧ',
    illustrationId: 'plane',
    exploreSpeech: { kind: 'zh', letterName: 'ㄈ', word: '飛機' },
    quizPrompt: { prefixZh: '請問哪一個是', targetText: 'ㄈ', targetLang: 'zh-TW', hintText: '飛機', hintLang: 'zh-TW' },
    theme: CANDY_PALETTE[8],
    faceVariant: 3,
    idleDelaySec: 0.75,
  },
  {
    id: 'bpm-d',
    topic: 'bpm',
    symbol: 'ㄉ',
    word: '大象',
    subLabel: 'ㄉㄚˋ ㄒㄧㄤˋ',
    illustrationId: 'elephant',
    exploreSpeech: { kind: 'zh', letterName: 'ㄉ', word: '大象' },
    quizPrompt: { prefixZh: '請問哪一個是', targetText: 'ㄉ', targetLang: 'zh-TW', hintText: '大象', hintLang: 'zh-TW' },
    theme: CANDY_PALETTE[6],
    faceVariant: 0,
    idleDelaySec: 0.35,
  },
  {
    id: 'bpm-t',
    topic: 'bpm',
    symbol: 'ㄊ',
    word: '兔子',
    subLabel: 'ㄊㄨˋ ㄗ˙',
    illustrationId: 'rabbit',
    exploreSpeech: { kind: 'zh', letterName: 'ㄊ', word: '兔子' },
    quizPrompt: { prefixZh: '請問哪一個是', targetText: 'ㄊ', targetLang: 'zh-TW', hintText: '兔子', hintLang: 'zh-TW' },
    theme: CANDY_PALETTE[0],
    faceVariant: 1,
    idleDelaySec: 0.6,
  },
  {
    id: 'bpm-n',
    topic: 'bpm',
    symbol: 'ㄋ',
    word: '牛奶',
    subLabel: 'ㄋㄧㄡˊ ㄋㄞˇ',
    illustrationId: 'milk',
    exploreSpeech: { kind: 'zh', letterName: 'ㄋ', word: '牛奶' },
    quizPrompt: { prefixZh: '請問哪一個是', targetText: 'ㄋ', targetLang: 'zh-TW', hintText: '牛奶', hintLang: 'zh-TW' },
    theme: CANDY_PALETTE[5],
    faceVariant: 2,
    idleDelaySec: 0.85,
  },
  {
    id: 'bpm-l',
    topic: 'bpm',
    symbol: 'ㄌ',
    word: '獅子',
    subLabel: 'ㄌㄠˇ ㄕ 獅',
    illustrationId: 'lion',
    exploreSpeech: { kind: 'zh', letterName: 'ㄌ', word: '獅子' },
    quizPrompt: { prefixZh: '請問哪一個是', targetText: 'ㄌ', targetLang: 'zh-TW', hintText: '獅子', hintLang: 'zh-TW' },
    theme: CANDY_PALETTE[10],
    faceVariant: 3,
    idleDelaySec: 1.1,
  },
  {
    id: 'bpm-g',
    topic: 'bpm',
    symbol: 'ㄍ',
    word: '狗狗',
    subLabel: 'ㄍㄡˇ ㄍㄡˇ',
    illustrationId: 'dog',
    exploreSpeech: { kind: 'zh', letterName: 'ㄍ', word: '狗狗' },
    quizPrompt: { prefixZh: '請問哪一個是', targetText: 'ㄍ', targetLang: 'zh-TW', hintText: '狗狗', hintLang: 'zh-TW' },
    theme: CANDY_PALETTE[7],
    faceVariant: 0,
    idleDelaySec: 0.2,
  },
  {
    id: 'bpm-k',
    topic: 'bpm',
    symbol: 'ㄎ',
    word: '恐龍',
    subLabel: 'ㄎㄨㄥˇ ㄌㄨㄥˊ',
    illustrationId: 'dino',
    exploreSpeech: { kind: 'zh', letterName: 'ㄎ', word: '恐龍' },
    quizPrompt: { prefixZh: '請問哪一個是', targetText: 'ㄎ', targetLang: 'zh-TW', hintText: '恐龍', hintLang: 'zh-TW' },
    theme: CANDY_PALETTE[9],
    faceVariant: 2,
    idleDelaySec: 0.45,
  },
  {
    id: 'bpm-h',
    topic: 'bpm',
    symbol: 'ㄏ',
    word: '花朵',
    subLabel: 'ㄏㄨㄚ ㄉㄨㄛˇ',
    illustrationId: 'flower',
    exploreSpeech: { kind: 'zh', letterName: 'ㄏ', word: '花朵' },
    quizPrompt: { prefixZh: '請問哪一個是', targetText: 'ㄏ', targetLang: 'zh-TW', hintText: '花朵', hintLang: 'zh-TW' },
    theme: CANDY_PALETTE[11],
    faceVariant: 1,
    idleDelaySec: 0.7,
  },
  {
    id: 'bpm-j',
    topic: 'bpm',
    symbol: 'ㄐ',
    word: '小雞',
    subLabel: 'ㄒㄧㄠˇ ㄐㄧ',
    illustrationId: 'chick',
    exploreSpeech: { kind: 'zh', letterName: 'ㄐ', word: '小雞' },
    quizPrompt: { prefixZh: '請問哪一個是', targetText: 'ㄐ', targetLang: 'zh-TW', hintText: '小雞', hintLang: 'zh-TW' },
    theme: CANDY_PALETTE[3],
    faceVariant: 3,
    idleDelaySec: 0.95,
  },
];

export const ITEMS_BY_TOPIC: Record<TopicId, LearningItem[]> = {
  abc: ABC_ITEMS,
  bpm: BPM_ITEMS,
};
