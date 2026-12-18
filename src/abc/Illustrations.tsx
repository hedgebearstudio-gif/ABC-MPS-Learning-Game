import React from 'react';
import type { IllustrationId } from '../data/learningConfig';

interface ItemIllustrationProps {
  id: IllustrationId;
  customImageUrl?: string;
  alt: string;
  animated?: boolean;
  className?: string;
}

export const ItemIllustration: React.FC<ItemIllustrationProps> = ({
  id,
  customImageUrl,
  alt,
  animated = true,
  className = 'w-44 h-44 md:w-56 md:h-56',
}) => {
  // 若使用者在 learningConfig.ts 填入自訂圖片路徑，優先顯示自訂圖片
  if (customImageUrl) {
    return (
      <div className={`${className} flex items-center justify-center`}>
        <img
          src={customImageUrl}
          alt={alt}
          referrerPolicy="no-referrer"
          className={`w-full h-full object-contain rounded-2xl mix-blend-multiply ${
            animated ? 'animate-bag-hop' : ''
          }`}
        />
      </div>
    );
  }

  return (
    <div className={`${className} flex items-center justify-center relative`}>
      <BuiltInSvg id={id} animated={animated} />
    </div>
  );
};

const BuiltInSvg: React.FC<{ id: IllustrationId; animated: boolean }> = ({ id, animated }) => {
  switch (id) {
    /* ==================== ABC (A–L) ==================== */
    case 'apple':
      return (
        <div className={`${animated ? 'animate-apple-roll' : ''} w-full h-full`}>
          <svg viewBox="0 0 220 220" className="w-full h-full drop-shadow-[0_10px_14px_rgba(220,38,68,0.25)]">
            <path d="M110 56 Q114 26 128 20" fill="none" stroke="#8B5A2B" strokeWidth="11" strokeLinecap="round" />
            <g className={animated ? 'animate-leaf-wag' : ''}>
              <path d="M114 48 C134 18 168 20 174 44 C150 58 128 58 114 48 Z" fill="#4ADE80" stroke="#15803D" strokeWidth="5" strokeLinejoin="round" />
            </g>
            <path d="M110 64 C84 44 36 58 34 114 C32 164 66 200 94 196 C103 195 106 190 110 190 C114 190 117 195 126 196 C154 200 188 164 186 114 C184 58 136 44 110 64 Z" fill="#FF4D6D" stroke="#C9184A" strokeWidth="6" />
            <ellipse cx="70" cy="96" rx="14" ry="24" transform="rotate(-22 70 96)" fill="#FFB3C1" opacity="0.7" />
            <circle cx="88" cy="122" r="10" fill="#3B1D24" />
            <circle cx="132" cy="122" r="10" fill="#3B1D24" />
            <circle cx="91" cy="118" r="3.5" fill="#FFFFFF" />
            <circle cx="135" cy="118" r="3.5" fill="#FFFFFF" />
            <ellipse cx="72" cy="138" rx="11" ry="6.5" fill="#FF8FA3" opacity="0.8" />
            <ellipse cx="148" cy="138" rx="11" ry="6.5" fill="#FF8FA3" opacity="0.8" />
            <path d="M94 140 Q110 160 126 140 Z" fill="#590D22" stroke="#3B1D24" strokeWidth="4" />
            <ellipse cx="110" cy="150" rx="8" ry="4" fill="#FF758F" />
          </svg>
        </div>
      );

    case 'bag':
      return (
        <div className={`${animated ? 'animate-bag-hop' : ''} w-full h-full`}>
          <svg viewBox="0 0 220 220" className="w-full h-full drop-shadow-[0_10px_14px_rgba(217,134,11,0.25)]">
            <path d="M78 72 C78 28 142 28 142 72" fill="none" stroke="#D97706" strokeWidth="15" strokeLinecap="round" />
            <path d="M78 72 C78 28 142 28 142 72" fill="none" stroke="#FCD34D" strokeWidth="7" strokeLinecap="round" />
            <rect x="38" y="66" width="144" height="130" rx="34" fill="#FFB703" stroke="#B45309" strokeWidth="6" />
            <path d="M40 94 C40 72 56 66 76 66 H144 C164 66 180 72 180 94 L174 120 C170 132 154 136 110 136 C66 136 50 132 46 120 Z" fill="#FFD166" stroke="#B45309" strokeWidth="5.5" />
            <rect x="96" y="122" width="28" height="24" rx="9" fill="#FF6B8B" stroke="#9D174D" strokeWidth="4.5" />
            <circle cx="110" cy="134" r="4.5" fill="#FFFDF5" />
            <rect x="64" y="154" width="92" height="28" rx="12" fill="#FFE8A3" stroke="#B45309" strokeWidth="4" />
            <path d="M74 102 Q83 90 92 102" fill="none" stroke="#4A2B11" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M128 102 Q137 90 146 102" fill="none" stroke="#4A2B11" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M98 108 Q110 119 122 108" fill="none" stroke="#4A2B11" strokeWidth="4.5" strokeLinecap="round" />
          </svg>
        </div>
      );

    case 'cake':
      return (
        <div className={`${animated ? 'animate-cake-jiggle' : ''} w-full h-full`}>
          <svg viewBox="0 0 220 220" className="w-full h-full drop-shadow-[0_10px_14px_rgba(14,165,233,0.24)]">
            <ellipse cx="110" cy="194" rx="84" ry="14" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="5" />
            <rect x="44" y="102" width="132" height="88" rx="22" fill="#FFF1F2" stroke="#F43F5E" strokeWidth="5.5" />
            <rect x="47" y="144" width="126" height="14" fill="#FDA4AF" />
            <path d="M42 114 C42 94 56 90 110 90 C164 90 178 94 178 114 C178 128 164 134 156 122 C148 138 130 138 122 122 C114 140 96 140 88 122 C80 138 62 136 56 122 C50 132 42 126 42 114 Z" fill="#7DD3FC" stroke="#0284C7" strokeWidth="5" />
            <rect x="101" y="54" width="18" height="38" rx="6" fill="#FDE047" stroke="#CA8A04" strokeWidth="4" />
            <g className={animated ? 'animate-flame-flicker' : ''}>
              <path d="M110 18 C124 34 124 50 110 52 C96 50 96 34 110 18 Z" fill="#FB923C" stroke="#EA580C" strokeWidth="3.5" />
              <path d="M110 30 C116 38 116 46 110 47 C104 46 104 38 110 30 Z" fill="#FEF08A" />
            </g>
            <circle cx="88" cy="164" r="6.5" fill="#4A2535" />
            <circle cx="132" cy="164" r="6.5" fill="#4A2535" />
            <path d="M101 168 Q110 179 119 168" fill="none" stroke="#4A2535" strokeWidth="4" strokeLinecap="round" />
          </svg>
        </div>
      );

    case 'door':
      return (
        <div className="relative w-full h-full flex items-center justify-center">
          <svg viewBox="0 0 220 220" className="w-full h-full drop-shadow-[0_10px_14px_rgba(24,150,100,0.25)]">
            <ellipse cx="110" cy="198" rx="76" ry="12" fill="#A7F3D0" stroke="#10B981" strokeWidth="4" />
            <rect x="46" y="24" width="128" height="172" rx="22" fill="#D97706" stroke="#78350F" strokeWidth="6" />
            <rect x="58" y="36" width="104" height="154" rx="14" fill="#FEF3C7" />
            <g className={animated ? 'animate-peek-pop' : ''}>
              <path d="M116 70 L127 95 L154 98 L134 116 L139 143 L116 129 L93 143 L98 116 L78 98 L105 95 Z" fill="#FDE047" stroke="#CA8A04" strokeWidth="5" />
              <circle cx="107" cy="107" r="4.5" fill="#422006" />
              <circle cx="125" cy="107" r="4.5" fill="#422006" />
              <path d="M109 116 Q116 124 123 116" fill="none" stroke="#422006" strokeWidth="3.5" strokeLinecap="round" />
            </g>
          </svg>
          <div className={`${animated ? 'animate-door-swing' : ''} absolute`} style={{ left: '26.5%', top: '16.5%', width: '47%', height: '70%' }}>
            <svg viewBox="0 0 110 160" className="w-full h-full">
              <rect x="3" y="3" width="104" height="154" rx="13" fill="#34D399" stroke="#065F46" strokeWidth="6" />
              <rect x="17" y="18" width="76" height="52" rx="10" fill="#6EE7B7" stroke="#059669" strokeWidth="4" />
              <rect x="17" y="84" width="76" height="56" rx="10" fill="#6EE7B7" stroke="#059669" strokeWidth="4" />
              <circle cx="88" cy="82" r="10" fill="#FBBF24" stroke="#92400E" strokeWidth="4" />
            </svg>
          </div>
        </div>
      );

    case 'elevator':
      return (
        <svg viewBox="0 0 220 220" className="w-full h-full drop-shadow-[0_10px_14px_rgba(234,88,12,0.22)]">
          <defs>
            <clipPath id="elevClip">
              <rect x="52" y="60" width="116" height="134" rx="10" />
            </clipPath>
          </defs>
          <rect x="34" y="18" width="152" height="186" rx="22" fill="#FF9F5A" stroke="#C2410C" strokeWidth="6" />
          <rect x="74" y="28" width="72" height="24" rx="10" fill="#334155" stroke="#7C2D12" strokeWidth="3.5" />
          <path d="M96 44 L103 34 L110 44 Z" fill="#4ADE80" />
          <path d="M118 35 L125 45 L132 35 Z" fill="#FDE047" />
          <rect x="52" y="60" width="116" height="134" rx="10" fill="#FEF3C7" stroke="#9A3412" strokeWidth="4.5" />
          <g clipPath="url(#elevClip)">
            <circle cx="88" cy="108" r="14" fill="#D97706" stroke="#78350F" strokeWidth="4" />
            <circle cx="132" cy="108" r="14" fill="#D97706" stroke="#78350F" strokeWidth="4" />
            <circle cx="110" cy="134" r="34" fill="#F59E0B" stroke="#78350F" strokeWidth="4.5" />
            <circle cx="98" cy="128" r="4.5" fill="#451A03" />
            <circle cx="122" cy="128" r="4.5" fill="#451A03" />
            <path d="M103 145 Q110 153 117 145" fill="none" stroke="#78350F" strokeWidth="3.5" strokeLinecap="round" />
            <g className={animated ? 'animate-elevator-left' : ''} style={!animated ? { transform: 'translateX(-28px)' } : undefined}>
              <rect x="52" y="60" width="58" height="134" fill="#CBD5E1" stroke="#475569" strokeWidth="4.5" />
            </g>
            <g className={animated ? 'animate-elevator-right' : ''} style={!animated ? { transform: 'translateX(28px)' } : undefined}>
              <rect x="110" y="60" width="58" height="134" fill="#CBD5E1" stroke="#475569" strokeWidth="4.5" />
            </g>
          </g>
        </svg>
      );

    case 'fan':
      return (
        <svg viewBox="0 0 220 220" className="w-full h-full drop-shadow-[0_10px_14px_rgba(13,148,136,0.24)]">
          <rect x="98" y="142" width="24" height="42" rx="8" fill="#14B8A6" stroke="#0F766E" strokeWidth="5" />
          <ellipse cx="110" cy="190" rx="54" ry="15" fill="#2DD4BF" stroke="#0F766E" strokeWidth="5.5" />
          <circle cx="110" cy="96" r="68" fill="#ECFEFF" stroke="#0D9488" strokeWidth="6" />
          <g className={animated ? 'animate-fan-spin' : ''}>
            {[0, 90, 180, 270].map((deg) => (
              <path key={deg} d="M110 96 C92 70 94 38 110 38 C126 38 128 70 110 96 Z" fill="#5EEAD4" stroke="#0F766E" strokeWidth="4.5" transform={`rotate(${deg} 110 96)`} />
            ))}
          </g>
          <circle cx="110" cy="96" r="24" fill="#FFD166" stroke="#B45309" strokeWidth="4.5" />
          <circle cx="102" cy="92" r="3.8" fill="#451A03" />
          <circle cx="118" cy="92" r="3.8" fill="#451A03" />
          <path d="M103 101 Q110 109 117 101" fill="none" stroke="#451A03" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );

    case 'grape':
      return (
        <div className={`${animated ? 'animate-grape-swing' : ''} w-full h-full`}>
          <svg viewBox="0 0 220 220" className="w-full h-full drop-shadow-[0_10px_14px_rgba(147,51,234,0.25)]">
            <path d="M110 56 Q106 24 128 18" fill="none" stroke="#854D0E" strokeWidth="9" strokeLinecap="round" />
            <path d="M112 46 C136 16 170 24 168 50 C148 60 124 58 112 46 Z" fill="#4ADE80" stroke="#15803D" strokeWidth="5" />
            {[
              [78, 84], [110, 80], [142, 84], [68, 116], [96, 114], [124, 114], [152, 116],
              [84, 146], [110, 148], [136, 146], [98, 176], [122, 176], [110, 194],
            ].map(([cx, cy], idx) => (
              <g key={idx}>
                <circle cx={cx} cy={cy} r="20" fill={idx % 2 === 0 ? '#A855F7' : '#9333EA'} stroke="#581C87" strokeWidth="4.5" />
                <circle cx={cx - 6} cy={cy - 6} r="5" fill="#E9D5FF" opacity="0.7" />
              </g>
            ))}
            <circle cx="96" cy="112" r="5" fill="#3B0764" />
            <circle cx="124" cy="112" r="5" fill="#3B0764" />
            <path d="M101 122 Q110 133 119 122" fill="none" stroke="#3B0764" strokeWidth="4.2" strokeLinecap="round" />
          </svg>
        </div>
      );

    case 'house':
      return (
        <div className={`${animated ? 'animate-house-bounce' : ''} w-full h-full`}>
          <svg viewBox="0 0 220 220" className="w-full h-full drop-shadow-[0_10px_14px_rgba(225,29,72,0.22)]">
            {animated && <circle cx="154" cy="40" r="11" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3" className="animate-chimney-puff" />}
            <rect x="138" y="46" width="26" height="44" rx="6" fill="#F97316" stroke="#9A3412" strokeWidth="5" />
            <rect x="44" y="96" width="132" height="102" rx="18" fill="#FFF7ED" stroke="#C2410C" strokeWidth="6" />
            <path d="M24 108 L110 34 L196 108 Z" fill="#FB7185" stroke="#BE123C" strokeWidth="6.5" strokeLinejoin="round" />
            <circle cx="110" cy="76" r="15" fill="#FEF08A" stroke="#BE123C" strokeWidth="4.5" />
            <path d="M90 198 V146 C90 132 130 132 130 146 V198 Z" fill="#F59E0B" stroke="#92400E" strokeWidth="5" />
            <rect x="56" y="130" width="24" height="24" rx="7" fill="#7DD3FC" stroke="#0369A1" strokeWidth="4" />
            <rect x="140" y="130" width="24" height="24" rx="7" fill="#7DD3FC" stroke="#0369A1" strokeWidth="4" />
          </svg>
        </div>
      );

    case 'ice':
      return (
        <div className={`${animated ? 'animate-ice-shiver' : ''} w-full h-full`}>
          <svg viewBox="0 0 220 220" className="w-full h-full drop-shadow-[0_10px_14px_rgba(2,132,199,0.24)]">
            <ellipse cx="110" cy="192" rx="76" ry="13" fill="#BAE6FD" />
            <rect x="42" y="44" width="136" height="136" rx="30" fill="#7DD3FC" stroke="#0284C7" strokeWidth="6" />
            <rect x="54" y="56" width="112" height="112" rx="22" fill="#BAE6FD" opacity="0.65" />
            <path d="M62 72 L96 62 L66 104 Z" fill="#FFFFFF" opacity="0.85" />
            <circle cx="88" cy="112" r="9.5" fill="#0C4A6E" />
            <circle cx="132" cy="112" r="9.5" fill="#0C4A6E" />
            <path d="M92 136 Q101 128 110 136 Q119 144 128 136" fill="none" stroke="#0C4A6E" strokeWidth="5" strokeLinecap="round" />
          </svg>
        </div>
      );

    case 'jacket':
      return (
        <div className={`${animated ? 'animate-jacket-dance' : ''} w-full h-full`}>
          <svg viewBox="0 0 220 220" className="w-full h-full drop-shadow-[0_10px_14px_rgba(101,163,13,0.24)]">
            <path d="M74 62 C74 28 146 28 146 62 Z" fill="#FACC15" stroke="#4D7C0F" strokeWidth="5.5" />
            <path d="M62 72 L24 122 C18 132 24 146 38 148 L56 144 L66 114 Z" fill="#A3E635" stroke="#4D7C0F" strokeWidth="5.5" strokeLinejoin="round" />
            <path d="M158 72 L196 122 C202 132 196 146 182 148 L164 144 L154 114 Z" fill="#A3E635" stroke="#4D7C0F" strokeWidth="5.5" strokeLinejoin="round" />
            <rect x="56" y="64" width="108" height="128" rx="26" fill="#84CC16" stroke="#3F6212" strokeWidth="6" />
            <line x1="110" y1="68" x2="110" y2="190" stroke="#3F6212" strokeWidth="5.5" />
            <circle cx="98" cy="100" r="6" fill="#FEF08A" stroke="#3F6212" strokeWidth="3" />
            <circle cx="98" cy="130" r="6" fill="#FF6B8B" stroke="#3F6212" strokeWidth="3" />
            <circle cx="98" cy="160" r="6" fill="#38BDF8" stroke="#3F6212" strokeWidth="3" />
          </svg>
        </div>
      );

    case 'key':
      return (
        <div className={`${animated ? 'animate-key-unlock' : ''} w-full h-full`}>
          <svg viewBox="0 0 220 220" className="w-full h-full drop-shadow-[0_10px_14px_rgba(202,138,4,0.26)]">
            <rect x="94" y="106" width="32" height="84" rx="14" fill="#FACC15" stroke="#A16207" strokeWidth="6" />
            <rect x="122" y="138" width="34" height="18" rx="7" fill="#FACC15" stroke="#A16207" strokeWidth="5.5" />
            <rect x="122" y="164" width="26" height="18" rx="7" fill="#FACC15" stroke="#A16207" strokeWidth="5.5" />
            <circle cx="110" cy="76" r="50" fill="#FDE047" stroke="#A16207" strokeWidth="6" />
            <circle cx="110" cy="48" r="12" fill="#FFFBEB" stroke="#A16207" strokeWidth="4.5" />
            <circle cx="92" cy="78" r="7.5" fill="#422006" />
            <circle cx="128" cy="78" r="7.5" fill="#422006" />
            <path d="M98 92 Q110 105 122 92" fill="none" stroke="#422006" strokeWidth="4.5" strokeLinecap="round" />
          </svg>
        </div>
      );

    case 'lamp':
      return (
        <div className={`${animated ? 'animate-lamp-nod' : ''} w-full h-full`}>
          <svg viewBox="0 0 220 220" className="w-full h-full drop-shadow-[0_10px_14px_rgba(219,39,119,0.24)]">
            <polygon points="56,118 164,118 202,196 18,196" fill="#FEF08A" className={animated ? 'animate-lamp-glow' : 'opacity-70'} />
            <rect x="98" y="114" width="24" height="68" rx="10" fill="#F472B6" stroke="#9D174D" strokeWidth="5.5" />
            <ellipse cx="110" cy="188" rx="54" ry="15" fill="#F9A8D4" stroke="#9D174D" strokeWidth="5.5" />
            <line x1="142" y1="114" x2="142" y2="148" stroke="#9D174D" strokeWidth="4" strokeLinecap="round" />
            <circle cx="142" cy="152" r="8" fill="#FDE047" stroke="#9D174D" strokeWidth="4" />
            <path d="M54 44 C54 34 68 28 110 28 C152 28 166 34 166 44 L182 114 C182 122 150 126 110 126 C70 126 38 122 38 114 Z" fill="#EC4899" stroke="#831843" strokeWidth="6" />
            <circle cx="88" cy="76" r="8" fill="#FFFFFF" stroke="#500724" strokeWidth="3.5" />
            <circle cx="132" cy="76" r="8" fill="#FFFFFF" stroke="#500724" strokeWidth="3.5" />
            <circle cx="88" cy="77" r="4" fill="#500724" />
            <circle cx="132" cy="77" r="4" fill="#500724" />
            <path d="M98 92 Q110 105 122 92" fill="none" stroke="#FFFFFF" strokeWidth="4.8" strokeLinecap="round" />
          </svg>
        </div>
      );

    /* ==================== ㄅㄆㄇ (12 個注音插畫) ==================== */
    case 'papa': // ㄅ 爸爸
      return (
        <div className={`${animated ? 'animate-house-bounce' : ''} w-full h-full`}>
          <svg viewBox="0 0 220 220" className="w-full h-full drop-shadow-[0_10px_14px_rgba(217,134,11,0.22)]">
            <rect x="64" y="146" width="92" height="54" rx="26" fill="#38BDF8" stroke="#0369A1" strokeWidth="5.5" />
            <path d="M96 146 L110 174 L124 146 Z" fill="#F43F5E" />
            <circle cx="52" cy="112" r="14" fill="#FDE1C3" stroke="#9A5B25" strokeWidth="5" />
            <circle cx="168" cy="112" r="14" fill="#FDE1C3" stroke="#9A5B25" strokeWidth="5" />
            <circle cx="110" cy="108" r="56" fill="#FDE1C3" stroke="#9A5B25" strokeWidth="5.5" />
            <path d="M54 98 C58 46 162 46 166 98 C144 74 76 74 54 98 Z" fill="#475569" stroke="#1E293B" strokeWidth="5" />
            {/* 可愛圓眼鏡 */}
            <circle cx="88" cy="108" r="16" fill="#FFFFFF" fillOpacity="0.6" stroke="#1E293B" strokeWidth="5" />
            <circle cx="132" cy="108" r="16" fill="#FFFFFF" fillOpacity="0.6" stroke="#1E293B" strokeWidth="5" />
            <line x1="104" y1="108" x2="116" y2="108" stroke="#1E293B" strokeWidth="5" />
            <circle cx="88" cy="108" r="5.5" fill="#1E293B" />
            <circle cx="132" cy="108" r="5.5" fill="#1E293B" />
            <path d="M94 134 Q110 148 126 134" fill="none" stroke="#9A3412" strokeWidth="5" strokeLinecap="round" />
          </svg>
        </div>
      );

    case 'bubble': // ㄆ 泡泡
      return (
        <div className={`${animated ? 'animate-bag-hop' : ''} w-full h-full`}>
          <svg viewBox="0 0 220 220" className="w-full h-full">
            <circle cx="102" cy="116" r="56" fill="#BAE6FD" fillOpacity="0.7" stroke="#38BDF8" strokeWidth="6" />
            <ellipse cx="82" cy="92" rx="14" ry="8" transform="rotate(-30 82 92)" fill="#FFFFFF" opacity="0.9" />
            <circle cx="162" cy="68" r="30" fill="#FBCFE8" fillOpacity="0.72" stroke="#F472B6" strokeWidth="5" />
            <circle cx="152" cy="58" r="7" fill="#FFFFFF" opacity="0.9" />
            <circle cx="164" cy="154" r="24" fill="#DDD6FE" fillOpacity="0.75" stroke="#A78BFA" strokeWidth="5" />
            <circle cx="52" cy="56" r="20" fill="#A7F3D0" fillOpacity="0.75" stroke="#34D399" strokeWidth="4.5" />
            <circle cx="86" cy="118" r="6" fill="#0369A1" />
            <circle cx="118" cy="118" r="6" fill="#0369A1" />
            <path d="M94 130 Q102 140 110 130" fill="none" stroke="#0369A1" strokeWidth="4.5" strokeLinecap="round" />
          </svg>
        </div>
      );

    case 'cat': // ㄇ 貓咪
      return (
        <div className={`${animated ? 'animate-cake-jiggle' : ''} w-full h-full`}>
          <svg viewBox="0 0 220 220" className="w-full h-full">
            <path d="M56 84 L46 32 L92 58 Z" fill="#FB923C" stroke="#9A3412" strokeWidth="5.5" strokeLinejoin="round" />
            <path d="M164 84 L174 32 L128 58 Z" fill="#FB923C" stroke="#9A3412" strokeWidth="5.5" strokeLinejoin="round" />
            <path d="M58 72 L54 46 L80 62 Z" fill="#FDBA74" />
            <path d="M162 72 L166 46 L140 62 Z" fill="#FDBA74" />
            <ellipse cx="110" cy="120" rx="68" ry="60" fill="#FDBA74" stroke="#9A3412" strokeWidth="6" />
            <line x1="110" y1="62" x2="110" y2="82" stroke="#EA580C" strokeWidth="6" strokeLinecap="round" />
            <line x1="94" y1="65" x2="98" y2="82" stroke="#EA580C" strokeWidth="5" strokeLinecap="round" />
            <line x1="126" y1="65" x2="122" y2="82" stroke="#EA580C" strokeWidth="5" strokeLinecap="round" />
            <circle cx="84" cy="114" r="9.5" fill="#3B1D14" />
            <circle cx="136" cy="114" r="9.5" fill="#3B1D14" />
            <circle cx="87" cy="110" r="3.4" fill="#FFFFFF" />
            <circle cx="139" cy="110" r="3.4" fill="#FFFFFF" />
            <polygon points="104,126 116,126 110,134" fill="#FB7185" />
            <path d="M96 138 Q103 147 110 138 Q117 147 124 138" fill="none" stroke="#3B1D14" strokeWidth="4.5" strokeLinecap="round" />
            <g stroke="#7C2D12" strokeWidth="4" strokeLinecap="round">
              <line x1="28" y1="120" x2="54" y2="124" />
              <line x1="28" y1="136" x2="54" y2="134" />
              <line x1="192" y1="120" x2="166" y2="124" />
              <line x1="192" y1="136" x2="166" y2="134" />
            </g>
          </svg>
        </div>
      );

    case 'plane': // ㄈ 飛機
      return (
        <div className={`${animated ? 'animate-apple-roll' : ''} w-full h-full`}>
          <svg viewBox="0 0 220 220" className="w-full h-full">
            <path d="M84 108 L42 62 L78 62 L116 104 Z" fill="#60A5FA" stroke="#1D4ED8" strokeWidth="5.5" strokeLinejoin="round" />
            <path d="M84 134 L50 176 L84 176 L118 134 Z" fill="#60A5FA" stroke="#1D4ED8" strokeWidth="5.5" strokeLinejoin="round" />
            <path d="M36 92 L58 92 L72 118 L32 118 Z" fill="#F43F5E" stroke="#9F1239" strokeWidth="5" strokeLinejoin="round" />
            <rect x="36" y="96" width="154" height="50" rx="25" fill="#93C5FD" stroke="#1D4ED8" strokeWidth="6" />
            <circle cx="152" cy="116" r="12" fill="#E0F2FE" stroke="#1D4ED8" strokeWidth="4.5" />
            <circle cx="118" cy="116" r="10" fill="#FEF08A" stroke="#1D4ED8" strokeWidth="4" />
            <circle cx="90" cy="116" r="10" fill="#FEF08A" stroke="#1D4ED8" strokeWidth="4" />
            <path d="M168 126 Q178 134 186 126" fill="none" stroke="#1E3A8A" strokeWidth="4.5" strokeLinecap="round" />
          </svg>
        </div>
      );

    case 'elephant': // ㄉ 大象
      return (
        <div className={`${animated ? 'animate-cake-jiggle' : ''} w-full h-full`}>
          <svg viewBox="0 0 220 220" className="w-full h-full">
            <ellipse cx="48" cy="114" rx="34" ry="48" fill="#A5B4FC" stroke="#4338CA" strokeWidth="5.5" />
            <ellipse cx="172" cy="114" rx="34" ry="48" fill="#A5B4FC" stroke="#4338CA" strokeWidth="5.5" />
            <ellipse cx="52" cy="116" rx="18" ry="30" fill="#FBCFE8" />
            <ellipse cx="168" cy="116" rx="18" ry="30" fill="#FBCFE8" />
            <circle cx="110" cy="112" r="56" fill="#818CF8" stroke="#4338CA" strokeWidth="6" />
            <circle cx="88" cy="102" r="8.5" fill="#1E1B4B" />
            <circle cx="132" cy="102" r="8.5" fill="#1E1B4B" />
            <circle cx="91" cy="99" r="3" fill="#FFFFFF" />
            <circle cx="135" cy="99" r="3" fill="#FFFFFF" />
            {/* 捲捲可愛長鼻子 */}
            <path d="M98 122 C98 164 102 192 128 188 C144 186 144 166 130 166" fill="none" stroke="#4338CA" strokeWidth="22" strokeLinecap="round" />
            <path d="M98 122 C98 164 102 192 128 188 C144 186 144 166 130 166" fill="none" stroke="#A5B4FC" strokeWidth="12" strokeLinecap="round" />
          </svg>
        </div>
      );

    case 'rabbit': // ㄊ 兔子
      return (
        <div className={`${animated ? 'animate-bag-hop' : ''} w-full h-full`}>
          <svg viewBox="0 0 220 220" className="w-full h-full">
            <ellipse cx="82" cy="56" rx="18" ry="44" transform="rotate(-10 82 56)" fill="#FFFFFF" stroke="#DB2777" strokeWidth="5.5" />
            <ellipse cx="138" cy="56" rx="18" ry="44" transform="rotate(10 138 56)" fill="#FFFFFF" stroke="#DB2777" strokeWidth="5.5" />
            <ellipse cx="82" cy="58" rx="9" ry="28" transform="rotate(-10 82 58)" fill="#FBCFE8" />
            <ellipse cx="138" cy="58" rx="9" ry="28" transform="rotate(10 138 58)" fill="#FBCFE8" />
            <ellipse cx="110" cy="136" rx="64" ry="54" fill="#FFFFFF" stroke="#DB2777" strokeWidth="6" />
            <circle cx="86" cy="130" r="8.5" fill="#500724" />
            <circle cx="134" cy="130" r="8.5" fill="#500724" />
            <circle cx="89" cy="127" r="3" fill="#FFFFFF" />
            <circle cx="137" cy="127" r="3" fill="#FFFFFF" />
            <ellipse cx="70" cy="144" rx="10" ry="6" fill="#F9A8D4" opacity="0.8" />
            <ellipse cx="150" cy="144" rx="10" ry="6" fill="#F9A8D4" opacity="0.8" />
            <ellipse cx="110" cy="140" rx="7" ry="5" fill="#F472B6" />
            <path d="M98 150 Q110 160 122 150" fill="none" stroke="#500724" strokeWidth="4.5" strokeLinecap="round" />
          </svg>
        </div>
      );

    case 'milk': // ㄋ 牛奶
      return (
        <div className={`${animated ? 'animate-cake-jiggle' : ''} w-full h-full`}>
          <svg viewBox="0 0 220 220" className="w-full h-full">
            <path d="M68 62 L110 28 L152 62 Z" fill="#BAE6FD" stroke="#0284C7" strokeWidth="5.5" strokeLinejoin="round" />
            <rect x="64" y="62" width="92" height="132" rx="18" fill="#FFFFFF" stroke="#0284C7" strokeWidth="6" />
            <rect x="67" y="100" width="86" height="44" fill="#38BDF8" />
            <circle cx="92" cy="120" r="6.5" fill="#0C4A6E" />
            <circle cx="128" cy="120" r="6.5" fill="#0C4A6E" />
            <path d="M100 130 Q110 140 120 130" fill="none" stroke="#0C4A6E" strokeWidth="4.2" strokeLinecap="round" />
            <circle cx="110" cy="168" r="12" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="4" />
          </svg>
        </div>
      );

    case 'lion': // ㄌ 獅子
      return (
        <div className={`${animated ? 'animate-jacket-dance' : ''} w-full h-full`}>
          <svg viewBox="0 0 220 220" className="w-full h-full">
            {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((deg) => (
              <circle
                key={deg}
                cx={110 + Math.cos((deg * Math.PI) / 180) * 60}
                cy={112 + Math.sin((deg * Math.PI) / 180) * 60}
                r="24"
                fill="#EA580C"
                stroke="#9A3412"
                strokeWidth="4.5"
              />
            ))}
            <circle cx="110" cy="112" r="54" fill="#FCD34D" stroke="#B45309" strokeWidth="5.5" />
            <circle cx="90" cy="106" r="8" fill="#451A03" />
            <circle cx="130" cy="106" r="8" fill="#451A03" />
            <polygon points="103,118 117,118 110,127" fill="#9A3412" />
            <path d="M96 132 Q103 142 110 132 Q117 142 124 132" fill="none" stroke="#451A03" strokeWidth="4.5" strokeLinecap="round" />
          </svg>
        </div>
      );

    case 'dog': // ㄍ 狗狗
      return (
        <div className={`${animated ? 'animate-bag-hop' : ''} w-full h-full`}>
          <svg viewBox="0 0 220 220" className="w-full h-full">
            <ellipse cx="48" cy="116" rx="22" ry="44" transform="rotate(14 48 116)" fill="#B45309" stroke="#78350F" strokeWidth="5.5" />
            <ellipse cx="172" cy="116" rx="22" ry="44" transform="rotate(-14 172 116)" fill="#B45309" stroke="#78350F" strokeWidth="5.5" />
            <circle cx="110" cy="114" r="58" fill="#FDE68A" stroke="#92400E" strokeWidth="6" />
            <ellipse cx="88" cy="106" rx="16" ry="18" fill="#D97706" opacity="0.45" />
            <circle cx="88" cy="106" r="8.5" fill="#451A03" />
            <circle cx="132" cy="106" r="8.5" fill="#451A03" />
            <ellipse cx="110" cy="124" rx="11" ry="8" fill="#451A03" />
            <path d="M102 140 C102 158 118 158 118 140 Z" fill="#FB7185" stroke="#881337" strokeWidth="3.5" />
            <path d="M94 136 Q110 148 126 136" fill="none" stroke="#451A03" strokeWidth="4.5" strokeLinecap="round" />
          </svg>
        </div>
      );

    case 'dino': // ㄎ 恐龍
      return (
        <div className={`${animated ? 'animate-house-bounce' : ''} w-full h-full`}>
          <svg viewBox="0 0 220 220" className="w-full h-full">
            {/* 背刺 */}
            <polygon points="62,72 78,44 92,70" fill="#FACC15" stroke="#4D7C0F" strokeWidth="4" />
            <polygon points="44,104 62,78 76,108" fill="#FACC15" stroke="#4D7C0F" strokeWidth="4" />
            <polygon points="36,138 56,118 66,148" fill="#FACC15" stroke="#4D7C0F" strokeWidth="4" />
            {/* 可愛圓滾滾綠恐龍 */}
            <path d="M54 176 C44 138 66 76 116 66 C158 58 182 86 176 112 C172 128 146 132 134 132 C144 152 142 184 126 192 H72 C60 192 56 184 54 176 Z" fill="#4ADE80" stroke="#15803D" strokeWidth="6" strokeLinejoin="round" />
            <ellipse cx="114" cy="154" rx="22" ry="26" fill="#DCFCE7" />
            <circle cx="136" cy="92" r="8.5" fill="#14532D" />
            <circle cx="139" cy="89" r="3" fill="#FFFFFF" />
            <path d="M142 110 Q156 118 166 108" fill="none" stroke="#14532D" strokeWidth="4.5" strokeLinecap="round" />
          </svg>
        </div>
      );

    case 'flower':
    case 'flowerPink':
      return (
        <div className={`${animated ? 'animate-grape-swing' : ''} w-full h-full`}>
          <svg viewBox="0 0 220 220" className="w-full h-full">
            <line x1="110" y1="120" x2="110" y2="200" stroke="#16A34A" strokeWidth="11" strokeLinecap="round" />
            <path d="M110 170 C134 152 156 156 154 174 C138 184 120 182 110 170 Z" fill="#4ADE80" stroke="#15803D" strokeWidth="4.5" />
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <circle
                key={deg}
                cx={110 + Math.cos((deg * Math.PI) / 180) * 44}
                cy={96 + Math.sin((deg * Math.PI) / 180) * 44}
                r="26"
                fill={id === 'flowerPink' ? '#F472B6' : '#FACC15'}
                stroke={id === 'flowerPink' ? '#BE185D' : '#CA8A04'}
                strokeWidth="5"
              />
            ))}
            <circle cx="110" cy="96" r="32" fill={id === 'flowerPink' ? '#FEF08A' : '#FB923C'} stroke="#9A3412" strokeWidth="5" />
            <circle cx="99" cy="92" r="5.5" fill="#451A03" />
            <circle cx="121" cy="92" r="5.5" fill="#451A03" />
            <path d="M100 104 Q110 114 120 104" fill="none" stroke="#451A03" strokeWidth="4" strokeLinecap="round" />
          </svg>
        </div>
      );

    case 'chick': // ㄐ 小雞
      return (
        <div className={`${animated ? 'animate-bag-hop' : ''} w-full h-full`}>
          <svg viewBox="0 0 220 220" className="w-full h-full">
            <circle cx="110" cy="112" r="56" fill="#FDE047" stroke="#CA8A04" strokeWidth="6" />
            <path d="M46 136 L68 152 L88 134 L110 154 L132 134 L152 152 L174 136 C174 182 146 200 110 200 C74 200 46 182 46 136 Z" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="5.5" strokeLinejoin="round" />
            <circle cx="88" cy="100" r="8" fill="#422006" />
            <circle cx="132" cy="100" r="8" fill="#422006" />
            <polygon points="100,112 120,112 110,126" fill="#F97316" stroke="#9A3412" strokeWidth="3.5" strokeLinejoin="round" />
            <ellipse cx="72" cy="114" rx="9" ry="5.5" fill="#FB7185" opacity="0.7" />
            <ellipse cx="148" cy="114" rx="9" ry="5.5" fill="#FB7185" opacity="0.7" />
          </svg>
        </div>
      );

    /* ==================== 學中文 (12 個漢字插畫) ==================== */
    case 'sun':
      return (
        <div className={`${animated ? 'animate-key-unlock' : ''} w-full h-full`}>
          <svg viewBox="0 0 220 220" className="w-full h-full">
            <g stroke="#F59E0B" strokeWidth="11" strokeLinecap="round">
              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                <line
                  key={deg}
                  x1={110 + Math.cos((deg * Math.PI) / 180) * 66}
                  y1={110 + Math.sin((deg * Math.PI) / 180) * 66}
                  x2={110 + Math.cos((deg * Math.PI) / 180) * 92}
                  y2={110 + Math.sin((deg * Math.PI) / 180) * 92}
                />
              ))}
            </g>
            <circle cx="110" cy="110" r="54" fill="#FDE047" stroke="#D97706" strokeWidth="6" />
            <circle cx="92" cy="104" r="7.5" fill="#78350F" />
            <circle cx="128" cy="104" r="7.5" fill="#78350F" />
            <path d="M96 122 Q110 136 124 122" fill="none" stroke="#78350F" strokeWidth="5" strokeLinecap="round" />
          </svg>
        </div>
      );

    case 'moon':
      return (
        <div className={`${animated ? 'animate-grape-swing' : ''} w-full h-full`}>
          <svg viewBox="0 0 220 220" className="w-full h-full">
            <path d="M138 38 C86 38 46 78 46 126 C46 170 84 198 130 194 C156 192 174 178 184 160 C138 166 106 138 106 96 C106 72 118 52 138 38 Z" fill="#FDE047" stroke="#CA8A04" strokeWidth="6" strokeLinejoin="round" />
            <path d="M74 120 Q84 110 94 120" fill="none" stroke="#713F12" strokeWidth="5" strokeLinecap="round" />
            <path d="M84 142 Q96 152 108 142" fill="none" stroke="#713F12" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M156 58 L162 72 L176 74 L165 84 L168 98 L156 90 L144 98 L147 84 L136 74 L150 72 Z" fill="#C084FC" stroke="#FFFFFF" strokeWidth="2.5" />
          </svg>
        </div>
      );

    case 'water':
      return (
        <div className={`${animated ? 'animate-bag-hop' : ''} w-full h-full`}>
          <svg viewBox="0 0 220 220" className="w-full h-full">
            <path d="M110 24 C110 24 174 102 174 140 C174 176 146 200 110 200 C74 200 46 176 46 140 C46 102 110 24 110 24 Z" fill="#38BDF8" stroke="#0369A1" strokeWidth="6" />
            <ellipse cx="82" cy="126" rx="10" ry="20" transform="rotate(-18 82 126)" fill="#BAE6FD" opacity="0.8" />
            <circle cx="92" cy="144" r="8" fill="#0C4A6E" />
            <circle cx="128" cy="144" r="8" fill="#0C4A6E" />
            <path d="M98 160 Q110 172 122 160" fill="none" stroke="#0C4A6E" strokeWidth="4.8" strokeLinecap="round" />
          </svg>
        </div>
      );

    case 'fire':
      return (
        <div className={`${animated ? 'animate-cake-jiggle' : ''} w-full h-full`}>
          <svg viewBox="0 0 220 220" className="w-full h-full">
            <path d="M112 22 C142 64 176 92 172 140 C168 178 142 200 110 200 C74 200 48 176 48 136 C48 100 72 78 80 58 C86 78 96 80 96 80 C92 54 102 36 112 22 Z" fill="#FB923C" stroke="#C2410C" strokeWidth="6" strokeLinejoin="round" />
            <path d="M110 92 C132 118 146 140 142 166 C138 186 124 194 110 194 C94 194 80 184 80 162 C80 136 96 116 110 92 Z" fill="#FDE047" />
            <circle cx="94" cy="152" r="7" fill="#7C2D12" />
            <circle cx="126" cy="152" r="7" fill="#7C2D12" />
            <path d="M100 166 Q110 176 120 166" fill="none" stroke="#7C2D12" strokeWidth="4.5" strokeLinecap="round" />
          </svg>
        </div>
      );

    case 'mountain':
      return (
        <div className={`${animated ? 'animate-house-bounce' : ''} w-full h-full`}>
          <svg viewBox="0 0 220 220" className="w-full h-full">
            <path d="M18 186 L86 58 L154 186 Z" fill="#34D399" stroke="#065F46" strokeWidth="6" strokeLinejoin="round" />
            <path d="M90 186 L146 84 L204 186 Z" fill="#6EE7B7" stroke="#065F46" strokeWidth="6" strokeLinejoin="round" />
            <path d="M68 92 L86 58 L104 92 L94 86 L86 94 L78 86 Z" fill="#FFFFFF" />
            <circle cx="74" cy="140" r="6.5" fill="#064E3B" />
            <circle cx="98" cy="140" r="6.5" fill="#064E3B" />
            <path d="M78 154 Q86 164 94 154" fill="none" stroke="#064E3B" strokeWidth="4.5" strokeLinecap="round" />
          </svg>
        </div>
      );

    case 'tree':
      return (
        <div className={`${animated ? 'animate-cake-jiggle' : ''} w-full h-full`}>
          <svg viewBox="0 0 220 220" className="w-full h-full">
            <rect x="92" y="128" width="36" height="68" rx="12" fill="#B45309" stroke="#78350F" strokeWidth="5.5" />
            <circle cx="110" cy="78" r="46" fill="#4ADE80" stroke="#15803D" strokeWidth="5.5" />
            <circle cx="72" cy="104" r="36" fill="#4ADE80" stroke="#15803D" strokeWidth="5.5" />
            <circle cx="148" cy="104" r="36" fill="#4ADE80" stroke="#15803D" strokeWidth="5.5" />
            <circle cx="110" cy="100" r="40" fill="#4ADE80" />
            <circle cx="78" cy="90" r="9" fill="#FF6B8B" />
            <circle cx="142" cy="96" r="9" fill="#FF6B8B" />
            <circle cx="96" cy="104" r="6.5" fill="#14532D" />
            <circle cx="124" cy="104" r="6.5" fill="#14532D" />
            <path d="M102 116 Q110 124 118 116" fill="none" stroke="#14532D" strokeWidth="4.2" strokeLinecap="round" />
          </svg>
        </div>
      );

    case 'fish':
      return (
        <div className={`${animated ? 'animate-ice-shiver' : ''} w-full h-full`}>
          <svg viewBox="0 0 220 220" className="w-full h-full">
            <path d="M150 112 L198 72 L190 112 L198 152 Z" fill="#FB923C" stroke="#C2410C" strokeWidth="5.5" strokeLinejoin="round" />
            <ellipse cx="102" cy="112" rx="68" ry="48" fill="#FDBA74" stroke="#C2410C" strokeWidth="6" />
            <path d="M96 66 Q116 112 96 158" fill="none" stroke="#F97316" strokeWidth="10" />
            <circle cx="66" cy="104" r="9.5" fill="#FFFFFF" stroke="#7C2D12" strokeWidth="4" />
            <circle cx="64" cy="104" r="4.5" fill="#431407" />
            <path d="M46 124 Q58 134 68 124" fill="none" stroke="#7C2D12" strokeWidth="4.5" strokeLinecap="round" />
            <circle cx="30" cy="74" r="10" fill="#BAE6FD" stroke="#38BDF8" strokeWidth="3.5" />
            <circle cx="44" cy="54" r="7" fill="#BAE6FD" stroke="#38BDF8" strokeWidth="3" />
          </svg>
        </div>
      );

    case 'bird':
      return (
        <div className={`${animated ? 'animate-bag-hop' : ''} w-full h-full`}>
          <svg viewBox="0 0 220 220" className="w-full h-full">
            <circle cx="110" cy="116" r="58" fill="#38BDF8" stroke="#0369A1" strokeWidth="6" />
            <ellipse cx="136" cy="126" rx="28" ry="18" transform="rotate(-18 136 126)" fill="#7DD3FC" stroke="#0369A1" strokeWidth="5" />
            <polygon points="44,108 68,98 68,124" fill="#FACC15" stroke="#B45309" strokeWidth="4.5" strokeLinejoin="round" />
            <circle cx="84" cy="102" r="9" fill="#0C4A6E" />
            <circle cx="82" cy="99" r="3" fill="#FFFFFF" />
            <line x1="98" y1="172" x2="94" y2="196" stroke="#EA580C" strokeWidth="6" strokeLinecap="round" />
            <line x1="124" y1="172" x2="128" y2="196" stroke="#EA580C" strokeWidth="6" strokeLinecap="round" />
          </svg>
        </div>
      );

    case 'car':
      return (
        <div className={`${animated ? 'animate-apple-roll' : ''} w-full h-full`}>
          <svg viewBox="0 0 220 220" className="w-full h-full">
            <path d="M52 110 L74 64 H146 L168 110 Z" fill="#FB7185" stroke="#BE123C" strokeWidth="6" strokeLinejoin="round" />
            <path d="M68 106 L82 74 H138 L152 106 Z" fill="#E0F2FE" stroke="#BE123C" strokeWidth="4" />
            <rect x="26" y="106" width="168" height="54" rx="22" fill="#F43F5E" stroke="#9F1239" strokeWidth="6" />
            <circle cx="182" cy="126" r="9" fill="#FEF08A" />
            <circle cx="68" cy="164" r="24" fill="#334155" stroke="#0F172A" strokeWidth="5.5" />
            <circle cx="68" cy="164" r="10" fill="#E2E8F0" />
            <circle cx="152" cy="164" r="24" fill="#334155" stroke="#0F172A" strokeWidth="5.5" />
            <circle cx="152" cy="164" r="10" fill="#E2E8F0" />
          </svg>
        </div>
      );

    case 'star':
      return (
        <div className={`${animated ? 'animate-key-unlock' : ''} w-full h-full`}>
          <svg viewBox="0 0 220 220" className="w-full h-full">
            <path d="M110 22 L134 78 L194 84 L148 124 L162 184 L110 152 L58 184 L72 124 L26 84 L86 78 Z" fill="#FDE047" stroke="#CA8A04" strokeWidth="6.5" strokeLinejoin="round" />
            <circle cx="92" cy="108" r="8" fill="#422006" />
            <circle cx="128" cy="108" r="8" fill="#422006" />
            <path d="M98 124 Q110 136 122 124" fill="none" stroke="#422006" strokeWidth="4.8" strokeLinecap="round" />
          </svg>
        </div>
      );

    case 'heart':
      return (
        <div className={`${animated ? 'animate-bag-hop' : ''} w-full h-full`}>
          <svg viewBox="0 0 220 220" className="w-full h-full">
            <path d="M110 192 C110 192 26 140 26 82 C26 50 52 30 80 30 C96 30 106 40 110 50 C114 40 124 30 140 30 C168 30 194 50 194 82 C194 140 110 192 110 192 Z" fill="#FF6B8B" stroke="#BE123C" strokeWidth="6" strokeLinejoin="round" />
            <circle cx="88" cy="96" r="8.5" fill="#4C0519" />
            <circle cx="132" cy="96" r="8.5" fill="#4C0519" />
            <circle cx="91" cy="92" r="3" fill="#FFFFFF" />
            <circle cx="135" cy="92" r="3" fill="#FFFFFF" />
            <path d="M96 116 Q110 130 124 116" fill="none" stroke="#4C0519" strokeWidth="5" strokeLinecap="round" />
          </svg>
        </div>
      );

    /* ==================== ABC (M–Z 新增插畫) ==================== */
    case 'nail': // 指甲
      return (
        <div className={`${animated ? 'animate-bag-hop' : ''} w-full h-full`}>
          <svg viewBox="0 0 220 220" className="w-full h-full">
            {/* 可愛圓潤手指 */}
            <rect x="66" y="42" width="88" height="154" rx="44" fill="#FFD8B8" stroke="#C97E52" strokeWidth="6" />
            {/* 閃亮粉紅指甲 */}
            <rect x="78" y="48" width="64" height="72" rx="30" fill="#FF85A1" stroke="#BE185D" strokeWidth="5.5" />
            <ellipse cx="96" cy="70" rx="9" ry="18" transform="rotate(-14 96 70)" fill="#FFE4EC" opacity="0.85" />
            {/* 指甲上的開心表情 */}
            <circle cx="98" cy="92" r="5.5" fill="#500724" />
            <circle cx="122" cy="92" r="5.5" fill="#500724" />
            <path d="M102 104 Q110 112 118 104" fill="none" stroke="#500724" strokeWidth="4" strokeLinecap="round" />
            {/* 指節摺痕 */}
            <path d="M88 152 Q110 146 132 152" fill="none" stroke="#D99B72" strokeWidth="4.5" strokeLinecap="round" />
            {/* 亮晶晶小星星 */}
            <path d="M40 52 L45 64 L57 68 L45 72 L40 84 L35 72 L23 68 L35 64 Z" fill="#FDE047" stroke="#CA8A04" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M178 40 L182 50 L192 54 L182 58 L178 68 L174 58 L164 54 L174 50 Z" fill="#7DD3FC" stroke="#0284C7" strokeWidth="2.5" strokeLinejoin="round" />
          </svg>
        </div>
      );

    case 'onion': // 洋蔥
      return (
        <div className={`${animated ? 'animate-cake-jiggle' : ''} w-full h-full`}>
          <svg viewBox="0 0 220 220" className="w-full h-full">
            {/* 綠色小芽 */}
            <path d="M110 64 Q98 30 82 26" fill="none" stroke="#4ADE80" strokeWidth="10" strokeLinecap="round" />
            <path d="M110 64 Q112 26 116 20" fill="none" stroke="#22C55E" strokeWidth="10" strokeLinecap="round" />
            <path d="M110 64 Q126 32 142 28" fill="none" stroke="#4ADE80" strokeWidth="9" strokeLinecap="round" />
            {/* 圓滾滾紫紅洋蔥本體 */}
            <path d="M110 58 C134 76 178 96 178 138 C178 176 148 196 110 196 C72 196 42 176 42 138 C42 96 86 76 110 58 Z" fill="#C084FC" stroke="#7E22CE" strokeWidth="6" strokeLinejoin="round" />
            {/* 洋蔥層紋 */}
            <path d="M110 64 C84 94 74 128 84 186" fill="none" stroke="#E9D5FF" strokeWidth="5" strokeLinecap="round" opacity="0.7" />
            <path d="M110 64 C136 94 146 128 136 186" fill="none" stroke="#E9D5FF" strokeWidth="5" strokeLinecap="round" opacity="0.7" />
            {/* 可愛表情 */}
            <circle cx="88" cy="136" r="8.5" fill="#3B0764" />
            <circle cx="132" cy="136" r="8.5" fill="#3B0764" />
            <circle cx="91" cy="133" r="3" fill="#FFFFFF" />
            <circle cx="135" cy="133" r="3" fill="#FFFFFF" />
            <ellipse cx="72" cy="150" rx="10" ry="6" fill="#F9A8D4" opacity="0.8" />
            <ellipse cx="148" cy="150" rx="10" ry="6" fill="#F9A8D4" opacity="0.8" />
            <path d="M96 154 Q110 168 124 154" fill="none" stroke="#3B0764" strokeWidth="4.8" strokeLinecap="round" />
          </svg>
        </div>
      );

    case 'pig':
      return (
        <div className={`${animated ? 'animate-bag-hop' : ''} w-full h-full`}>
          <svg viewBox="0 0 220 220" className="w-full h-full">
            <path d="M44 82 C36 46 66 36 82 62 Z" fill="#F9A8D4" stroke="#BE185D" strokeWidth="5.5" strokeLinejoin="round" />
            <path d="M176 82 C184 46 154 36 138 62 Z" fill="#F9A8D4" stroke="#BE185D" strokeWidth="5.5" strokeLinejoin="round" />
            <circle cx="110" cy="120" r="66" fill="#FBCFE8" stroke="#BE185D" strokeWidth="6" />
            <circle cx="84" cy="102" r="8.5" fill="#500724" />
            <circle cx="136" cy="102" r="8.5" fill="#500724" />
            <circle cx="87" cy="99" r="3" fill="#FFFFFF" />
            <circle cx="139" cy="99" r="3" fill="#FFFFFF" />
            <ellipse cx="110" cy="130" rx="30" ry="22" fill="#F472B6" stroke="#BE185D" strokeWidth="5" />
            <ellipse cx="98" cy="130" rx="6" ry="9" fill="#831843" />
            <ellipse cx="122" cy="130" rx="6" ry="9" fill="#831843" />
            <path d="M98 160 Q110 170 122 160" fill="none" stroke="#831843" strokeWidth="4.5" strokeLinecap="round" />
          </svg>
        </div>
      );

    case 'quilt': // 被子
      return (
        <div className={`${animated ? 'animate-house-bounce' : ''} w-full h-full`}>
          <svg viewBox="0 0 220 220" className="w-full h-full">
            {/* 澎澎彩色拼布被子 */}
            <rect x="30" y="38" width="160" height="148" rx="28" fill="#FFFDF5" stroke="#D97706" strokeWidth="6" />
            <rect x="40" y="48" width="70" height="64" rx="12" fill="#FF85A1" />
            <rect x="110" y="48" width="70" height="64" rx="12" fill="#FDE047" />
            <rect x="40" y="112" width="70" height="64" rx="12" fill="#7DD3FC" />
            <rect x="110" y="112" width="70" height="64" rx="12" fill="#6EE7B7" />
            {/* 拼布縫線 */}
            <line x1="110" y1="48" x2="110" y2="176" stroke="#FFFFFF" strokeWidth="5" strokeDasharray="8 6" />
            <line x1="40" y1="112" x2="180" y2="112" stroke="#FFFFFF" strokeWidth="5" strokeDasharray="8 6" />
            {/* 中央溫暖笑臉雲朵徽章 */}
            <circle cx="110" cy="112" r="30" fill="#FFFFFF" stroke="#F59E0B" strokeWidth="4.5" />
            <path d="M94 108 Q100 100 106 108" fill="none" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
            <path d="M114 108 Q120 100 126 108" fill="none" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
            <path d="M100 120 Q110 130 120 120" fill="none" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
          </svg>
        </div>
      );

    case 'rug': // 地毯
      return (
        <div className={`${animated ? 'animate-grape-swing' : ''} w-full h-full`}>
          <svg viewBox="0 0 220 220" className="w-full h-full">
            {/* 兩側可愛流蘇 */}
            {[74, 96, 118, 140, 162].map((y) => (
              <g key={y} stroke="#F59E0B" strokeWidth="6" strokeLinecap="round">
                <line x1="18" y1={y} x2="36" y2={y} />
                <line x1="184" y1={y} x2="202" y2={y} />
              </g>
            ))}
            {/* 地毯主體 */}
            <rect x="34" y="58" width="152" height="120" rx="18" fill="#38BDF8" stroke="#0369A1" strokeWidth="6" />
            <rect x="48" y="72" width="124" height="92" rx="12" fill="#FEF08A" stroke="#F59E0B" strokeWidth="4.5" />
            <rect x="64" y="88" width="92" height="60" rx="10" fill="#FF85A1" />
            {/* 中間小星星花紋 */}
            <path d="M110 95 L116 110 L132 112 L120 122 L124 138 L110 129 L96 138 L100 122 L88 112 L104 110 Z" fill="#FFFFFF" />
          </svg>
        </div>
      );

    case 'train':
      return (
        <div className={`${animated ? 'animate-apple-roll' : ''} w-full h-full`}>
          <svg viewBox="0 0 220 220" className="w-full h-full">
            <g className={animated ? 'animate-chimney-puff' : ''}>
              <circle cx="68" cy="46" r="14" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="3.5" />
              <circle cx="92" cy="34" r="11" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="3.5" />
            </g>
            <rect x="52" y="64" width="24" height="38" rx="6" fill="#FACC15" stroke="#B45309" strokeWidth="5" />
            <rect x="34" y="96" width="96" height="62" rx="16" fill="#38BDF8" stroke="#0369A1" strokeWidth="5.5" />
            <rect x="112" y="68" width="76" height="90" rx="16" fill="#FF6B8B" stroke="#BE123C" strokeWidth="5.5" />
            <rect x="128" y="84" width="44" height="34" rx="8" fill="#E0F2FE" stroke="#BE123C" strokeWidth="4" />
            <circle cx="62" cy="166" r="22" fill="#334155" stroke="#0F172A" strokeWidth="5" />
            <circle cx="62" cy="166" r="9" fill="#FDE047" />
            <circle cx="114" cy="166" r="22" fill="#334155" stroke="#0F172A" strokeWidth="5" />
            <circle cx="114" cy="166" r="9" fill="#FDE047" />
            <circle cx="164" cy="166" r="22" fill="#334155" stroke="#0F172A" strokeWidth="5" />
            <circle cx="164" cy="166" r="9" fill="#FDE047" />
          </svg>
        </div>
      );

    case 'umbrella':
      return (
        <div className={`${animated ? 'animate-grape-swing' : ''} w-full h-full`}>
          <svg viewBox="0 0 220 220" className="w-full h-full">
            <path d="M110 34 V166 C110 184 86 184 86 168" fill="none" stroke="#D97706" strokeWidth="10" strokeLinecap="round" />
            <path d="M28 118 C28 62 66 36 110 36 C154 36 192 62 192 118 C174 106 154 106 138 118 C122 106 98 106 82 118 C66 106 46 106 28 118 Z" fill="#C084FC" stroke="#7E22CE" strokeWidth="6" strokeLinejoin="round" />
            <circle cx="70" cy="82" r="10" fill="#FEF08A" />
            <circle cx="110" cy="68" r="11" fill="#F9A8D4" />
            <circle cx="150" cy="82" r="10" fill="#7DD3FC" />
            <circle cx="44" cy="150" r="6" fill="#38BDF8" />
            <circle cx="176" cy="148" r="6" fill="#38BDF8" />
            <circle cx="160" cy="176" r="5" fill="#38BDF8" />
          </svg>
        </div>
      );

    case 'violin':
      return (
        <div className={`${animated ? 'animate-jacket-dance' : ''} w-full h-full`}>
          <svg viewBox="0 0 220 220" className="w-full h-full">
            <g transform="rotate(24 110 116)">
              <rect x="102" y="22" width="16" height="62" rx="6" fill="#78350F" stroke="#451A03" strokeWidth="4.5" />
              <path d="M110 74 C144 74 148 104 134 118 C156 134 156 182 110 182 C64 182 64 134 86 118 C72 104 76 74 110 74 Z" fill="#EA580C" stroke="#9A3412" strokeWidth="6" />
              <line x1="106" y1="34" x2="106" y2="168" stroke="#FEF3C7" strokeWidth="2.5" />
              <line x1="114" y1="34" x2="114" y2="168" stroke="#FEF3C7" strokeWidth="2.5" />
              <rect x="96" y="130" width="28" height="8" rx="4" fill="#451A03" />
            </g>
            <path d="M158 58 V30 L182 24 V50" fill="none" stroke="#EC4899" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="152" cy="58" r="7.5" fill="#EC4899" />
            <circle cx="176" cy="50" r="7.5" fill="#EC4899" />
          </svg>
        </div>
      );

    case 'whale':
      return (
        <div className={`${animated ? 'animate-bag-hop' : ''} w-full h-full`}>
          <svg viewBox="0 0 220 220" className="w-full h-full">
            {/* 噴水 */}
            <path d="M104 74 Q94 42 74 44" fill="none" stroke="#38BDF8" strokeWidth="7" strokeLinecap="round" />
            <path d="M104 74 Q114 42 134 44" fill="none" stroke="#38BDF8" strokeWidth="7" strokeLinecap="round" />
            {/* 可愛大藍鯨 */}
            <path d="M32 134 C32 88 70 72 116 74 C148 76 164 100 172 118 L194 94 C198 110 194 126 182 132 C194 138 198 152 190 162 L168 144 C158 168 130 180 90 180 C52 180 32 162 32 134 Z" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="6" strokeLinejoin="round" />
            <path d="M40 148 C56 172 118 176 146 154 C116 154 74 152 40 148 Z" fill="#DBEAFE" />
            <circle cx="72" cy="122" r="8.5" fill="#0F172A" />
            <circle cx="75" cy="119" r="3" fill="#FFFFFF" />
            <ellipse cx="56" cy="134" rx="9" ry="5.5" fill="#F9A8D4" opacity="0.75" />
            <path d="M44 146 Q62 158 78 146" fill="none" stroke="#1E3A8A" strokeWidth="4.5" strokeLinecap="round" />
          </svg>
        </div>
      );

    case 'xylophone':
      return (
        <div className={`${animated ? 'animate-cake-jiggle' : ''} w-full h-full`}>
          <svg viewBox="0 0 220 220" className="w-full h-full">
            <rect x="28" y="96" width="164" height="58" rx="14" fill="#92400E" stroke="#451A03" strokeWidth="5" />
            <rect x="34" y="64" width="24" height="114" rx="10" fill="#FF5C82" stroke="#BE123C" strokeWidth="4.5" />
            <rect x="66" y="72" width="24" height="98" rx="10" fill="#FB923C" stroke="#C2410C" strokeWidth="4.5" />
            <rect x="98" y="80" width="24" height="84" rx="10" fill="#FDE047" stroke="#CA8A04" strokeWidth="4.5" />
            <rect x="130" y="88" width="24" height="70" rx="10" fill="#4ADE80" stroke="#15803D" strokeWidth="4.5" />
            <rect x="162" y="94" width="24" height="58" rx="10" fill="#38BDF8" stroke="#0369A1" strokeWidth="4.5" />
            {/* 可愛鼓棒 */}
            <line x1="68" y1="32" x2="104" y2="62" stroke="#78350F" strokeWidth="6" strokeLinecap="round" />
            <circle cx="106" cy="64" r="10" fill="#C084FC" stroke="#6B21A8" strokeWidth="3.5" />
          </svg>
        </div>
      );

    case 'yogurt': // 優格
      return (
        <div className={`${animated ? 'animate-cake-jiggle' : ''} w-full h-full`}>
          <svg viewBox="0 0 220 220" className="w-full h-full">
            {/* 小湯匙 */}
            <line x1="142" y1="34" x2="122" y2="86" stroke="#38BDF8" strokeWidth="10" strokeLinecap="round" />
            <ellipse cx="148" cy="30" rx="14" ry="10" transform="rotate(-30 148 30)" fill="#7DD3FC" stroke="#0284C7" strokeWidth="4" />
            {/* 綿密優格螺旋 */}
            <path d="M56 96 C56 66 82 56 110 56 C138 56 164 66 164 96 Z" fill="#FFFDF7" stroke="#CBD5E1" strokeWidth="5.5" />
            <path d="M78 72 C84 46 118 38 122 60 C138 60 148 72 146 84" fill="#FFFDF7" stroke="#CBD5E1" strokeWidth="5" strokeLinecap="round" />
            {/* 頂端小草莓 */}
            <path d="M98 44 C104 34 118 36 116 52 C110 60 96 54 98 44 Z" fill="#FF5C82" stroke="#BE123C" strokeWidth="3.5" />
            {/* 優格杯身 */}
            <path d="M48 94 H172 L156 186 C154 194 146 198 136 198 H84 C74 198 66 194 64 186 Z" fill="#A7F3D0" stroke="#059669" strokeWidth="6" strokeLinejoin="round" />
            <rect x="44" y="88" width="132" height="18" rx="9" fill="#34D399" stroke="#059669" strokeWidth="5" />
            {/* 開心笑臉 */}
            <circle cx="92" cy="144" r="8" fill="#064E3B" />
            <circle cx="128" cy="144" r="8" fill="#064E3B" />
            <circle cx="95" cy="141" r="2.8" fill="#FFFFFF" />
            <circle cx="131" cy="141" r="2.8" fill="#FFFFFF" />
            <path d="M98 160 Q110 172 122 160" fill="none" stroke="#064E3B" strokeWidth="4.8" strokeLinecap="round" />
          </svg>
        </div>
      );

    case 'zip': // 拉鍊
      return (
        <div className={`${animated ? 'animate-key-unlock' : ''} w-full h-full`}>
          <svg viewBox="0 0 220 220" className="w-full h-full">
            {/* 左右布邊 */}
            <path d="M36 30 H88 L106 106 V196 H36 Z" fill="#67DAFF" stroke="#0284C7" strokeWidth="5.5" strokeLinejoin="round" />
            <path d="M184 30 H132 L114 106 V196 H184 Z" fill="#67DAFF" stroke="#0284C7" strokeWidth="5.5" strokeLinejoin="round" />
            {/* 上方分開的拉鍊齒 */}
            {[40, 58, 76].map((y, idx) => (
              <g key={y} fill="#E2E8F0" stroke="#475569" strokeWidth="3.5">
                <rect x={80 + idx * 7} y={y} width="16" height="10" rx="3" />
                <rect x={124 - idx * 7} y={y} width="16" height="10" rx="3" />
              </g>
            ))}
            {/* 下方咬合的拉鍊齒 */}
            {[114, 130, 146, 162, 178].map((y, idx) => (
              <rect
                key={y}
                x={idx % 2 === 0 ? 96 : 106}
                y={y}
                width="18"
                height="10"
                rx="3"
                fill="#FDE047"
                stroke="#B45309"
                strokeWidth="3.2"
              />
            ))}
            {/* 大大可愛拉鍊頭 */}
            <rect x="92" y="88" width="36" height="32" rx="10" fill="#FF85A1" stroke="#BE123C" strokeWidth="5" />
            <path d="M98 118 H122 L128 164 C128 176 92 176 92 164 Z" fill="#FFB703" stroke="#B45309" strokeWidth="5" strokeLinejoin="round" />
            <circle cx="110" cy="148" r="7" fill="#FFFFFF" stroke="#B45309" strokeWidth="3.5" />
          </svg>
        </div>
      );
  }
};
