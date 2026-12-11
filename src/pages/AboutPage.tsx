import React, { useRef, useState } from 'react';
import {
  MapPin,
  ChevronRight,
  FileText,
  Users,
  ClipboardList,
  Sun,
  Mountain,
} from 'lucide-react';
import { BRANCHES, BranchInfo } from '../data/siteData';
import { PageId } from '../types';
import { SparkleIcon, SproutDoodle } from '../components/BotanicalIcons';
import { useHeroGsap } from '../hooks/useHeroGsap';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
  onOpenChairmanModal: () => void;
  onOpenHistoryModal: () => void;
  onOpenDocumentModal: (docType: 'rules' | 'officers' | 'report') => void;
}

export function AboutPage({
  onNavigate,
  onOpenChairmanModal,
  onOpenHistoryModal,
  onOpenDocumentModal,
}: AboutPageProps) {
  const [selectedBranch, setSelectedBranch] = useState<BranchInfo>(BRANCHES[0]);
  const [activeTab, setActiveTab] = useState<'chairman' | 'org' | 'history' | 'rules'>('chairman');

  const scrollToSection = (id: 'chairman' | 'org' | 'history' | 'rules') => {
    setActiveTab(id);
    const el = document.getElementById(`about-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const heroRef = useRef<HTMLElement | null>(null);
  useHeroGsap(heroRef);

  return (
    <div className="w-full overflow-x-clip">
      {/* Hero Banner matching IMG_4659 */}
      <section ref={heroRef} className="relative bg-[#FFFDF6] overflow-hidden border-b border-[#1F2A22]/8">
        {/* Pastel botanical corner accents */}
        <svg
          viewBox="0 0 800 300"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 w-full h-full"
          aria-hidden="true"
        >
          <path d="M0,0 L195,0 C175,65 85,78 0,115 Z" fill="#81C784" opacity="0.72" />
          <path d="M0,180 C65,205 110,245 140,300 L0,300 Z" fill="#F48358" opacity="0.82" />
          <path d="M380,0 L540,0 C495,55 435,62 380,0 Z" fill="#F9CF52" opacity="0.75" />
          <path d="M640,0 L800,0 L800,120 C735,90 695,45 640,0 Z" fill="#F47E4F" opacity="0.85" />
        </svg>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-12 items-center gap-3 sm:gap-6">
            {/* Left Heading */}
            <div className="col-span-7 py-6 sm:py-10">
              <div data-gsap="hero-copy" className="flex items-center gap-2 mb-1">
                <SproutDoodle className="w-7 h-7" />
                <Sun className="w-5 h-5 text-[#F29C38]" />
              </div>
              <h2 className="font-display font-black text-[17.5px] min-[390px]:text-[19px] sm:text-[34px] lg:text-[40px] leading-[1.28] tracking-[-0.025em] text-[#101B13] jp-palt">
                <span className="block overflow-hidden">
                  <span data-gsap="hero-line" className="inline-block whitespace-nowrap">
                    受け継ぐ伝統、
                  </span>
                </span>
                <span className="block overflow-hidden">
                  <span data-gsap="hero-line" className="inline-block whitespace-nowrap">
                    ともに創るこれからの花農。
                  </span>
                </span>
              </h2>
              <p
                data-gsap="hero-copy"
                className="mt-2 text-[10.5px] min-[390px]:text-[11px] sm:text-[14px] font-medium text-[#3B483E] whitespace-nowrap jp-palt"
              >
                会長挨拶・組織概要・私たちのあゆみ
              </p>
              <div data-gsap="hero-copy" className="mt-3 flex items-center gap-2 text-[#2E8B57]">
                <Mountain className="w-5 h-5" />
                <span data-gsap="hero-sparkle" className="inline-block">
                  <SparkleIcon className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>

            {/* Right Historic Schoolhouse + Smiling Students Photo */}
            <div className="col-span-5 self-stretch flex items-end justify-end -mr-4 sm:mr-0">
              <div className="w-full h-full min-h-[168px] sm:min-h-[240px] overflow-hidden sm:rounded-t-2xl sm:mt-4 shadow-sm">
                <img
                  data-gsap="hero-media"
                  src="/assets/crops/about_hero_school.jpg"
                  alt="花巻農業高校の歴史ある校舎と同窓生たち"
                  className="w-full h-full object-cover will-change-transform"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sub-Navigation 4-Tab Bar */}
      <div className="bg-white border-b border-[#1F2A22]/8 sticky top-[56px] lg:top-[101px] z-30">
        <div className="max-w-5xl mx-auto px-3 sm:px-6 grid grid-cols-4">
          {[
            { id: 'chairman' as const, label: '会長メッセージ' },
            { id: 'org' as const, label: '役員・組織' },
            { id: 'history' as const, label: '沿革・歴史' },
            { id: 'rules' as const, label: '会則・規約' },
          ].map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => scrollToSection(tab.id)}
                className={`py-3 text-[11.5px] sm:text-[13.5px] font-bold text-center border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'border-[#195E2F] text-[#195E2F]'
                    : 'border-transparent text-[#4B584E] hover:text-[#195E2F]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Stacked Content Cards */}
      <div className="max-w-5xl mx-auto px-3.5 sm:px-6 py-5 sm:py-8 space-y-5 sm:space-y-6">
        {/* 1. Chairman Greeting Card */}
        <section id="about-chairman" className="scroll-mt-36 hananou-card rounded-2xl overflow-hidden">
          <div className="grid grid-cols-12 items-stretch">
            <div className="col-span-5 sm:col-span-4 bg-[#E6EBE2]">
              <img
                src="/assets/crops/about_chairman.jpg"
                alt="同窓会会長 平賀健一"
                className="w-full h-full min-h-[210px] sm:min-h-[270px] object-cover object-top"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="col-span-7 sm:col-span-8 p-4 sm:p-7 relative flex flex-col justify-between">
              <SparkleIcon className="w-5 h-5 absolute top-3.5 right-4" />
              <div>
                <h3 className="font-display font-extrabold text-[15.5px] sm:text-[21px] text-[#1A241D]">
                  同窓会会長ご挨拶
                </h3>
                <p className="mt-0.5 text-[11.5px] sm:text-[14px] font-bold text-[#3B483E]">
                  会長 平賀 健一（第52期卒）
                </p>

                <p className="mt-2.5 font-display font-extrabold text-[12.5px] sm:text-[16px] leading-snug text-[#195E2F]">
                  「土を耕し、未来を拓く」
                  <br />
                  世代を超えて花農の絆を未来へ
                </p>
                <p className="mt-2 text-[11px] sm:text-[13.5px] leading-[1.65] text-[#3F4C42]">
                  全国各地で活躍される同窓生の皆様へ。母校・花巻農業高校で育んだ学びと友情は、時代が変わっても私たちの誇りです。若手からシニアまで、農業と地域の未来をともに支え合う同窓会を築いてまいります。
                </p>
              </div>

              <div className="mt-3.5">
                <button
                  onClick={onOpenChairmanModal}
                  className="px-4 sm:px-5 py-1.5 sm:py-2 rounded-lg border border-[#195E2F] text-[#195E2F] hover:bg-[#EBF6EE] font-bold text-[11.5px] sm:text-[13px] transition-colors cursor-pointer"
                >
                  全文を読む
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Organization & Branch Network Card */}
        <section id="about-org" className="scroll-mt-36 hananou-card rounded-2xl p-4 sm:p-7 relative">
          <SparkleIcon className="w-4 h-4 absolute top-4 left-4" />
          <SparkleIcon className="w-4 h-4 absolute bottom-16 right-4" />

          <h3 className="font-display font-extrabold text-[16px] sm:text-[20px] text-center text-[#1A241D]">
            組織・支部ネットワーク
          </h3>

          {/* Interactive Branch Pills matching IMG_4659 */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
            {BRANCHES.map((branch) => {
              const active = selectedBranch.id === branch.id;
              return (
                <button
                  key={branch.id}
                  onClick={() => setSelectedBranch(branch)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[12px] sm:text-[13.5px] font-bold border transition-all cursor-pointer ${
                    active ? 'ring-2 ring-[#195E2F]/35 scale-[1.03]' : 'opacity-90 hover:opacity-100'
                  }`}
                  style={{
                    backgroundColor: branch.pillBg,
                    borderColor: branch.pillBorder,
                    color: branch.pillText,
                  }}
                >
                  <MapPin className="w-3.5 h-3.5 shrink-0" style={{ color: branch.iconColor }} />
                  <span>{branch.name}</span>
                </button>
              );
            })}
          </div>

          {/* Selected Branch Details Box */}
          <div className="mt-4 rounded-xl bg-[#FAF8EF] border border-[#1F2A22]/8 p-3.5 sm:p-4 text-[12px] sm:text-[13px] space-y-1">
            <div className="flex flex-wrap items-center justify-between gap-2 font-bold text-[#1A241D]">
              <span>{selectedBranch.name}</span>
              <span className="text-[#195E2F] tabular-nums">会員規模：{selectedBranch.members}</span>
            </div>
            <p className="text-[#4C584F]">代表：{selectedBranch.leader}</p>
            <p className="text-[#195E2F] font-bold">{selectedBranch.nextMeeting}</p>
            <p className="text-[#354238] leading-relaxed">主な活動：{selectedBranch.activity}</p>
          </div>

          {/* Alumni Events & Reunion Committee Link Strip */}
          <button
            onClick={() => onNavigate('events')}
            className="mt-4 w-full rounded-xl bg-[#FBF7EB] hover:bg-[#F5EED8] border border-[#E6DAC0] px-4 py-3 flex items-center justify-between gap-3 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex -space-x-2 shrink-0">
                <img
                  src="/assets/crops/avatar_u30_1.jpg"
                  alt="企画委員1"
                  className="w-8 h-8 rounded-full border-2 border-white object-cover"
                  referrerPolicy="no-referrer"
                />
                <img
                  src="/assets/crops/avatar_u30_2.jpg"
                  alt="企画委員2"
                  className="w-8 h-8 rounded-full border-2 border-white object-cover"
                  referrerPolicy="no-referrer"
                />
                <img
                  src="/assets/crops/avatar_u30_3.jpg"
                  alt="企画委員3"
                  className="w-8 h-8 rounded-full border-2 border-white object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="font-display font-bold text-[12.5px] sm:text-[14.5px] text-[#1F2A22] truncate">
                総会・行事・同期会交流企画委員会も活動中！
              </span>
            </div>
            <ChevronRight className="w-4 h-4 text-[#8B6A3A] shrink-0" />
          </button>
        </section>

        {/* 3. Kenji Miyazawa Legacy Card */}
        <section id="about-history" className="scroll-mt-36 hananou-card rounded-2xl overflow-hidden">
          <div className="grid grid-cols-12 items-stretch">
            <div className="col-span-5 sm:col-span-4 bg-[#E6EBE2]">
              <img
                src="/assets/crops/about_kenji_statue.jpg"
                alt="宮沢賢治先生像と羅須地人協会の建物"
                className="w-full h-full min-h-[155px] sm:min-h-[210px] object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="col-span-7 sm:col-span-8 p-4 sm:p-6 flex flex-col justify-between">
              <div>
                <h3 className="font-display font-extrabold text-[15px] sm:text-[20px] text-[#1A241D]">
                  花農と宮沢賢治先生の教え
                </h3>
                <p className="mt-2 text-[11.5px] sm:text-[13.5px] leading-[1.6] text-[#3B483E]">
                  大正15年、宮沢賢治先生が教鞭を執った『花巻農学校』の精神をいまに受け継ぐ同窓会。下ノ畑ニ居リマスから続く、学びと共生の物語。
                </p>
              </div>
              <button
                onClick={onOpenHistoryModal}
                className="mt-3 inline-flex items-center gap-1 font-bold text-[12px] sm:text-[13.5px] text-[#195E2F] hover:underline cursor-pointer self-start"
              >
                <span>歴史・沿革アーカイブを見る</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>

        {/* 4. Official Documents & Bylaws List */}
        <section id="about-rules" className="scroll-mt-36 hananou-card rounded-2xl overflow-hidden divide-y divide-[#1F2A22]/8">
          <button
            onClick={() => onOpenDocumentModal('rules')}
            className="w-full px-4 py-3.5 sm:px-6 sm:py-4 flex items-center justify-between hover:bg-[#FAF8EE] transition-colors cursor-pointer"
          >
            <span className="flex items-center gap-3 font-bold text-[13px] sm:text-[15px] text-[#1F2A22]">
              <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-[#195E2F]" />
              同窓会会則・規約（PDF）
            </span>
            <ChevronRight className="w-4 h-4 text-[#7A877D]" />
          </button>

          <button
            onClick={() => onOpenDocumentModal('officers')}
            className="w-full px-4 py-3.5 sm:px-6 sm:py-4 flex items-center justify-between hover:bg-[#FAF8EE] transition-colors cursor-pointer"
          >
            <span className="flex items-center gap-3 font-bold text-[13px] sm:text-[15px] text-[#1F2A22]">
              <Users className="w-4 h-4 sm:w-5 sm:h-5 text-[#195E2F]" />
              役員名簿
            </span>
            <ChevronRight className="w-4 h-4 text-[#7A877D]" />
          </button>

          <button
            onClick={() => onOpenDocumentModal('report')}
            className="w-full px-4 py-3.5 sm:px-6 sm:py-4 flex items-center justify-between hover:bg-[#FAF8EE] transition-colors cursor-pointer"
          >
            <span className="flex items-center gap-3 font-bold text-[13px] sm:text-[15px] text-[#1F2A22]">
              <ClipboardList className="w-4 h-4 sm:w-5 sm:h-5 text-[#195E2F]" />
              総会報告・収支決算
            </span>
            <ChevronRight className="w-4 h-4 text-[#7A877D]" />
          </button>
        </section>
      </div>
    </div>
  );
}
