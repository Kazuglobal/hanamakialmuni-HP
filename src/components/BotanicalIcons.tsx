import React from 'react';
import { PageId } from '../types';

export function HananouFlowerLogo({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
      {/* 5-petal green blossom */}
      <g stroke="#3E9E29" strokeWidth="2.1" strokeLinejoin="round">
        <path d="M22 6C24.8 6 26.6 8.4 25.4 11.2L22 16.5L18.6 11.2C17.4 8.4 19.2 6 22 6Z" fill="#E6F6DF" />
        <path d="M33.2 13.5C34.2 16.1 32.5 18.8 29.5 18.7L23.5 17.7L27.2 12.6C29.4 10.6 32.2 11 33.2 13.5Z" fill="#E6F6DF" />
        <path d="M29.4 26.2C27.2 28.2 24.3 27.6 23.4 24.8L22.3 18.8L28.1 20.6C30.8 21.8 31.5 24.2 29.4 26.2Z" fill="#E6F6DF" />
        <path d="M14.6 26.2C12.5 24.2 13.2 21.8 15.9 20.6L21.7 18.8L20.6 24.8C19.7 27.6 16.8 28.2 14.6 26.2Z" fill="#E6F6DF" />
        <path d="M10.8 13.5C11.8 11 14.6 10.6 16.8 12.6L20.5 17.7L14.5 18.7C11.5 18.8 9.8 16.1 10.8 13.5Z" fill="#E6F6DF" />
      </g>
      <circle cx="22" cy="17.6" r="2.7" fill="#51A126" />
      {/* Stem and leaves */}
      <path d="M22 21V38" stroke="#2D8420" strokeWidth="2.3" strokeLinecap="round" />
      <path d="M22 33C17.5 33 13 30.5 11 26.5C15.5 26.5 19.5 28.5 22 33Z" fill="#51A126" stroke="#2D8420" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M22 33C26.5 33 31 30.5 33 26.5C28.5 26.5 24.5 28.5 22 33Z" fill="#51A126" stroke="#2D8420" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

export function SchoolCrestIcon({ className = 'w-11 h-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 56 56" fill="none" className={className} aria-hidden="true">
      {/* Traditional maple/sakura leaf school crest */}
      <path
        d="M28 4L33 14L44 10L41 21L52 26L42 33L46 44L34 42L28 52L22 42L10 44L14 33L4 26L15 21L12 10L23 14L28 4Z"
        fill="#E9F4EA"
        stroke="#276B3E"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M28 11L31.5 18.5L39.5 16L37.5 24L45 27.5L38 32.5L40.5 40L32.5 38.5L28 45.5L23.5 38.5L15.5 40L18 32.5L11 27.5L18.5 24L16.5 16L24.5 18.5L28 11Z"
        fill="#FFFFFF"
        stroke="#276B3E"
        strokeWidth="1.2"
      />
      <text
        x="28"
        y="34"
        textAnchor="middle"
        fill="#1F5933"
        fontSize="16"
        fontWeight="800"
        fontFamily="serif"
      >
        高
      </text>
    </svg>
  );
}

export function LineIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <rect width="28" height="28" rx="8" fill="#FFFFFF" />
      <path
        d="M23 12.6C23 8.6 18.9 5.4 14 5.4C9.1 5.4 5 8.6 5 12.6C5 16.1 8.1 19.1 12.3 19.7C12.6 19.8 13 19.9 13.1 20.2C13.2 20.5 13.1 21 13.1 21.3C13.1 21.3 12.9 22.1 12.9 22.3C12.8 22.6 12.6 23.4 13.8 22.9C15.1 22.3 20.5 19 22.3 16.4C22.8 15.3 23 14 23 12.6Z"
        fill="#06C755"
      />
      <text
        x="14"
        y="14.4"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="5.2"
        fontWeight="900"
        fontFamily="sans-serif"
      >
        LINE
      </text>
    </svg>
  );
}

