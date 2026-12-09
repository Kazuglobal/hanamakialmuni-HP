import React, { useRef } from 'react';
import {
  CreditCard,
  HeartHandshake,
  Landmark,
  MessageCircle,
} from 'lucide-react';
import { SupportProject } from '../types';
import { SparkleIcon, SproutDoodle } from '../components/BotanicalIcons';
import { useHeroGsap } from '../hooks/useHeroGsap';

interface SupportFundPageProps {
  projects: SupportProject[];
  totalRaisedBonus: number;
  onOpenDonate: (project?: SupportProject, method?: string) => void;
}

export function SupportFundPage({
  projects,
  totalRaisedBonus,
  onOpenDonate,
}: SupportFundPageProps) {
  const totalSupport = 3240000 + totalRaisedBonus;
  const heroRef = useRef<HTMLElement | null>(null);
  useHeroGsap(heroRef);

  return (
    <div className="w-full overflow-x-clip">
      {/* Hero Photo Triptych + Headline + KPI Summary matching IMG_4660 */}
      <section ref={heroRef} className="relative bg-[#FDFBF3] pb-6 sm:pb-9">
        <div className="max-w-5xl mx-auto lg:px-6 lg:pt-5">
          <div className="relative overflow-hidden lg:rounded-3xl lg:shadow-md">
            <img
              data-gsap="hero-media"
              src="/assets/crops/support_hero_triptych.jpg"
              alt="実習・部活動・研究に取り組む花巻農業高校の現役生たち"
              className="w-full h-auto block object-cover will-change-transform"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        <div className="relative max-w-4xl mx-auto px-3.5 sm:px-6 pt-5 sm:pt-7 text-center">
          <div className="flex items-center justify-center gap-1.5 sm:gap-2">
            <span data-gsap="hero-sparkle" className="inline-block shrink-0">
              <SparkleIcon className="w-4 h-4 sm:w-5 sm:h-5" />
            </span>
            <h2 className="font-display font-black text-[19px] min-[390px]:text-[21px] sm:text-[34px] lg:text-[40px] leading-[1.32] tracking-[-0.025em] text-[#101B13]">
              <span className="block overflow-hidden">
                <span data-gsap="hero-line" className="inline-block whitespace-nowrap">
                  現役生を応援！
                </span>
              </span>
              <span className="block overflow-hidden">
                <span data-gsap="hero-line" className="inline-block whitespace-nowrap">
                  未来の花農をみんなで育てよう。
                </span>
              </span>
            </h2>
            <span data-gsap="hero-sparkle" className="inline-block shrink-0">
              <SparkleIcon className="w-4 h-4 sm:w-5 sm:h-5" />
            </span>
          </div>
          <p
            data-gsap="hero-copy"
            className="mt-2 text-[11px] min-[390px]:text-[12px] sm:text-[14px] text-[#3B4A3F] font-bold leading-[1.55] jp-palt"
          >
            <span className="jp-phrase">後輩たちの学びと挑戦を支える、</span>
            <span className="jp-phrase">同窓会応援プロジェクト</span>
          </p>

          {/* Warm Wheat KPI Card */}
          <div data-gsap="hero-card" className="mt-4 max-w-xl mx-auto relative">
            <SproutDoodle className="w-6 h-6 absolute -left-2 -top-4 hidden sm:block" />
            <div className="rounded-2xl bg-[#F8EFD2] border border-[#E6D7AA] py-3.5 px-2 sm:px-4 grid grid-cols-2 divide-x divide-[#1F2A22]/15 items-center overflow-hidden">
              <div className="px-1.5 sm:px-3 min-w-0">
                <div className="text-[10.5px] sm:text-[12px] text-[#4C5A50] font-bold whitespace-nowrap">
                  令和7年度 支援総額
                </div>
                <div className="mt-1 font-latin font-black text-[17px] min-[390px]:text-[19.5px] sm:text-[27px] text-[#101B13] tabular-nums whitespace-nowrap leading-none">
                  {totalSupport.toLocaleString()}
                  <span className="text-[12px] sm:text-[16px] font-black ml-0.5">円</span>
                </div>
              </div>
              <div className="px-1.5 sm:px-3 min-w-0">
                <div className="text-[10.5px] sm:text-[12px] text-[#4C5A50] font-bold whitespace-nowrap">
                  支援実績
                </div>
                <div className="mt-1 font-display font-black text-[12px] min-[390px]:text-[13.5px] sm:text-[21px] text-[#101B13] tabular-nums whitespace-nowrap tracking-tight leading-none jp-palt">
                  12団体・プロジェクト
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 募集中・支援プロジェクト */}
      <section className="relative py-5 sm:py-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-8 top-4 w-24 sm:w-44 h-44 rounded-r-full bg-[#6BC3C7]/45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 top-0 w-24 sm:w-44 h-44 rounded-l-full bg-[#77C07D]/45"
        />

        <div className="relative z-10 max-w-5xl mx-auto px-3.5 sm:px-6">
          <h2 className="font-display font-extrabold text-[17px] sm:text-[21px] text-center text-[#1A241D] mb-4 sm:mb-6">
            募集中・支援プロジェクト
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
            {projects.map((proj, idx) => {
              const pct = Math.min(100, Math.round((proj.currentAmount / proj.targetAmount) * 100));
              const isFullSpanOnDesktop = idx === 2;
              return (
                <article
                  key={proj.id}
                  className={`hananou-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between ${
                    isFullSpanOnDesktop ? 'lg:col-span-2' : ''
                  }`}
                >
                  <div>
                    <span
                      className="inline-block px-3 py-0.5 rounded-full text-[10.5px] sm:text-[11.5px] font-bold text-white"
                      style={{ backgroundColor: proj.badgeColor }}
                    >
                      {proj.badge}
                    </span>

                    <h3 className="mt-2 font-display font-extrabold text-[15.5px] sm:text-[18px] text-[#1A241D]">
                      {proj.title}
                    </h3>

                    {proj.image ? (
                      <>
                        <div className="mt-3 rounded-xl overflow-hidden bg-[#EAE7D8]">
                          <img
                            src={proj.image}
                            alt={proj.title}
                            className="w-full h-auto max-h-[175px] object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>

                        {/* Gradient Progress Bar matching IMG_4660 */}
                        <div className="mt-3.5">
                          <div className="w-full h-2.5 rounded-full bg-[#ECE9DC] overflow-hidden">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-[#45A158] via-[#8EC04B] to-[#F3B73E] transition-all duration-500"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                          <div className="mt-1.5 flex items-center justify-between text-[11px] sm:text-[12.5px] tabular-nums">
                            <span className="text-[#556158] font-medium">
                              目標 {proj.targetAmount.toLocaleString()}円
                            </span>
                            <span className="font-extrabold text-[#1A241D]">
                              現在 {proj.currentAmount.toLocaleString()}円 ({pct}%)
                            </span>
                          </div>
                        </div>
                      </>
                    ) : (
                      <p className="mt-2 text-[12px] sm:text-[13.5px] text-[#4C584F] leading-relaxed">
                        {proj.summary}
                      </p>
                    )}
                  </div>

                  <button
                    onClick={() => onOpenDonate(proj)}
                    className={`mt-3.5 w-full py-2.5 sm:py-3 rounded-full font-bold text-[13px] sm:text-[14px] transition-all active:scale-[0.98] cursor-pointer ${
                      proj.isOutlineCta
                        ? 'bg-white border-2 border-[#FF6E41] text-[#D9532A] hover:bg-[#FFF3EE]'
                        : 'bg-[#FF6E41] hover:bg-[#EA592C] text-white shadow-xs'
                    }`}
                  >
                    {proj.ctaLabel}
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 支援の方法（選べる寄付）— Fresh Mint Band #E3F3E8 */}
      <section className="bg-[#E3F3E8] py-6 sm:py-9 border-y border-[#195E2F]/10">
        <div className="max-w-5xl mx-auto px-3.5 sm:px-6">
          <h2 className="font-display font-extrabold text-[16px] sm:text-[20px] text-center text-[#1A241D] mb-4">
            支援の方法（選べる寄付）
          </h2>

          <div className="grid grid-cols-3 gap-2 sm:gap-4">
            {[
              {
                icon: CreditCard,
                titleLine1: 'クレカ・',
                titleLine2: 'スマホ決済',
                subLine1: '1,000円から',
                subLine2: '応援可能',
                method: 'クレジットカード・スマホ決済',
              },
              {
                icon: HeartHandshake,
                titleLine1: 'ふるさと',
                titleLine2: '納税連携',
                subLine1: '花巻市で',
                subLine2: '母校を指定',
                method: 'ふるさと納税連携',
              },
              {
                icon: Landmark,
                titleLine1: '銀行振込・',
                titleLine2: '会費納入',
                subLine1: 'ゆうちょ・',
                subLine2: '岩手銀行',
                method: '銀行振込・会費納入',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.method}
                  onClick={() => onOpenDonate(projects[0], item.method)}
                  className="bg-white hananou-card-hover rounded-2xl px-2 py-3.5 sm:p-5 flex flex-col items-center justify-center text-center border border-[#195E2F]/10 cursor-pointer overflow-hidden min-w-0"
                >
                  <Icon className="w-7 h-7 sm:w-8 sm:h-8 text-[#2D7E4A] stroke-[1.8] shrink-0" />
                  <span className="mt-2 font-display font-extrabold text-[11px] sm:text-[14px] text-[#1A241D] leading-[1.3] tracking-tight jp-palt">
                    <span>{item.titleLine1}</span>
                    <br className="sm:hidden" />
                    <span>{item.titleLine2}</span>
                  </span>
                  <span className="mt-1 text-[9.5px] sm:text-[11.5px] text-[#556158] leading-[1.35] tracking-tight jp-palt">
                    <span>{item.subLine1}</span>
                    <br className="sm:hidden" />
                    <span>{item.subLine2}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-4 max-w-xl mx-auto">
            <button
              onClick={() => onOpenDonate(projects[0], 'クレジットカード・スマホ決済')}
              className="w-full py-3 rounded-full bg-[#FF6E41] hover:bg-[#EA592C] active:scale-[0.98] text-white font-extrabold text-[13.5px] sm:text-[15px] shadow-sm transition-all cursor-pointer"
            >
              今すぐオンラインで寄付する
            </button>
          </div>
        </div>
      </section>

      {/* 支援レポート＆後輩からのありがとう */}
      <section className="max-w-5xl mx-auto px-3.5 sm:px-6 pt-7 sm:pt-9 pb-2">
        <h2 className="font-display font-extrabold text-[16px] sm:text-[20px] text-center text-[#1A241D] mb-4">
          支援レポート＆後輩からのありがとう
        </h2>

        <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
          <div className="hananou-card rounded-2xl p-2.5 sm:p-3.5 flex items-center gap-2 sm:gap-3.5 overflow-hidden min-w-0">
            <img
              src="/assets/crops/support_tractor.jpg"
              alt="更新された実習用トラクター"
              className="w-11 h-11 sm:w-16 sm:h-16 rounded-xl object-cover shrink-0"
              referrerPolicy="no-referrer"
            />
            <div className="flex-1 min-w-0">
              <div className="text-[9.5px] sm:text-[11px] text-[#667368] font-medium leading-tight">
                マイクロストーリー
              </div>
              <div className="mt-0.5 font-display font-extrabold text-[11.5px] sm:text-[15px] text-[#1A241D] leading-[1.3] tracking-tight jp-palt">
                <span>トラクター</span>
                <br className="sm:hidden" />
                <span>更新完了！</span>
              </div>
            </div>
          </div>

          <div className="hananou-card rounded-2xl p-2.5 sm:p-3.5 flex items-center gap-2 sm:gap-3.5 overflow-hidden min-w-0">
            <img
              src="/assets/crops/support_team.jpg"
              alt="全国大会ベスト8の報告写真"
              className="w-11 h-11 sm:w-16 sm:h-16 rounded-xl object-cover shrink-0"
              referrerPolicy="no-referrer"
            />
            <div className="flex-1 min-w-0">
              <div className="text-[9.5px] sm:text-[11px] text-[#667368] font-medium leading-tight">
                マイクロストーリー
              </div>
              <div className="mt-0.5 font-display font-extrabold text-[11.5px] sm:text-[15px] text-[#1A241D] leading-[1.3] tracking-tight jp-palt">
                <span>全国大会</span>
                <br className="sm:hidden" />
                <span>ベスト8報告！</span>
              </div>
            </div>
          </div>
        </div>

        {/* Student Council President Message */}
        <div className="mt-3 hananou-card rounded-2xl px-3.5 py-3.5 sm:px-5 sm:py-4 flex items-center gap-3 overflow-hidden">
          <div className="w-9 h-9 rounded-full bg-[#E3F3E8] text-[#195E2F] flex items-center justify-center shrink-0">
            <MessageCircle className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[10.5px] sm:text-[11.5px] text-[#667368] font-medium">
              生徒会長のメッセージ
            </div>
            <p className="mt-0.5 font-display font-extrabold text-[12.5px] sm:text-[15px] text-[#1A241D] leading-[1.45] jp-palt">
              <span className="jp-phrase">「先輩方の応援を胸に、</span>
              <span className="jp-phrase">日々全力で学んでいます！」</span>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
