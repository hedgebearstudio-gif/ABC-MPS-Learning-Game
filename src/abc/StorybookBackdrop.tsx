import React from 'react';

export const StorybookBackdrop: React.FC = () => {
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, #CBEFFF 0%, #E8F8FF 52%, #FFF8E7 82%, #D7F5C7 100%)',
      }}
      aria-hidden="true"
    >
      {/* 左上角笑瞇瞇小太陽 */}
      <svg
        viewBox="0 0 140 140"
        className="animate-sun-bob absolute top-4 left-5 w-24 h-24 md:w-32 md:h-32 opacity-95"
      >
        <g stroke="#FFD452" strokeWidth="7" strokeLinecap="round">
          <line x1="70" y1="8" x2="70" y2="22" />
          <line x1="70" y1="118" x2="70" y2="132" />
          <line x1="8" y1="70" x2="22" y2="70" />
          <line x1="118" y1="70" x2="132" y2="70" />
          <line x1="26" y1="26" x2="36" y2="36" />
          <line x1="104" y1="104" x2="114" y2="114" />
          <line x1="114" y1="26" x2="104" y2="36" />
          <line x1="36" y1="104" x2="26" y2="114" />
        </g>
        <circle cx="70" cy="70" r="36" fill="#FFE066" stroke="#FFC436" strokeWidth="4" />
        <circle cx="58" cy="66" r="4" fill="#7C4D12" className="animate-eye-blink" />
        <circle cx="82" cy="66" r="4" fill="#7C4D12" className="animate-eye-blink" />
        <ellipse cx="50" cy="74" rx="5.5" ry="3.2" fill="#FF9AA2" opacity="0.7" />
        <ellipse cx="90" cy="74" rx="5.5" ry="3.2" fill="#FF9AA2" opacity="0.7" />
        <path
          d="M61 76 Q70 85 79 76"
          fill="none"
          stroke="#7C4D12"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </svg>

      {/* 漂浮蓬鬆雲朵 1 */}
      <svg
        viewBox="0 0 200 100"
        className="animate-cloud-slow absolute top-[8%] left-[24%] w-36 md:w-48 opacity-90"
      >
        <path
          d="M42 78 H158 C174 78 184 67 184 54 C184 41 173 31 159 31 C156 15 141 6 124 8 C113 10 104 17 100 26 C94 20 84 18 75 21 C64 25 57 35 57 46 C44 45 32 54 32 65 C32 73 37 78 42 78 Z"
          fill="#FFFFFF"
        />
      </svg>

      {/* 漂浮蓬鬆雲朵 2 */}
      <svg
        viewBox="0 0 200 100"
        className="animate-cloud-reverse absolute top-[12%] right-[14%] w-40 md:w-52 opacity-85"
      >
        <path
          d="M38 78 H162 C176 78 186 68 186 55 C186 42 175 33 161 34 C155 17 137 8 119 13 C109 16 101 23 97 32 C88 22 71 21 60 31 C53 37 50 45 50 52 C37 52 28 60 28 69 C28 74 32 78 38 78 Z"
          fill="#FFFFFF"
        />
      </svg>

      {/* 柔和漂浮小星星們 */}
      {[
        { top: '19%', left: '14%', size: 28, color: '#FFD166', delay: '0s' },
        { top: '14%', left: '53%', size: 22, color: '#FF9EBB', delay: '0.8s' },
        { top: '23%', right: '7%', size: 26, color: '#7DD3FC', delay: '1.5s' },
        { bottom: '20%', left: '6%', size: 24, color: '#A7F3D0', delay: '0.5s' },
        { bottom: '18%', right: '9%', size: 28, color: '#FDE68A', delay: '1.2s' },
      ].map((s, idx) => (
        <svg
          key={idx}
          viewBox="0 0 40 40"
          className="animate-star-twinkle absolute"
          style={{
            top: s.top,
            left: s.left,
            right: s.right,
            bottom: s.bottom,
            width: s.size,
            height: s.size,
            animationDelay: s.delay,
          }}
        >
          <path
            d="M20 3 L24.5 14 L36 15.2 L27.2 23 L29.8 34.5 L20 28.4 L10.2 34.5 L12.8 23 L4 15.2 L15.5 14 Z"
            fill={s.color}
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </svg>
      ))}

      {/* 底部圓潤繪本草地小山丘 */}
      <svg
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 w-full h-[22vh]"
      >
        <path
          d="M0 110 Q320 20 700 95 T1440 75 L1440 240 L0 240 Z"
          fill="#BCEF9F"
        />
        <path
          d="M0 155 Q420 75 880 145 T1440 120 L1440 240 L0 240 Z"
          fill="#9CE47C"
        />
      </svg>
    </div>
  );
};