export function SproutDoodle({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path d="M16 27V14" stroke="#2D8442" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M16 16C11 16 6.5 13 6 8C11.5 7.8 15 10.8 16 16Z" fill="#6EC278" stroke="#2D8442" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M16 16C21 16 25.5 13 26 8C20.5 7.8 17 10.8 16 16Z" fill="#9BD770" stroke="#2D8442" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

export function LeafBadgeIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M5 19C5 11.5 10.5 5 19 5C19 13.5 12.5 19 5 19Z"
        fill="#39914A"
      />
      <path d="M5 19C9 15 13 11 17 7" stroke="#E5F4E6" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

export function SparkleIcon({ className = 'w-4 h-4', color = '#F3C14B' }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z"
        fill={color}
      />
    </svg>
  );
}

/* Illustrated Quick-Menu Icons matching IMG_4655 & IMG_4658 */
export function FarmerQuickIcon({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
      {/* Straw hat */}
      <ellipse cx="22" cy="14" rx="13" ry="3.5" fill="#F2C864" stroke="#36483C" strokeWidth="1.6" />
      <path d="M14 14C14 9 17.5 6.5 22 6.5C26.5 6.5 30 9 30 14" fill="#F6D57C" stroke="#36483C" strokeWidth="1.6" />
      <path d="M15 12.5H29" stroke="#5EA94C" strokeWidth="2" />
      {/* Face */}
      <circle cx="22" cy="20" r="6" fill="#FDE0C6" stroke="#36483C" strokeWidth="1.6" />
      <circle cx="20" cy="19.5" r="0.9" fill="#36483C" />
      <circle cx="24" cy="19.5" r="0.9" fill="#36483C" />
      <path d="M20.2 22.2C21.2 23 22.8 23 23.8 22.2" stroke="#36483C" strokeWidth="1.3" strokeLinecap="round" />
      {/* Overalls */}
      <path d="M12 36C12 30 16 26.5 22 26.5C28 26.5 32 30 32 36H12Z" fill="#5CA86E" stroke="#36483C" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M17.5 27.5V36M26.5 27.5V36" stroke="#36483C" strokeWidth="1.4" />
    </svg>
  );
}

export function MarcheBasketIcon({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
      {/* Veggies */}
      <path d="M15 20C14 14 17 10 20 12C21 15 19 19 18 20" fill="#63B452" stroke="#36483C" strokeWidth="1.5" />
      <path d="M24 20C25 13 29 10 31 12.5C32 15 29 19 27 20" fill="#F17840" stroke="#36483C" strokeWidth="1.5" />
      <circle cx="22" cy="17.5" r="4" fill="#EF5B48" stroke="#36483C" strokeWidth="1.5" />
      {/* Basket */}
      <path d="M10 20H34L31 35H13L10 20Z" fill="#E8B978" stroke="#36483C" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M8.5 20H35.5" stroke="#36483C" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M17 24V31M22 24V31M27 24V31" stroke="#A67438" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function CommunityGroupIcon({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
      {/* Left person */}
      <circle cx="13" cy="17" r="3.6" fill="#F2B84B" stroke="#36483C" strokeWidth="1.5" />
      <path d="M7.5 31C7.5 26.5 10 23.5 13.5 23.5C15.5 23.5 17 24.5 18 26" fill="#F6CA6E" stroke="#36483C" strokeWidth="1.5" strokeLinecap="round" />
      {/* Right person */}
      <circle cx="31" cy="17" r="3.6" fill="#5CB7A8" stroke="#36483C" strokeWidth="1.5" />
      <path d="M36.5 31C36.5 26.5 34 23.5 30.5 23.5C28.5 23.5 27 24.5 26 26" fill="#7AC8BB" stroke="#36483C" strokeWidth="1.5" strokeLinecap="round" />
      {/* Center person */}
      <circle cx="22" cy="14.5" r="4.3" fill="#FDE0C6" stroke="#36483C" strokeWidth="1.6" />
      <path d="M14.5 34C14.5 27.8 17.8 24 22 24C26.2 24 29.5 27.8 29.5 34H14.5Z" fill="#6BB863" stroke="#36483C" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

export function DigitalCardQuickIcon({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
      <rect x="6" y="10" width="32" height="24" rx="4" fill="#E9F5EB" stroke="#36483C" strokeWidth="1.7" />
      <rect x="6" y="10" width="32" height="6" rx="3" fill="#4BA35C" stroke="#36483C" strokeWidth="1.5" />
      <circle cx="15" cy="24" r="3" fill="#F2B84B" stroke="#36483C" strokeWidth="1.4" />
      <path d="M11 30C11.8 27.8 13.2 27 15 27C16.8 27 18.2 27.8 19 30" stroke="#36483C" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M23 22H33M23 26.5H31" stroke="#36483C" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

export function BriefcaseQuickIcon({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
      <path d="M16 14V11.5C16 10.1 17.1 9 18.5 9H25.5C26.9 9 28 10.1 28 11.5V14" stroke="#36483C" strokeWidth="1.8" />
      <rect x="7" y="14" width="30" height="21" rx="4" fill="#E69B42" stroke="#36483C" strokeWidth="1.7" />
      <path d="M7 22H37" stroke="#36483C" strokeWidth="1.6" />
      <rect x="19" y="20" width="6" height="4.5" rx="1.2" fill="#FBE5B0" stroke="#36483C" strokeWidth="1.5" />
    </svg>
  );
}

export function GoldSealBadge({ className = 'w-14 h-16' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 76" fill="none" className={className} aria-hidden="true">
      {/* Ribbon tails */}
      <path d="M21 44L16 68L26 62L31 70L32 48" fill="#EB7B42" />
      <path d="M43 44L48 68L38 62L33 70L32 48" fill="#DF632D" />
      {/* Scalloped gold medal */}
      <circle cx="32" cy="29" r="24" fill="#F6CC5B" stroke="#E0A62A" strokeWidth="2.2" />
      <circle cx="32" cy="29" r="19" fill="#FCE08B" stroke="#D99B20" strokeWidth="1.4" strokeDasharray="3 2" />
      <text x="32" y="26" textAnchor="middle" fill="#8B5608" fontSize="10" fontWeight="800">
        U-30
      </text>
      <text x="32" y="37" textAnchor="middle" fill="#8B5608" fontSize="9.5" fontWeight="800">
        正会員
      </text>
    </svg>
  );
}

export function QrCodeSvg({ className = 'w-20 h-20' }: { className?: string }) {
  // Deterministic crisp QR pattern for member card check-in
  const modules = [
    '111111101010101111111',
    '100000100110001000001',
    '101110101011101011101',
    '101110100100101011101',
    '101110101101001011101',
    '100000100010101000001',
    '111111101010101111111',
    '000000001101000000000',
    '101101110010110110101',
    '010010001101001001010',
    '110110110110110101101',
    '001001001001001010010',
    '101101110101101110111',
    '000000001010010001001',
    '111111100110101011010',
    '100000101001010100101',
    '101110101110111011100',
    '101110100011000101011',
    '101110101010110110101',
    '100000100101001001110',
    '111111101101101110011',
  ];
  return (
    <svg viewBox="0 0 21 21" className={className} shapeRendering="crispEdges" aria-label="受付用QRコード">
      <rect width="21" height="21" fill="#FFFFFF" />
      {modules.map((row, y) =>
        row.split('').map((cell, x) =>
          cell === '1' ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="#18221B" /> : null
        )
      )}
    </svg>
  );
}

export function MailboxIllustration({ className = 'w-20 h-20' }: { className?: string }) {
  return (
    <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
      {/* Post */}
      <rect x="40" y="56" width="10" height="32" rx="2" fill="#D5874F" stroke="#2D3B32" strokeWidth="2.4" />
      {/* Red Japanese postbox / mailbox */}
      <path
        d="M22 36C22 27 29 21 38 21H54C63 21 70 27 70 36V58H22V36Z"
        fill="#EB5F3C"
        stroke="#2D3B32"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Left front flap */}
      <path
        d="M22 36C22 27 28 21 36 21C44 21 48 27 48 36V58H22V36Z"
        fill="#F4784F"
        stroke="#2D3B32"
        strokeWidth="2.4"
      />
      {/* 〒 mark */}
      <path d="M29 36H41M29 40.5H41M35 40.5V50" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
      {/* Mail flag */}
      <path d="M58 28V14H68V21H58" fill="#F6C84C" stroke="#2D3B32" strokeWidth="2.2" strokeLinejoin="round" />
      {/* Flying white envelope */}
      <g transform="translate(48 44) rotate(-14)">
        <rect x="0" y="0" width="32" height="22" rx="3" fill="#FFFFFF" stroke="#2D3B32" strokeWidth="2.3" />
        <path d="M1.5 2L16 13L30.5 2" stroke="#2D3B32" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* Cute motion dashes */}
      <path d="M74 28L79 25M76 34L82 33" stroke="#F49B3E" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function WavyForestFooter({
  onNavigate,
  onOpenPrivacy,
  onOpenTerms,
  showFullLinks = false,
}: {
  onNavigate: (page: PageId) => void;
  onOpenPrivacy?: () => void;
  onOpenTerms?: () => void;
  showFullLinks?: boolean;
}) {
  return (
    <footer className="relative mt-10 w-full overflow-hidden">
      {/* Organic layered wave crest matching all 8 images */}
      <div className="relative w-full leading-none">
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          className="block w-full h-7 sm:h-10 md:h-12"
          aria-hidden="true"
        >
          <path
            d="M0,42 C180,10 340,56 540,30 C740,4 940,52 1140,26 C1280,8 1380,22 1440,32 L1440,72 L0,72 Z"
            fill="#95C59A"
            opacity="0.55"
          />
          <path
            d="M0,48 C200,18 390,62 620,34 C830,10 1040,58 1240,30 C1340,16 1400,26 1440,34 L1440,72 L0,72 Z"
            fill="#195E2F"
          />
        </svg>
      </div>

      <div className="bg-[#195E2F] text-white px-4 pt-3 pb-7 sm:pt-5 sm:pb-9">
        <div className="max-w-5xl mx-auto text-center">
          <p className="font-display font-bold text-[15px] sm:text-base tracking-wide">
            岩手県立花巻農業高等学校同窓会事務局
          </p>
          {showFullLinks && (
            <p className="mt-1 text-[11px] sm:text-xs text-white/85">
              〒025-0004 岩手県花巻市葛1-68（花農資料館・黎明館）
            </p>
          )}
          <nav
            aria-label="フッターナビゲーション"
            className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-[11px] sm:text-xs text-white/90"
          >
            <button onClick={() => onNavigate('about')} className="hover:underline cursor-pointer whitespace-nowrap">
              同窓会について
            </button>
            <span className="text-white/40" aria-hidden="true">|</span>
            <button onClick={() => onNavigate('u30')} className="hover:underline cursor-pointer whitespace-nowrap">
              イベント
            </button>
            <span className="text-white/40" aria-hidden="true">|</span>
            <button onClick={() => onNavigate('stories')} className="hover:underline cursor-pointer whitespace-nowrap">
              花農の今
            </button>
            <span className="text-white/40" aria-hidden="true">|</span>
            <button onClick={() => onNavigate('marche')} className="hover:underline cursor-pointer whitespace-nowrap">
              お仕事マルシェ
            </button>
            <span className="text-white/40" aria-hidden="true">|</span>
            <button onClick={() => onNavigate('support')} className="hover:underline cursor-pointer whitespace-nowrap">
              母校支援
            </button>
            <span className="text-white/40" aria-hidden="true">|</span>
            <button onClick={() => onNavigate('card')} className="hover:underline cursor-pointer whitespace-nowrap">
              デジタル会員証
            </button>
            <span className="text-white/40" aria-hidden="true">|</span>
            <button onClick={() => onNavigate('contact')} className="hover:underline cursor-pointer whitespace-nowrap">
              お問い合わせ
            </button>
          </nav>

          {(onOpenPrivacy || onOpenTerms) && (
            <div className="mt-2.5 flex items-center justify-center gap-3 text-[10.5px] sm:text-[11px] text-white/75">
              {onOpenPrivacy && (
                <button onClick={onOpenPrivacy} className="hover:text-white hover:underline cursor-pointer">
                  プライバシーポリシー
                </button>
              )}
              {onOpenPrivacy && onOpenTerms && <span className="text-white/35" aria-hidden="true">・</span>}
              {onOpenTerms && (
                <button onClick={onOpenTerms} className="hover:text-white hover:underline cursor-pointer">
                  サイト利用規約
                </button>
              )}
            </div>
          )}

          <p className="mt-2.5 text-[10px] sm:text-[11px] text-white/70 font-latin tracking-wide">
            © Iwate Prefectural Hanamaki Agricultural High School Alumni Association.
          </p>
        </div>
      </div>
    </footer>
  );
}
