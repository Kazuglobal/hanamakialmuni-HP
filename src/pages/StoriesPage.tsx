import React, { useRef, useState } from 'react';
import { STORIES, StoryItem } from '../data/siteData';
import { SparkleIcon, SproutDoodle } from '../components/BotanicalIcons';
import { useHeroGsap } from '../hooks/useHeroGsap';

interface StoriesPageProps {
  onOpenStory: (story: StoryItem) => void;
  onOpenSubmitStory: () => void;
}

const CATEGORIES = [
  'ALL',
  '農業・生産',
  '起業・キャリア',
  'ライフスタイル',
  '母校のいま',
  '下ノ畑プロジェクト',
] as const;

export function StoriesPage({ onOpenStory, onOpenSubmitStory }: StoriesPageProps) {
  const [activeCategory, setActiveCategory] = useState<string>('ALL');

  const featured = STORIES[0];
  const latestStories = STORIES.slice(1).filter(
    (s) => activeCategory === 'ALL' || s.category === activeCategory
  );
  const showFeatured = activeCategory === 'ALL' || featured.category === activeCategory;

  const heroRef = useRef<HTMLElement | null>(null);
  useHeroGsap(heroRef);

  return (
    <div className="w-full overflow-x-clip">
      {/* Filter Bar + Featured Story Hero Band matching IMG_4657 */}
      <section ref={heroRef} className="relative pt-4 pb-6 sm:pt-7 sm:pb-10">
        {/* Organic corner blobs matching IMG_4657 */}
        <div
          data-gsap="hero-float"
          aria-hidden="true"
          className="pointer-events-none absolute -left-10 top-0 w-36 sm:w-56 h-36 sm:h-52 rounded-br-[80px] bg-[#F5855A]/75"
        />
        <div
          data-gsap="hero-float"
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 top-0 w-40 sm:w-64 h-40 sm:h-52 rounded-bl-[90px] bg-[#75C28E]/65"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-6 bottom-6 w-32 sm:w-48 h-28 sm:h-40 rounded-tr-[70px] bg-[#6BC3C7]/60"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-6 bottom-4 w-36 sm:w-52 h-32 sm:h-44 rounded-tl-[80px] bg-[#F7C74B]/75"
        />

        <div className="relative z-10 max-w-5xl mx-auto px-3.5 sm:px-6">
          {/* Interactive Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-4 sm:mb-6">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-[11.5px] sm:text-[13px] font-bold transition-all cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#1D7C4C] text-white shadow-xs'
                      : 'bg-white/95 text-[#2D3B32] border border-[#1F2A22]/12 hover:border-[#1D7C4C]/40'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
            <SparkleIcon className="w-4 h-4 ml-1 hidden sm:block" />
          </div>

          {/* Featured Special Interview Card */}
          {showFeatured && (
            <article data-gsap="hero-card" className="hananou-card rounded-[22px] overflow-hidden shadow-md">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="relative lg:col-span-7 bg-[#E7E9DC] overflow-hidden">
                  <img
                    data-gsap="hero-media"
                    src={featured.image}
                    alt={featured.title}
                    className="w-full h-[210px] sm:h-[290px] lg:h-full object-cover will-change-transform"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-3.5 left-3.5 px-3.5 py-1 rounded-full bg-[#FF6E41] text-white font-bold text-[10.5px] sm:text-[12px] tracking-wide shadow-xs">
                    {featured.badge}
                  </span>
                </div>

                <div className="relative lg:col-span-5 p-4 sm:p-6 lg:p-7 flex flex-col justify-between bg-white">
                  <div>
                    <h2 className="font-display font-extrabold text-[19px] min-[390px]:text-[20px] sm:text-[25px] leading-[1.32] text-[#B54724] jp-palt overflow-hidden">
                      <span data-gsap="hero-line" className="inline-block">
                        {featured.title}
                      </span>
                    </h2>
                    <p data-gsap="hero-copy" className="mt-2 font-bold text-[12px] sm:text-[13.5px] text-[#223026]">
                      {featured.authorLine}
                    </p>
                    <p data-gsap="hero-copy" className="mt-1 text-[12px] sm:text-[13.5px] text-[#3B483E] leading-relaxed">
                      {featured.quote}
                    </p>

                    <div data-gsap="hero-copy" className="mt-3 flex flex-wrap gap-1.5">
                      {featured.hashtags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-0.5 rounded-full bg-[#EFECE1] text-[#4C584F] text-[10.5px] sm:text-[11.5px] font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 flex items-end justify-between gap-3">
                    <button
                      data-gsap="hero-cta"
                      onClick={() => onOpenStory(featured)}
                      className="px-5 sm:px-6 py-2.5 rounded-full bg-[#FF6E41] hover:bg-[#EB5A2D] active:scale-[0.98] text-white font-bold text-[12.5px] sm:text-[14px] shadow-xs transition-colors cursor-pointer whitespace-nowrap"
                    >
                      インタビューを読む（{featured.readTime}）
                    </button>

                    <div className="flex items-center gap-0.5 shrink-0">
                      <SproutDoodle className="w-8 h-8" />
                      <span data-gsap="hero-sparkle" className="inline-block -mt-4">
                        <SparkleIcon className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          )}
        </div>
      </section>

      {/* LATEST STORIES | 新着インタビュー＆レポート */}
      <section className="max-w-5xl mx-auto px-3.5 sm:px-6 pt-3 pb-7">
        <div className="flex items-center gap-2 sm:gap-2.5 mb-3.5">
          <h2 className="font-latin font-extrabold text-[14px] min-[390px]:text-[15.5px] sm:text-[19px] tracking-tight text-[#195E2F] whitespace-nowrap">
            LATEST STORIES
          </h2>
          <span className="h-4 w-px bg-[#1F2A22]/25 shrink-0" aria-hidden="true" />
          <span className="font-display font-bold text-[13px] min-[390px]:text-[14.5px] sm:text-[17px] text-[#1F2A22] whitespace-nowrap jp-palt">
            新着インタビュー＆レポート
          </span>
        </div>

        {latestStories.length === 0 ? (
          <div className="hananou-card rounded-2xl p-8 text-center">
            <p className="text-sm font-bold text-[#4C584F]">
              「{activeCategory}」カテゴリの記事は現在準備中です。
            </p>
            <button
              onClick={() => setActiveCategory('ALL')}
              className="mt-3 px-4 py-2 rounded-full bg-[#195E2F] text-white text-xs font-bold cursor-pointer"
            >
              すべての記事を見る
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5 sm:gap-4">
            {latestStories.map((story) => (
              <button
                key={story.id}
                onClick={() => onOpenStory(story)}
                className="hananou-card hananou-card-hover rounded-2xl p-2.5 sm:p-3.5 flex items-stretch gap-3 sm:gap-4 text-left cursor-pointer group"
              >
                <div className="w-[122px] sm:w-[156px] shrink-0 rounded-xl overflow-hidden bg-[#EAE7D8]">
                  <img
                    src={story.image}
                    alt={story.title}
                    className="w-full h-full min-h-[96px] sm:min-h-[116px] object-cover transition-transform duration-300 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex-1 min-w-0 py-0.5 flex flex-col justify-between">
                  <div>
                    <span
                      className="inline-block px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold text-white"
                      style={{ backgroundColor: story.badgeColor }}
                    >
                      {story.badge}
                    </span>
                    <h3 className="mt-1.5 font-display font-extrabold text-[13px] min-[390px]:text-[13.5px] sm:text-[15.5px] leading-[1.38] text-[#1F2A22] jp-palt">
                      {story.title}
                    </h3>
                    <p className="mt-1 text-[11px] sm:text-[12.5px] leading-[1.45] text-[#556158] line-clamp-2">
                      {story.excerpt}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Submission Callout Card matching IMG_4657 bottom */}
      <section className="max-w-5xl mx-auto px-3.5 sm:px-6 pb-2">
        <div className="relative hananou-card rounded-2xl overflow-hidden px-5 py-6 sm:py-8 text-center">
          {/* Corner pastel accents */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-6 -right-6 w-24 h-20 rounded-bl-full bg-[#F7C74B]/80"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-6 -left-6 w-24 h-20 rounded-tr-full bg-[#6BC3C7]/75"
          />

          <div className="relative z-10 max-w-lg mx-auto">
            <div className="inline-flex items-center gap-1.5">
              <SparkleIcon className="w-4 h-4 shrink-0" />
              <h2 className="font-display font-extrabold text-[15.5px] min-[390px]:text-[17px] sm:text-[21px] text-[#1F2A22] whitespace-nowrap jp-palt">
                あなたの『今』を教えてください！
              </h2>
            </div>
            <p className="mt-1.5 text-[12px] sm:text-[13.5px] leading-[1.6] text-[#4C584F] jp-palt">
              <span className="jp-phrase">取材してほしい同窓生や、</span>
              <span className="jp-phrase">自分の活動を紹介してみませんか？</span>
            </p>
            <div className="mt-4 flex items-center justify-center gap-3">
              <button
                onClick={onOpenSubmitStory}
                className="px-6 py-2.5 rounded-full bg-[#FF6E41] hover:bg-[#EB5A2D] active:scale-[0.98] text-white font-bold text-[12.5px] sm:text-[14px] shadow-xs transition-all cursor-pointer"
              >
                情報提供・自薦他薦はこちら
              </button>
            </div>
          </div>

          <SproutDoodle className="w-7 h-7 absolute bottom-3 right-4 opacity-90" />
        </div>
      </section>
    </div>
  );
}
