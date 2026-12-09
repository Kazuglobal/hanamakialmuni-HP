import React, { useRef } from 'react';
import { ArrowRight, Calendar, Handshake } from 'lucide-react';
import { PageId } from '../types';
import { NEWS_ITEMS, STORIES, U30_EVENTS, NewsItem, StoryItem, U30Event } from '../data/siteData';
import {
  BriefcaseQuickIcon,
  CommunityGroupIcon,
  DigitalCardQuickIcon,
  FarmerQuickIcon,
  LeafBadgeIcon,
  LineIcon,
  MarcheBasketIcon,
  SproutDoodle,
} from '../components/BotanicalIcons';
import { AutoFlowSlider } from '../components/AutoFlowSlider';
import { useHeroGsap } from '../hooks/useHeroGsap';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onOpenLineModal: () => void;
  onOpenNews: (item: NewsItem) => void;
  onOpenStory: (story: StoryItem) => void;
  onOpenEvent: (event: U30Event) => void;
}

export function HomePage({
  onNavigate,
  onOpenLineModal,
  onOpenNews,
  onOpenStory,
  onOpenEvent,
}: HomePageProps) {
  const featuredStories = [
    {
      story: STORIES[0],
      image: '/assets/crops/home_story_takahashi.jpg',
      cardTitle: '【INTERVIEW】花巻の土地で、私らしい農業を。高橋さん(2020年卒)',
    },
    {
      story: STORIES[1],
      image: '/assets/crops/home_story_kenji.jpg',
      cardTitle: '【PROJECT】「下ノ畑ニ居リマス」賢治先生の家を未来へつなぐプロジェクト',
    },
    {
      story: STORIES[2],
      image: STORIES[2].image,
      cardTitle: '【CAREER】食と農で起業！Uターン卒業生が語る花巻のポテンシャル',
    },
    {
      story: STORIES[3],
      image: STORIES[3].image,
      cardTitle: '【CAMPUS】現役高校生とつくる「花農フェスタ」同窓会コラボレポート',
    },
  ];

  const heroScopeRef = useRef<HTMLDivElement | null>(null);
  useHeroGsap(heroScopeRef);

  return (
    <div className="w-full overflow-x-clip">
      <div ref={heroScopeRef}>
        {/* Hero Visual Collage Section */}
        <section className="relative bg-[#F8F6E9]">
          <div className="max-w-5xl mx-auto lg:px-6 lg:pt-5">
            <div className="w-full overflow-hidden lg:rounded-3xl lg:shadow-md bg-[#F8F6E9]">
              <img
                data-gsap="hero-media"
                src="/assets/crops/home_hero_collage.jpg"
                alt="花巻農業高校の同窓生・現役生・農場の笑顔コラージュ"
                className="w-full h-auto block object-cover will-change-transform"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Hero Typography & Dual CTAs */}
          <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-5 pb-6 sm:pt-8 sm:pb-8 text-center">
            <h1 className="font-display font-black text-[25px] min-[390px]:text-[28px] sm:text-[38px] lg:text-[46px] leading-[1.28] tracking-[-0.03em] text-[#101B13]">
              <span className="block overflow-hidden">
                <span data-gsap="hero-line" className="inline-block whitespace-nowrap">
                  土に学び、未来を耕す。
                </span>
              </span>
              <span className="block overflow-hidden">
                <span data-gsap="hero-line" className="inline-block whitespace-nowrap">
                  花農の絆は、ずっと続く。
                </span>
              </span>
            </h1>
            <p
              data-gsap="hero-copy"
              className="mt-2.5 text-[11px] min-[390px]:text-[11.5px] sm:text-[14px] text-[#354439] font-bold jp-phrase leading-[1.6]"
            >
              <span className="block sm:inline">岩手県立花巻農業高等学校 同窓会公式WEB</span>
              <span className="hidden sm:inline mx-1.5 text-[#8A998E]" aria-hidden="true">｜</span>
              <span className="block sm:inline">若手からシニアまで、つながる花農の輪</span>
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 sm:gap-4">
              <button
                data-gsap="hero-cta"
                onClick={() => onNavigate('u30')}
                className="inline-flex items-center justify-center gap-1.5 px-5 sm:px-7 py-2.5 sm:py-3 rounded-full bg-[#51A126] hover:bg-[#41861C] active:scale-[0.98] text-white font-extrabold text-[12.5px] sm:text-[14.5px] tracking-[0.01em] shadow-sm shadow-[#51A126]/30 transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>U-30若手コミュニティへ</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </button>

              <button
                data-gsap="hero-cta"
                onClick={onOpenLineModal}
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-7 py-2.5 sm:py-3 rounded-full bg-[#06C755] hover:bg-[#05B34C] active:scale-[0.98] text-white font-extrabold text-[12.5px] sm:text-[14.5px] tracking-[0.01em] shadow-sm shadow-[#06C755]/30 transition-colors cursor-pointer whitespace-nowrap"
              >
                <LineIcon className="w-5 h-5 shrink-0" />
                <span>LINE公式アカウント</span>
              </button>
            </div>
          </div>
        </section>

        {/* Quick 4-Card Navigation Strip with Organic Pastel Blobs */}
        <section className="relative py-2 sm:py-4">
          {/* Left mint organic blob & Right warm yellow organic blob matching IMG_4655 */}
          <div
            data-gsap="hero-float"
            aria-hidden="true"
            className="pointer-events-none absolute -left-8 top-0 w-28 sm:w-44 h-28 sm:h-40 rounded-r-full bg-[#74C5A3]/45"
          />
          <div
            data-gsap="hero-float"
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 top-2 w-24 sm:w-40 h-28 sm:h-40 rounded-l-full bg-[#F5C95B]/55"
          />

          <div className="relative z-10 max-w-5xl mx-auto px-3.5 sm:px-6">
            <div className="grid grid-cols-4 gap-1.5 sm:gap-4">
              <button
                data-gsap="hero-card"
                onClick={() => onNavigate('about')}
                className="hananou-card hananou-card-hover rounded-2xl px-1 py-3 sm:p-4 flex flex-col items-center justify-start text-center cursor-pointer"
              >
                <FarmerQuickIcon className="w-8 h-8 sm:w-11 sm:h-11 shrink-0" />
                <span className="mt-1.5 font-display font-bold text-[9.5px] min-[390px]:text-[10px] sm:text-[13.5px] leading-tight text-[#1F2A22] tracking-tight whitespace-nowrap jp-palt">
                  下ノ畑ニ居リマス
                </span>
                <span className="mt-0.5 text-[8px] min-[390px]:text-[8.5px] sm:text-[11px] text-[#667368] leading-tight whitespace-nowrap jp-palt">
                  羅須地人・賢治会
                </span>
              </button>

              <button
                data-gsap="hero-card"
                onClick={() => onNavigate('marche')}
                className="hananou-card hananou-card-hover rounded-2xl px-1 py-3 sm:p-4 flex flex-col items-center justify-start text-center cursor-pointer"
              >
                <MarcheBasketIcon className="w-8 h-8 sm:w-11 sm:h-11 shrink-0" />
                <span className="mt-1.5 font-display font-bold text-[9.5px] min-[390px]:text-[10px] sm:text-[13.5px] leading-tight text-[#1F2A22] tracking-tight whitespace-nowrap jp-palt">
                  花農マルシェ
                </span>
                <span className="mt-0.5 text-[8px] min-[390px]:text-[8.5px] sm:text-[11px] text-[#667368] leading-tight whitespace-nowrap jp-palt">
                  同窓生農産物販売
                </span>
              </button>

              <button
                data-gsap="hero-card"
                onClick={() => onNavigate('u30')}
                className="hananou-card hananou-card-hover rounded-2xl px-1 py-3 sm:p-4 flex flex-col items-center justify-start text-center cursor-pointer"
              >
                <CommunityGroupIcon className="w-8 h-8 sm:w-11 sm:h-11 shrink-0" />
                <span className="mt-1.5 font-display font-bold text-[9.5px] min-[390px]:text-[10px] sm:text-[13.5px] leading-tight text-[#1F2A22] tracking-tight whitespace-nowrap jp-palt">
                  U-30交流会
                </span>
                <span className="mt-0.5 text-[8px] min-[390px]:text-[8.5px] sm:text-[11px] text-[#667368] leading-tight whitespace-nowrap jp-palt">
                  若手同窓会イベント
                </span>
              </button>

              <button
                data-gsap="hero-card"
                onClick={() => onNavigate('card')}
                className="hananou-card hananou-card-hover rounded-2xl px-1 py-3 sm:p-4 flex flex-col items-center justify-start text-center cursor-pointer"
              >
                <DigitalCardQuickIcon className="w-8 h-8 sm:w-11 sm:h-11 shrink-0" />
                <span className="mt-1.5 font-display font-bold text-[9.5px] min-[390px]:text-[10px] sm:text-[13.5px] leading-tight text-[#1F2A22] tracking-tight whitespace-nowrap jp-palt">
                  デジタル会員証
                </span>
                <span className="mt-0.5 text-[8px] min-[390px]:text-[8.5px] sm:text-[11px] text-[#667368] leading-tight whitespace-nowrap jp-palt">
                  モバイル会員証
                </span>
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* NEWS & TOPICS */}
      <section className="max-w-5xl mx-auto px-3.5 sm:px-6 pt-6 sm:pt-9">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1.5">
            <SproutDoodle className="w-5 h-5" />
            <h2 className="font-latin font-extrabold text-[15px] sm:text-[18px] tracking-tight text-[#1F2A22]">
              NEWS &amp; TOPICS
            </h2>
          </div>
          <button
            onClick={() => onOpenNews(NEWS_ITEMS[0])}
            className="text-xs font-bold text-[#195E2F] hover:underline cursor-pointer"
          >
            一覧を見る
          </button>
        </div>

        <AutoFlowSlider
          items={NEWS_ITEMS}
          ariaLabel="最新ニュース＆トピックス"
          durationSec={26}
          gapClassName="gap-2.5 sm:gap-4"
          padRightClassName="pr-2.5 sm:pr-4"
          renderItem={(item, _idx, isDuplicate) => (
            <button
              key={`${item.id}-${isDuplicate ? 'dup' : 'orig'}`}
              tabIndex={isDuplicate ? -1 : undefined}
              onClick={() => onOpenNews(item)}
              className="hananou-card hananou-card-hover shrink-0 w-[200px] sm:w-[270px] lg:w-[300px] rounded-2xl p-3 sm:p-4 text-left flex flex-col justify-between cursor-pointer"
            >
              <div>
                <span
                  className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold leading-snug"
                  style={{ backgroundColor: item.tagBg, color: item.tagText }}
                >
                  {item.tag}
                </span>
                <p className="mt-2 font-bold text-[12px] sm:text-[13.5px] leading-[1.45] text-[#1F2A22] jp-palt">
                  {item.title}
                </p>
              </div>
              <span className="mt-2.5 text-[10.5px] text-[#7A877D] tabular-nums">
                {item.date}
              </span>
            </button>
          )}
        />
      </section>

      {/* 花農の『今』をのぞく (STORIES) */}
      <section className="max-w-5xl mx-auto px-3.5 sm:px-6 pt-7 sm:pt-10">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1.5">
            <LeafBadgeIcon className="w-5 h-5" />
            <h2 className="font-display font-extrabold text-[15px] sm:text-[18px] text-[#1F2A22]">
              花農の『今』をのぞく（STORIES）
            </h2>
          </div>
          <button
            onClick={() => onNavigate('stories')}
            className="text-xs font-bold text-[#195E2F] hover:underline cursor-pointer whitespace-nowrap"
          >
            すべて見る →
          </button>
        </div>

        <AutoFlowSlider
          items={featuredStories}
          ariaLabel="花農の今をのぞくストーリー"
          durationSec={32}
          gapClassName="gap-3 sm:gap-5"
          padRightClassName="pr-3 sm:pr-5"
          renderItem={({ story, image, cardTitle }, _idx, isDuplicate) => (
            <button
              key={`${story.id}-${isDuplicate ? 'dup' : 'orig'}`}
              tabIndex={isDuplicate ? -1 : undefined}
              onClick={() => onOpenStory(story)}
              className="hananou-card hananou-card-hover shrink-0 w-[216px] sm:w-[310px] lg:w-[360px] rounded-2xl overflow-hidden text-left flex flex-col cursor-pointer group"
            >
              <div className="w-full aspect-[16/9] overflow-hidden bg-[#ECEAD9]">
                <img
                  src={image}
                  alt={story.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-2.5 sm:p-4 flex-1 flex flex-col justify-between">
                <p className="font-bold text-[11.5px] sm:text-[14px] leading-[1.45] text-[#1F2A22] jp-palt">
                  {cardTitle}
                </p>
                <span className="mt-2 text-[11px] font-bold text-[#195E2F] hidden sm:inline-block">
                  記事を読む →
                </span>
              </div>
            </button>
          )}
        />
      </section>

      {/* COMMUNITY & NETWORKING */}
      <section className="max-w-5xl mx-auto px-3.5 sm:px-6 pt-7 sm:pt-10">
        <div className="flex items-center gap-1.5 mb-3">
          <Handshake className="w-5 h-5 text-[#2C7B42]" />
          <h2 className="font-latin font-extrabold text-[15px] sm:text-[18px] tracking-tight text-[#1F2A22]">
            COMMUNITY &amp; NETWORKING
          </h2>
        </div>

        <div className="grid grid-cols-3 gap-2 sm:gap-4">
          <button
            onClick={() => onNavigate('u30')}
            className="hananou-card hananou-card-hover rounded-2xl px-1.5 py-3.5 sm:p-5 flex flex-col items-center justify-center text-center cursor-pointer"
          >
            <CommunityGroupIcon className="w-9 h-9 sm:w-11 sm:h-11 shrink-0" />
            <span className="mt-2 font-display font-bold text-[10.5px] min-[390px]:text-[11px] sm:text-[14.5px] text-[#1F2A22] tracking-tight whitespace-nowrap jp-palt">
              U-30若手サークル
            </span>
            <span className="mt-1 text-[9px] min-[390px]:text-[9.5px] sm:text-[12px] text-[#667368] tracking-tight whitespace-nowrap jp-palt">
              交流会・BBQ・勉強会
            </span>
          </button>

          <button
            onClick={() => onNavigate('marche')}
            className="hananou-card hananou-card-hover rounded-2xl px-1.5 py-3.5 sm:p-5 flex flex-col items-center justify-center text-center cursor-pointer"
          >
            <BriefcaseQuickIcon className="w-9 h-9 sm:w-11 sm:h-11 shrink-0" />
            <span className="mt-2 font-display font-bold text-[10.5px] min-[390px]:text-[11px] sm:text-[14.5px] text-[#1F2A22] tracking-tight whitespace-nowrap jp-palt">
              キャリアマッチング
            </span>
            <span className="mt-1 text-[9px] min-[390px]:text-[9.5px] sm:text-[12px] text-[#667368] tracking-tight whitespace-nowrap jp-palt">
              先輩OBOG訪問・相談
            </span>
          </button>

          <button
            onClick={() => onNavigate('marche')}
            className="hananou-card hananou-card-hover rounded-2xl px-1.5 py-3.5 sm:p-5 flex flex-col items-center justify-center text-center cursor-pointer"
          >
            <MarcheBasketIcon className="w-9 h-9 sm:w-11 sm:h-11 shrink-0" />
            <span className="mt-2 font-display font-bold text-[10.5px] min-[390px]:text-[11px] sm:text-[14.5px] text-[#1F2A22] tracking-tight whitespace-nowrap jp-palt">
              地元応援マルシェ
            </span>
            <span className="mt-1 text-[9px] min-[390px]:text-[9.5px] sm:text-[12px] text-[#667368] tracking-tight whitespace-nowrap jp-palt">
              卒業生の農産物・直販
            </span>
          </button>
        </div>
      </section>

      {/* UPCOMING EVENTS */}
      <section className="max-w-5xl mx-auto px-3.5 sm:px-6 pt-7 sm:pt-10 pb-2">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-5 h-5 text-[#2C7B42]" />
            <h2 className="font-latin font-extrabold text-[15px] sm:text-[18px] tracking-tight text-[#1F2A22]">
              UPCOMING EVENTS
            </h2>
          </div>
          <button
            onClick={() => onNavigate('u30')}
            className="text-xs font-bold text-[#195E2F] hover:underline cursor-pointer"
          >
            イベント詳細 →
          </button>
        </div>

        <div className="hananou-card rounded-2xl overflow-hidden divide-y divide-[#1F2A22]/8">
          {U30_EVENTS.map((evt) => (
            <button
              key={evt.id}
              onClick={() => onOpenEvent(evt)}
              className="w-full px-4 py-3.5 sm:px-6 sm:py-4 flex items-center gap-3.5 sm:gap-5 hover:bg-[#FAF8EE] transition-colors text-left cursor-pointer"
            >
              <div className="flex items-baseline gap-1.5 shrink-0 w-[86px] sm:w-[100px] tabular-nums">
                <span className="font-latin font-extrabold text-[16px] sm:text-[19px] text-[#1F2A22]">
                  {evt.dateShort}
                </span>
                <span className="font-latin font-bold text-[11px] sm:text-[12px] text-[#1F86C0]">
                  {evt.weekday}
                </span>
              </div>
              <div className="w-px h-5 bg-[#1F2A22]/12 shrink-0" aria-hidden="true" />
              <div className="flex-1 min-w-0">
                <p className="font-bold text-[12.5px] sm:text-[15px] text-[#1F2A22] truncate">
                  {evt.title}
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-[#51A126] shrink-0 hidden sm:block" />
            </button>
          ))}
        </div>

        {/* Mother School Support Quick Link Strip for easy navigation */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            onClick={() => onNavigate('support')}
            className="hananou-card hananou-card-hover rounded-2xl px-4 py-3.5 flex items-center justify-between text-left bg-[#E3F3E8]/70 border-[#195E2F]/12 cursor-pointer"
          >
            <div>
              <div className="text-[11px] font-bold text-[#195E2F]">母校支援・応援基金</div>
              <div className="font-display font-bold text-[13.5px] sm:text-[15px] text-[#1F2A22] mt-0.5">
                現役生を応援！未来の花農をみんなで育てよう
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-[#195E2F] shrink-0 ml-2" />
          </button>

          <button
            onClick={() => onNavigate('contact')}
            className="hananou-card hananou-card-hover rounded-2xl px-4 py-3.5 flex items-center justify-between text-left bg-white cursor-pointer"
          >
            <div>
              <div className="text-[11px] font-bold text-[#FF6E41]">お問い合わせ・各種手続き</div>
              <div className="font-display font-bold text-[13.5px] sm:text-[15px] text-[#1F2A22] mt-0.5">
                住所変更・会報誌設定・証明書発行はこちら
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-[#FF6E41] shrink-0 ml-2" />
          </button>
        </div>
      </section>
    </div>
  );
}
