import React, { useRef, useState } from 'react';
import { Star, Search, UserCheck, ChevronRight } from 'lucide-react';
import {
  ALUMNI_JOBS,
  MARCHE_SHOPS,
  AlumniJob,
  MarcheShop,
} from '../data/siteData';
import { PageId } from '../types';
import { SparkleIcon, SproutDoodle } from '../components/BotanicalIcons';
import { AutoSlideCarousel } from '../components/AutoSlideCarousel';
import { useHeroGsap } from '../hooks/useHeroGsap';

interface MarchePageProps {
  searchInputRef: React.RefObject<HTMLInputElement | null>;
  onOpenShop: (shop: MarcheShop) => void;
  onOpenJob: (job: AlumniJob) => void;
  onNavigate: (page: PageId) => void;
}

const MARCHE_TABS = [
  'ALL',
  '農園・直売所',
  '食品・加工',
  '飲食・カフェ',
  '起業・サービス',
  '求人・インターン',
] as const;

const SEARCH_TAGS = [
  '#花巻の農家',
  '#若手起業家',
  '#お取り寄せ',
  '#カフェ',
  '#農業資材',
  '#Uターン',
];

export function MarchePage({
  searchInputRef,
  onOpenShop,
  onOpenJob,
  onNavigate,
}: MarchePageProps) {
  const [activeTab, setActiveTab] = useState<string>('ALL');
  const [query, setQuery] = useState('');
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const filteredShops = MARCHE_SHOPS.filter((shop) => {
    if (activeTab !== 'ALL' && activeTab !== '求人・インターン' && shop.category !== activeTab) {
      return false;
    }
    if (activeTag && !shop.tags.includes(activeTag)) {
      return false;
    }
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      return (
        shop.name.toLowerCase().includes(q) ||
        shop.description.toLowerCase().includes(q) ||
        shop.category.toLowerCase().includes(q) ||
        shop.tags.some((t) => t.toLowerCase().includes(q))
      );
    }
    return true;
  });

  // Show the 2 signature PICKUP shops first when ALL & no filter on mobile, or all matching
  const displayShops =
    activeTab === 'ALL' && !query.trim() && !activeTag
      ? MARCHE_SHOPS
      : filteredShops;

  const heroRef = useRef<HTMLElement | null>(null);
  useHeroGsap(heroRef);

  return (
    <div className="w-full overflow-x-clip">
      {/* Playful 4-Corner Alumni Collage Hero matching IMG_4661 */}
      <section ref={heroRef} className="relative bg-[#FDFBF3] overflow-hidden border-b border-[#1F2A22]/8">
        <div className="max-w-5xl mx-auto relative py-8 sm:py-12 px-4 sm:px-6">
          {/* Corner Alumni Photo Medallions matching IMG_4661 */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            {/* Top-left farmer with apples */}
            <img
              data-gsap="hero-media"
              src="/assets/crops/marche_hero_tl.jpg"
              alt=""
              className="absolute -top-2 -left-2 sm:left-2 w-[96px] sm:w-[148px] h-[108px] sm:h-[158px] object-cover rounded-br-[36px] opacity-95 will-change-transform"
              referrerPolicy="no-referrer"
            />
            {/* Top-right baker */}
            <img
              data-gsap="hero-media"
              src="/assets/crops/marche_hero_tr.jpg"
              alt=""
              className="absolute -top-2 -right-2 sm:right-2 w-[96px] sm:w-[148px] h-[108px] sm:h-[158px] object-cover rounded-bl-[36px] opacity-95 will-change-transform"
              referrerPolicy="no-referrer"
            />
            {/* Bottom-left smiling farmers */}
            <img
              data-gsap="hero-media"
              src="/assets/crops/marche_hero_bl.jpg"
              alt=""
              className="absolute -bottom-2 -left-2 sm:left-2 w-[132px] sm:w-[200px] h-[86px] sm:h-[126px] object-cover rounded-tr-[36px] opacity-95 will-change-transform"
              referrerPolicy="no-referrer"
            />
            {/* Bottom-right food shop alumni */}
            <img
              data-gsap="hero-media"
              src="/assets/crops/marche_hero_br.jpg"
              alt=""
              className="absolute -bottom-2 -right-2 sm:right-2 w-[132px] sm:w-[200px] h-[86px] sm:h-[126px] object-cover rounded-tl-[36px] opacity-95 will-change-transform"
              referrerPolicy="no-referrer"
            />
            {/* Soft center readability glow */}
            <div className="absolute inset-0 bg-radial from-[#FDFBF3] via-[#FDFBF3]/88 to-transparent" />
          </div>

          {/* Centered Crisp Typography */}
          <div className="relative z-10 max-w-xl mx-auto text-center py-6 sm:py-8 px-4 rounded-3xl bg-[#FDFBF3]/82 backdrop-blur-[2px]">
            <p
              data-gsap="hero-copy"
              className="font-display font-bold text-[13px] sm:text-[16px] text-[#223026] whitespace-nowrap jp-palt"
            >
              買って、つながって、応援！
            </p>
            <div className="mt-1 flex items-center justify-center gap-1.5">
              <span data-gsap="hero-sparkle" className="inline-block shrink-0">
                <SparkleIcon className="w-4 h-4" />
              </span>
              <h2 className="font-display font-black text-[23px] min-[390px]:text-[26px] sm:text-[40px] tracking-[-0.025em] text-[#101B13] overflow-hidden jp-palt">
                <span data-gsap="hero-line" className="inline-block whitespace-nowrap">
                  花農お仕事マルシェ
                </span>
              </h2>
              <span data-gsap="hero-sparkle" className="inline-block shrink-0">
                <SparkleIcon className="w-4 h-4" />
              </span>
            </div>
            <p
              data-gsap="hero-copy"
              className="mt-1.5 text-[11.5px] sm:text-[14px] leading-[1.6] font-medium text-[#3B483E] jp-palt"
            >
              <span className="jp-phrase">全国で活躍する同窓生の</span>
              <span className="jp-phrase">農園・ショップ・企業が大集合！</span>
            </p>
            <div data-gsap="hero-copy" className="mt-2 flex justify-center">
              <SproutDoodle className="w-6 h-6" />
            </div>
          </div>
        </div>
      </section>

      {/* Category Underline Tab Bar */}
      <div className="bg-white border-b border-[#1F2A22]/10 sticky top-[56px] lg:top-[101px] z-30">
        <div className="max-w-5xl mx-auto px-3 sm:px-6 flex items-center gap-4 sm:gap-7 overflow-x-auto no-scrollbar">
          {MARCHE_TABS.map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                onClick={() => {
                  setActiveTab(tab);
                  if (tab === '求人・インターン') {
                    const el = document.getElementById('marche-jobs');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className={`py-3 text-[12px] sm:text-[13.5px] font-bold whitespace-nowrap shrink-0 border-b-[2.5px] transition-colors cursor-pointer ${
                  active
                    ? 'border-[#195E2F] text-[#195E2F]'
                    : 'border-transparent text-[#4B584E] hover:text-[#195E2F]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-3.5 sm:px-6 py-5 sm:py-8 space-y-6 sm:space-y-8">
        {/* PICKUP | 注目の同窓生ショップ */}
        <section>
          <div className="flex items-center justify-between mb-3.5">
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-[#F2B830] fill-[#F2B830] shrink-0" />
              <h2 className="font-latin font-extrabold text-[15px] min-[390px]:text-[16px] sm:text-[19px] text-[#1A241D] whitespace-nowrap">
                PICKUP
              </h2>
              <span className="h-4 w-px bg-[#1F2A22]/25 shrink-0" aria-hidden="true" />
              <span className="font-display font-bold text-[14px] min-[390px]:text-[15px] sm:text-[18px] text-[#1A241D] whitespace-nowrap jp-palt">
                注目の同窓生ショップ
              </span>
            </div>
            {(activeTag || query) && (
              <button
                onClick={() => {
                  setActiveTag(null);
                  setQuery('');
                  setActiveTab('ALL');
                }}
                className="text-xs font-bold text-[#195E2F] hover:underline cursor-pointer"
              >
                絞り込み解除
              </button>
            )}
          </div>

          {displayShops.length === 0 ? (
            <div className="hananou-card rounded-2xl p-8 text-center">
              <p className="text-sm font-bold text-[#4C584F]">
                条件に一致する同窓生ショップが見つかりませんでした。
              </p>
              <button
                onClick={() => {
                  setActiveTag(null);
                  setQuery('');
                  setActiveTab('ALL');
                }}
                className="mt-3 px-4 py-2 rounded-full bg-[#195E2F] text-white text-xs font-bold cursor-pointer"
              >
                すべてのショップを表示
              </button>
            </div>
          ) : displayShops.length === 1 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {displayShops.map((shop) => (
                <article
                  key={shop.id}
                  className="hananou-card hananou-card-hover rounded-2xl overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[16/10] bg-[#EAE7D8] overflow-hidden">
                      <img
                        src={shop.image}
                        alt={shop.name}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <span
                        className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-bold text-white shadow-xs"
                        style={{ backgroundColor: shop.badgeColor }}
                      >
                        {shop.badge}
                      </span>
                    </div>

                    <div className="p-2.5 sm:p-3.5">
                      <h3 className="font-display font-extrabold text-[12px] min-[390px]:text-[12.5px] sm:text-[14.5px] leading-snug text-[#1A241D] jp-palt">
                        {shop.name}
                      </h3>
                      <p className="mt-1 text-[10.5px] sm:text-[12px] leading-[1.48] text-[#4C584F] jp-palt">
                        {shop.description}
                      </p>

                      {shop.perkTags.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1">
                          {shop.perkTags.map((tag) => (
                            <span
                              key={tag.label}
                              className="px-2 py-0.5 rounded-full text-[9.5px] sm:text-[10.5px] font-bold whitespace-nowrap"
                              style={{ backgroundColor: tag.bg, color: tag.text }}
                            >
                              {tag.label}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="px-2.5 pb-3 sm:px-3.5 sm:pb-3.5">
                    <button
                      onClick={() => onOpenShop(shop)}
                      className="w-full py-2 px-1.5 sm:px-2 rounded-xl border border-[#195E2F] text-[#195E2F] hover:bg-[#EBF6EE] font-bold text-[9.5px] min-[390px]:text-[10.5px] sm:text-[12px] tracking-tight transition-colors cursor-pointer whitespace-nowrap jp-palt"
                    >
                      {shop.ctaLabel}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <AutoSlideCarousel
              ariaLabel="注目の同窓生ショップ"
              intervalMs={4000}
              gapClassName="gap-3 sm:gap-4"
            >
              {displayShops.map((shop) => (
                <article
                  key={shop.id}
                  className="hananou-card hananou-card-hover shrink-0 w-[calc(50%-6px)] min-w-[170px] sm:w-[248px] lg:w-[290px] snap-start rounded-2xl overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[16/10] bg-[#EAE7D8] overflow-hidden">
                      <img
                        src={shop.image}
                        alt={shop.name}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <span
                        className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-bold text-white shadow-xs"
                        style={{ backgroundColor: shop.badgeColor }}
                      >
                        {shop.badge}
                      </span>
                    </div>

                    <div className="p-2.5 sm:p-3.5">
                      <h3 className="font-display font-extrabold text-[12px] min-[390px]:text-[12.5px] sm:text-[14.5px] leading-snug text-[#1A241D] jp-palt">
                        {shop.name}
                      </h3>
                      <p className="mt-1 text-[10.5px] sm:text-[12px] leading-[1.48] text-[#4C584F] jp-palt">
                        {shop.description}
                      </p>

                      {shop.perkTags.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1">
                          {shop.perkTags.map((tag) => (
                            <span
                              key={tag.label}
                              className="px-2 py-0.5 rounded-full text-[9.5px] sm:text-[10.5px] font-bold whitespace-nowrap"
                              style={{ backgroundColor: tag.bg, color: tag.text }}
                            >
                              {tag.label}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="px-2.5 pb-3 sm:px-3.5 sm:pb-3.5">
                    <button
                      onClick={() => onOpenShop(shop)}
                      className="w-full py-2 px-1.5 sm:px-2 rounded-xl border border-[#195E2F] text-[#195E2F] hover:bg-[#EBF6EE] font-bold text-[9.5px] min-[390px]:text-[10.5px] sm:text-[12px] tracking-tight transition-colors cursor-pointer whitespace-nowrap jp-palt"
                    >
                      {shop.ctaLabel}
                    </button>
                  </div>
                </article>
              ))}
            </AutoSlideCarousel>
          )}
        </section>

        {/* キーワードや業種から探す */}
        <section className="hananou-card rounded-2xl p-4 sm:p-5">
          <div className="flex items-center gap-1.5 font-display font-extrabold text-[13.5px] sm:text-[15.5px] text-[#1A241D]">
            <Search className="w-4 h-4 text-[#195E2F]" />
            <span>キーワードや業種から探す</span>
          </div>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="mt-2.5 flex items-center gap-2"
          >
            <input
              ref={searchInputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="入力してください...（例：リンゴ、パン、カフェ）"
              className="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl bg-[#FAFAF6] border border-[#1F2A22]/15 text-[13px] sm:text-[14px] focus:outline-none focus:border-[#195E2F] focus:ring-2 focus:ring-[#195E2F]/15"
            />
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-[#195E2F] hover:bg-[#144B25] text-white font-bold text-[13px] sm:text-[14px] transition-colors cursor-pointer shrink-0"
            >
              検索
            </button>
          </form>

          <div className="mt-3 flex flex-wrap gap-1.5 sm:gap-2">
            {SEARCH_TAGS.map((tag) => {
              const selected = activeTag === tag;
              return (
                <button
                  key={tag}
                  onClick={() => setActiveTag(selected ? null : tag)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] sm:text-[12px] font-bold transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#195E2F] text-white'
                      : 'bg-[#EEF1EC] text-[#354238] hover:bg-[#E1EAE3]'
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </section>

        {/* 同窓生求人・インターン・キャリア相談 */}
        <section id="marche-jobs" className="scroll-mt-36">
          <div className="flex items-center gap-2 mb-3">
            <UserCheck className="w-5 h-5 text-[#195E2F] shrink-0" />
            <h2 className="font-display font-extrabold text-[14px] min-[390px]:text-[15.5px] sm:text-[18.5px] text-[#1A241D] whitespace-nowrap jp-palt">
              同窓生求人・インターン・キャリア相談
            </h2>
          </div>

          <div className="space-y-2.5">
            {ALUMNI_JOBS.map((job) => (
              <button
                key={job.id}
                onClick={() => onOpenJob(job)}
                className="w-full hananou-card hananou-card-hover rounded-2xl px-4 py-3.5 sm:px-5 sm:py-4 flex items-center justify-between gap-3 text-left cursor-pointer"
              >
                <span className="font-bold text-[12.5px] sm:text-[14.5px] text-[#1A241D]">
                  {job.title}
                </span>
                <ChevronRight className="w-4 h-4 text-[#7A877D] shrink-0" />
              </button>
            ))}
          </div>

          <div className="mt-5 text-center">
            <button
              onClick={() => onNavigate('contact')}
              className="px-6 py-2.5 rounded-xl bg-white hover:bg-[#EBF6EE] border-2 border-[#195E2F] text-[#195E2F] font-bold text-[12.5px] sm:text-[14px] transition-colors cursor-pointer"
            >
              お仕事掲載・求人の相談はこちら
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
