import React, { useRef } from 'react';
import { Sun, CheckCircle2 } from 'lucide-react';
import { U30_CIRCLES, U30_EVENTS, CircleGroup, U30Event } from '../data/siteData';
import { LineIcon, SparkleIcon, SproutDoodle } from '../components/BotanicalIcons';
import { AutoSlideCarousel } from '../components/AutoSlideCarousel';
import { useHeroGsap } from '../hooks/useHeroGsap';

interface U30PageProps {
  bookedEventIds: string[];
  joinedCircleIds: string[];
  onOpenEvent: (event: U30Event) => void;
  onOpenCircle: (circle: CircleGroup) => void;
  onOpenLineModal: () => void;
}

export function U30Page({
  bookedEventIds,
  joinedCircleIds,
  onOpenEvent,
  onOpenCircle,
  onOpenLineModal,
}: U30PageProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  useHeroGsap(heroRef);

  return (
    <div className="w-full overflow-x-clip">
      {/* Playful U-30 Hero Banner matching IMG_4656 */}
      <section ref={heroRef} className="relative bg-[#FFF8EB] overflow-hidden border-b border-[#1F2A22]/6">
        {/* Organic decorative pastel corner shapes */}
        <svg
          viewBox="0 0 800 340"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 w-full h-full"
          aria-hidden="true"
        >
          <path d="M0,0 L210,0 C175,55 95,62 0,118 Z" fill="#F68459" opacity="0.88" />
          <path d="M560,0 L800,0 L800,155 C725,130 665,65 560,0 Z" fill="#F9C943" opacity="0.9" />
          <path d="M0,210 C85,225 145,275 215,340 L0,340 Z" fill="#77B96F" opacity="0.82" />
          <path d="M440,340 C540,285 680,255 800,220 L800,340 Z" fill="#8CC56A" opacity="0.72" />
          <path
            d="M160,12 C230,68 310,48 370,6"
            stroke="#F4C753"
            strokeWidth="3"
            fill="none"
            opacity="0.7"
          />
        </svg>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
          <div className="grid grid-cols-12 items-center gap-3 sm:gap-8">
            {/* Left Copy */}
            <div className="col-span-6 sm:col-span-6 lg:col-span-7">
              <p
                data-gsap="hero-copy"
                className="font-display font-bold text-[11.5px] sm:text-[15px] text-[#28332B]"
              >
                若手同窓生の「つながる」場所。
              </p>
              <h2 className="mt-1 font-display font-black text-[22px] sm:text-[36px] lg:text-[42px] leading-[1.18] tracking-[-0.025em] text-[#101B13] overflow-hidden">
                <span data-gsap="hero-line" className="inline-block">
                  U-30花農サークル
                </span>
              </h2>
              <p
                data-gsap="hero-copy"
                className="mt-2.5 text-[11px] sm:text-[14px] leading-[1.6] text-[#354238]"
              >
                U-30世代（卒業1〜12年目）のための交流・イベント情報。同期も先輩も、ゆるっとつながろう！
              </p>

              <div
                data-gsap="hero-cta"
                className="mt-3.5 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/95 border border-[#EE7F50] text-[#D96030] font-bold text-[11.5px] sm:text-[13px] shadow-xs"
              >
                <Sun className="w-4 h-4 text-[#F3B032] fill-[#F3B032]" />
                <span>U-30限定</span>
              </div>
            </div>

            {/* Right 3-Polaroid Photo Cluster */}
            <div className="col-span-6 sm:col-span-6 lg:col-span-5 flex justify-end">
              <div className="relative w-full max-w-[210px] sm:max-w-[300px] lg:max-w-[340px]">
                <img
                  data-gsap="hero-media"
                  src="/assets/crops/u30_hero_photos.jpg"
                  alt="U-30花農サークルの仲間たち"
                  className="w-full h-auto rounded-2xl shadow-md object-cover will-change-transform"
                  referrerPolicy="no-referrer"
                />
                <span data-gsap="hero-float" className="absolute -bottom-3 -left-4 hidden sm:block">
                  <SproutDoodle className="w-6 h-6" />
                </span>
                <span data-gsap="hero-sparkle" className="absolute -top-2 -left-3 inline-block">
                  <SparkleIcon className="w-4 h-4" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* UPCOMING EVENTS | 注目イベント */}
      <section className="max-w-5xl mx-auto px-3.5 sm:px-6 pt-6 sm:pt-9 pb-7">
        <div className="flex items-center gap-2.5 mb-4">
          <h2 className="font-latin font-extrabold text-[17px] sm:text-[21px] tracking-tight text-[#1F2A22]">
            UPCOMING EVENTS
          </h2>
          <span className="h-4 w-px bg-[#1F2A22]/25" aria-hidden="true" />
          <span className="font-display font-bold text-[15px] sm:text-[18px] text-[#1F2A22]">
            注目イベント
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
          {U30_EVENTS.map((evt) => {
            const isBooked = bookedEventIds.includes(evt.id);
            return (
              <article
                key={evt.id}
                className="hananou-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF6E41] text-white font-latin font-bold text-[11px] sm:text-[12px] tracking-wide tabular-nums">
                      <span>{evt.code}</span>
                      <span className="opacity-60">|</span>
                      <span>{evt.dateTimeLabel}</span>
                    </span>
                    {isBooked && (
                      <span className="inline-flex items-center gap-1 text-[11.5px] font-bold text-[#195E2F]">
                        <CheckCircle2 className="w-4 h-4 text-[#51A126]" />
                        予約済み
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2.5 font-display font-extrabold text-[15.5px] sm:text-[18px] leading-snug text-[#1F2A22] jp-palt">
                    {evt.title}
                  </h3>
                  <p className="mt-1 text-[11.5px] sm:text-[13px] text-[#4C584F] leading-relaxed jp-phrase">
                    {evt.cardSubtitle || evt.subtitle}
                  </p>

                  <div className="mt-3.5 grid grid-cols-12 gap-3 sm:gap-4 items-stretch">
                    <div className="col-span-6 rounded-xl overflow-hidden bg-[#EFECE0]">
                      <img
                        src={evt.image}
                        alt={evt.title}
                        className="w-full h-full min-h-[112px] sm:min-h-[132px] object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="col-span-6 flex flex-col justify-between gap-2.5 min-w-0">
                      <dl className="text-[11px] min-[390px]:text-[11.5px] sm:text-[12.5px] leading-[1.65] text-[#2F3B32] space-y-0.5 tabular-nums jp-palt">
                        <div className="whitespace-nowrap truncate">会場：{evt.cardVenue || evt.venue}</div>
                        <div className="whitespace-nowrap truncate">会費：{evt.cardFee || evt.fee}</div>
                        {(evt.cardTarget || evt.target) && (
                          <div className="whitespace-nowrap truncate">対象：{evt.cardTarget || evt.target}</div>
                        )}
                      </dl>

                      <button
                        onClick={() => onOpenEvent(evt)}
                        className={`w-full py-2.5 px-1.5 sm:px-2.5 rounded-xl font-bold leading-[1.35] text-center transition-all active:scale-[0.98] cursor-pointer shadow-xs ${
                          isBooked
                            ? 'bg-[#E3F3E8] text-[#195E2F] border border-[#195E2F]/20 text-[11px] sm:text-[12.5px]'
                            : 'bg-[#FF6E41] hover:bg-[#EB5B2E] text-white'
                        }`}
                      >
                        {isBooked ? (
                          <span className="whitespace-nowrap">予約内容を確認・変更</span>
                        ) : evt.ctaSubLabel ? (
                          <span className="flex flex-col items-center">
                            <span className="text-[11.5px] sm:text-[13px] whitespace-nowrap">
                              {evt.ctaMainLabel}
                            </span>
                            <span className="text-[9.5px] min-[390px]:text-[10px] sm:text-[11px] font-bold opacity-95 whitespace-nowrap tracking-tight jp-palt">
                              {evt.ctaSubLabel}
                            </span>
                          </span>
                        ) : (
                          <span className="text-[12px] sm:text-[13px] whitespace-nowrap">
                            {evt.ctaLabel}
                          </span>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* U-30サークル・活動グループ (Warm Wheat Band #F8EFD2) */}
      <section className="bg-[#F8EFD2] py-6 sm:py-9 border-y border-[#1F2A22]/6">
        <div className="max-w-5xl mx-auto px-3.5 sm:px-6">
          <h2 className="font-display font-extrabold text-[16px] sm:text-[20px] text-[#1F2A22] mb-3.5">
            U-30サークル・活動グループ
          </h2>

          <AutoSlideCarousel
            ariaLabel="U-30サークル・活動グループ一覧"
            intervalMs={3800}
            gapClassName="gap-3 sm:gap-5"
          >
            {U30_CIRCLES.map((circle) => {
              const joined = joinedCircleIds.includes(circle.id);
              const memberCount = circle.members + (joined ? 1 : 0);
              return (
                <button
                  key={circle.id}
                  onClick={() => onOpenCircle(circle)}
                  className="hananou-card hananou-card-hover shrink-0 w-[188px] sm:w-[252px] lg:w-[300px] snap-start rounded-2xl overflow-hidden text-left flex flex-col cursor-pointer group"
                >
                  <div className="w-full aspect-[3/2] overflow-hidden bg-[#EAE5D0]">
                    <img
                      src={circle.image}
                      alt={circle.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-2.5 sm:p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-1">
                        <h3 className="font-display font-extrabold text-[12.5px] sm:text-[15px] text-[#1F2A22] jp-palt">
                          {circle.title}
                        </h3>
                        {joined && (
                          <span className="text-[10px] font-bold text-[#195E2F] bg-[#E3F3E8] px-1.5 py-0.5 rounded-full shrink-0">
                            参加中
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-[10.5px] sm:text-[12px] text-[#667368] tabular-nums">
                        メンバー：{memberCount}名
                      </p>
                      <p className="mt-1.5 text-[10.5px] sm:text-[12.5px] leading-[1.45] text-[#354238] jp-palt">
                        {circle.summary}
                      </p>
                    </div>
                    <span className="mt-2.5 text-[11px] font-bold text-[#195E2F] hidden sm:inline-block">
                      詳しく見る・参加する →
                    </span>
                  </div>
                </button>
              );
            })}
          </AutoSlideCarousel>
        </div>
      </section>

      {/* LINEオープンチャットに参加しよう！ */}
      <section className="max-w-5xl mx-auto px-3.5 sm:px-6 pt-7 sm:pt-10 pb-2">
        <h2 className="font-display font-extrabold text-[16px] sm:text-[20px] text-[#1F2A22] mb-3.5">
          LINEオープンチャットに参加しよう！
        </h2>

        <div className="rounded-2xl bg-[#06C755] p-4 sm:p-6 text-white shadow-sm shadow-[#06C755]/25">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <LineIcon className="w-11 h-11 sm:w-13 sm:h-13 shrink-0 shadow-xs" />
              <div>
                <h3 className="font-display font-extrabold text-[14.5px] sm:text-[17px] leading-snug">
                  U-30限定オープンチャット
                  <span className="font-medium text-[12px] sm:text-[13.5px] ml-1">
                    （匿名参加OK）
                  </span>
                </h3>
                <p className="mt-0.5 text-[11.5px] sm:text-[13px] text-white/90">
                  イベント情報や日常の気軽なやり取りはこちらから！
                </p>
              </div>
            </div>

            <button
              onClick={onOpenLineModal}
              className="w-full sm:w-auto sm:min-w-[220px] py-3 px-6 rounded-xl bg-white hover:bg-[#F5FBF6] active:scale-[0.98] text-[#195E2F] font-extrabold text-[13.5px] sm:text-[14px] transition-all cursor-pointer shadow-xs whitespace-nowrap"
            >
              LINEオープンチャットに入る
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
