import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  Menu,
  X,
  Search,
  Settings,
  Bell,
  ChevronRight,
  Home,
  Users,
  BookOpen,
  CreditCard,
  Building2,
  HeartHandshake,
  Store,
  Mail,
  ArrowUp,
} from 'lucide-react';
import { PageId } from '../types';
import { HananouFlowerLogo, WavyForestFooter } from './BotanicalIcons';

interface LayoutProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  onBack: () => void;
  onOpenLineModal: () => void;
  onOpenNotifications?: () => void;
  onOpenSettings?: () => void;
  onOpenPrivacy?: () => void;
  onOpenTerms?: () => void;
  onFocusMarcheSearch?: () => void;
  unreadNotifications?: number;
  children: React.ReactNode;
}

const PAGE_TITLES: Record<PageId, string> = {
  home: '花農同窓会',
  u30: 'U-30コミュニティ＆イベント',
  stories: '卒業生インタビュー / 花農の『今』',
  card: 'デジタル会員証・マイページ',
  about: '同窓会について',
  support: '母校支援・応援基金',
  marche: '同窓生お仕事マルシェ',
  contact: 'お問い合わせ・各種手続き',
};

const NAV_ITEMS: { id: PageId; label: string; shortLabel: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'home', label: 'ホーム', shortLabel: 'ホーム', icon: Home },
  { id: 'u30', label: 'U-30コミュニティ＆イベント', shortLabel: 'U-30', icon: Users },
  { id: 'stories', label: '卒業生インタビュー・花農の今', shortLabel: '花農の今', icon: BookOpen },
  { id: 'marche', label: '同窓生お仕事マルシェ', shortLabel: 'マルシェ', icon: Store },
  { id: 'support', label: '母校支援・応援基金', shortLabel: '母校支援', icon: HeartHandshake },
  { id: 'about', label: '同窓会について', shortLabel: '同窓会', icon: Building2 },
  { id: 'card', label: 'デジタル会員証・マイページ', shortLabel: '会員証', icon: CreditCard },
  { id: 'contact', label: 'お問い合わせ・各種手続き', shortLabel: '手続き', icon: Mail },
];

export function Layout({
  currentPage,
  onNavigate,
  onBack,
  onOpenLineModal,
  onOpenNotifications,
  onOpenSettings,
  onOpenPrivacy,
  onOpenTerms,
  onFocusMarcheSearch,
  unreadNotifications = 2,
  children,
}: LayoutProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTopBtn(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  const handleNav = (page: PageId) => {
    setDrawerOpen(false);
    onNavigate(page);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F6E9] text-[#1F2A22]">
      {/* Sticky Responsive Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#1F2A22]/8">
        {/* Desktop Navigation Bar (lg+) */}
        <div className="hidden lg:flex items-center justify-between gap-6 max-w-6xl mx-auto px-6 h-[68px]">
          <button
            onClick={() => handleNav('home')}
            className="flex items-center gap-2.5 shrink-0 cursor-pointer group"
            aria-label="花農同窓会ホームへ"
          >
            <HananouFlowerLogo className="w-9 h-9 transition-transform duration-200 group-hover:scale-105" />
            <div className="text-left leading-tight">
              <div className="font-display font-black text-[19.5px] tracking-[-0.02em] text-[#101B13] whitespace-nowrap">
                花農同窓会
              </div>
              <div className="font-latin text-[9.5px] font-extrabold tracking-[0.12em] text-[#4C5C50] whitespace-nowrap">
                HANANOU ALUMNI
              </div>
            </div>
          </button>

          <nav className="flex items-center gap-5" aria-label="メインナビゲーション">
            {NAV_ITEMS.filter((i) => i.id !== 'home').map((item) => {
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`relative py-2 text-[13.5px] font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'text-[#195E2F]'
                      : 'text-[#4B584E] hover:text-[#195E2F]'
                  }`}
                >
                  {item.shortLabel}
                  {active && (
                    <span className="absolute left-0 right-0 bottom-0 h-[2.5px] rounded-full bg-[#51A126]" />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={onOpenLineModal}
              className="px-4 py-2 rounded-full bg-[#3BA81E] hover:bg-[#319018] active:scale-[0.98] text-white text-xs font-bold tracking-wide transition-all cursor-pointer whitespace-nowrap shadow-sm shadow-[#3BA81E]/25"
            >
              新規登録 / LINE連携
            </button>
          </div>
        </div>

        {/* Mobile & Tablet Header (< lg) — exact match to all 8 reference mockups */}
        <div className="flex lg:hidden items-center justify-between px-3.5 sm:px-5 h-[56px] max-w-3xl mx-auto w-full">
          {currentPage === 'home' ? (
            <>
              <button
                onClick={() => handleNav('home')}
                className="flex items-center gap-2 shrink-0 cursor-pointer"
                aria-label="花農同窓会ホーム"
              >
                <HananouFlowerLogo className="w-8 h-8" />
                <div className="text-left leading-none">
                  <div className="font-display font-black text-[17.5px] tracking-[-0.02em] text-[#101B13]">
                    花農同窓会
                  </div>
                  <div className="font-latin text-[8.5px] font-extrabold tracking-[0.11em] text-[#4C5C50] mt-0.5">
                    HANANOU ALUMNI
                  </div>
                </div>
              </button>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={onOpenLineModal}
                  className="px-3.5 py-2 rounded-full bg-[#3BA81E] hover:bg-[#319018] active:scale-[0.98] text-white text-[11px] font-bold whitespace-nowrap shrink-0 shadow-sm cursor-pointer"
                >
                  新規登録 / LINE連携
                </button>
                <button
                  onClick={() => setDrawerOpen(true)}
                  className="w-10 h-10 -mr-1.5 flex items-center justify-center rounded-xl text-[#1F2A22] hover:bg-[#F2F0E2] transition-colors shrink-0 cursor-pointer"
                  aria-label="メニューを開く"
                >
                  <Menu className="w-6 h-6 stroke-[2]" />
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center gap-1 min-w-0">
                <button
                  onClick={onBack}
                  className="w-10 h-10 -ml-1.5 flex items-center justify-center rounded-xl text-[#1F2A22] hover:bg-[#F2F0E2] transition-colors shrink-0 cursor-pointer"
                  aria-label="前の画面に戻る"
                >
                  <ChevronLeft className="w-6 h-6 stroke-[2.2]" />
                </button>
                <h1 className="font-display font-black text-[16px] sm:text-[17px] text-[#101B13] truncate">
                  {PAGE_TITLES[currentPage]}
                </h1>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                {currentPage === 'card' ? (
                  <>
                    <button
                      onClick={onOpenSettings}
                      className="w-10 h-10 flex items-center justify-center rounded-xl text-[#1F2A22] hover:bg-[#F2F0E2] transition-colors cursor-pointer"
                      aria-label="会員設定"
                    >
                      <Settings className="w-5 h-5 stroke-[1.9]" />
                    </button>
                    <button
                      onClick={onOpenNotifications}
                      className="relative w-10 h-10 flex items-center justify-center rounded-xl text-[#1F2A22] hover:bg-[#F2F0E2] transition-colors cursor-pointer"
                      aria-label="お知らせ通知"
                    >
                      <Bell className="w-5 h-5 stroke-[1.9]" />
                      {unreadNotifications > 0 && (
                        <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#FF6E41]" />
                      )}
                    </button>
                  </>
                ) : (
                  <>
                    {currentPage === 'marche' && (
                      <button
                        onClick={onFocusMarcheSearch}
                        className="w-10 h-10 flex items-center justify-center rounded-xl text-[#1F2A22] hover:bg-[#F2F0E2] transition-colors cursor-pointer"
                        aria-label="ショップを検索"
                      >
                        <Search className="w-5 h-5 stroke-[2]" />
                      </button>
                    )}
                    <button
                      onClick={() => setDrawerOpen(true)}
                      className="w-10 h-10 flex items-center justify-center rounded-xl text-[#1F2A22] hover:bg-[#F2F0E2] transition-colors cursor-pointer"
                      aria-label="メニューを開く"
                    >
                      <Menu className="w-6 h-6 stroke-[2]" />
                    </button>
                  </>
                )}
              </div>
            </>
          )}
        </div>

        {/* Desktop Subpage Breadcrumb Bar */}
        {currentPage !== 'home' && (
          <div className="hidden lg:block bg-[#F8F6E9]/90 border-t border-[#1F2A22]/6">
            <div className="max-w-6xl mx-auto px-6 py-2 flex items-center justify-between text-xs text-[#556158]">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleNav('home')}
                  className="hover:text-[#195E2F] font-medium cursor-pointer flex items-center gap-1"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  ホームへ戻る
                </button>
                <span aria-hidden="true">/</span>
                <span className="font-bold text-[#1F2A22]">{PAGE_TITLES[currentPage]}</span>
              </div>
              {currentPage === 'card' && (
                <div className="flex items-center gap-3">
                  <button
                    onClick={onOpenSettings}
                    className="flex items-center gap-1.5 text-xs font-medium text-[#4B584E] hover:text-[#195E2F] cursor-pointer"
                  >
                    <Settings className="w-4 h-4" />
                    会員設定
                  </button>
                  <button
                    onClick={onOpenNotifications}
                    className="flex items-center gap-1.5 text-xs font-medium text-[#4B584E] hover:text-[#195E2F] cursor-pointer"
                  >
                    <Bell className="w-4 h-4" />
                    お知らせ ({unreadNotifications})
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full">{children}</main>

      {/* Scroll to Top Button */}
      {showTopBtn && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="ページ上部へ戻る"
          className="fixed bottom-20 right-3.5 sm:bottom-22 sm:right-6 z-30 w-10 h-10 rounded-full bg-white/95 hover:bg-[#195E2F] text-[#195E2F] hover:text-white border border-[#195E2F]/20 shadow-md flex items-center justify-center transition-all cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      {/* Wavy Forest Green Footer */}
      <WavyForestFooter
        onNavigate={handleNav}
        onOpenPrivacy={onOpenPrivacy}
        onOpenTerms={onOpenTerms}
        showFullLinks={currentPage === 'home'}
      />

      {/* Slide-over Navigation Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="ナビゲーションメニュー">
          <div
            className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="relative z-10 w-[86%] max-w-[340px] bg-[#FDFBF4] h-full shadow-2xl flex flex-col overflow-y-auto">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#1F2A22]/10 bg-white">
              <div className="flex items-center gap-2">
                <HananouFlowerLogo className="w-8 h-8" />
                <div>
                  <div className="font-display font-extrabold text-[16px] text-[#1F2A22]">花農同窓会</div>
                  <div className="font-latin text-[9px] font-bold tracking-wider text-[#5D6B60]">
                    OFFICIAL MENU
                  </div>
                </div>
              </div>
              <button
                onClick={() => setDrawerOpen(false)}
                className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-[#F3F0E4] cursor-pointer"
                aria-label="メニューを閉じる"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 flex-1 space-y-1.5">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNav(item.id)}
                    className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-left transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#E3F3E8] text-[#195E2F] font-bold'
                        : 'text-[#2C372F] hover:bg-white font-medium'
                    }`}
                  >
                    <span className="flex items-center gap-3 text-[14px]">
                      <Icon className={`w-4 h-4 ${active ? 'text-[#195E2F]' : 'text-[#51A126]'}`} />
                      {item.label}
                    </span>
                    <ChevronRight className="w-4 h-4 opacity-50" />
                  </button>
                );
              })}
            </div>

            <div className="p-4 border-t border-[#1F2A22]/10 bg-white space-y-2.5">
              <button
                onClick={() => {
                  setDrawerOpen(false);
                  onOpenLineModal();
                }}
                className="w-full py-3 rounded-full bg-[#06C755] hover:bg-[#05B34C] text-white font-bold text-sm shadow-sm cursor-pointer"
              >
                LINE公式アカウント連携・新規登録
              </button>
              <p className="text-[11px] text-center text-[#657268]">
                岩手県立花巻農業高等学校同窓会事務局
              </p>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
