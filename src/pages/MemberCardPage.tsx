import React from 'react';
import {
  Pencil,
  Store,
  Newspaper,
  Handshake,
  HeartHandshake,
  MessagesSquare,
} from 'lucide-react';
import { MemberProfile, PageId } from '../types';
import {
  GoldSealBadge,
  QrCodeSvg,
  SchoolCrestIcon,
  SparkleIcon,
} from '../components/BotanicalIcons';

interface MemberCardPageProps {
  member: MemberProfile;
  onNavigate: (page: PageId) => void;
  onOpenQr: () => void;
  onOpenProfileEdit: () => void;
  onOpenPerks: () => void;
  onOpenNewsletter: () => void;
  onOpenCheers: () => void;
}

export function MemberCardPage({
  member,
  onNavigate,
  onOpenQr,
  onOpenProfileEdit,
  onOpenPerks,
  onOpenNewsletter,
  onOpenCheers,
}: MemberCardPageProps) {
  const tiles = [
    {
      title: '登録情報・近況報告',
      subtitle: 'プロフィール・住所を更新',
      icon: Pencil,
      iconBg: '#FFF4DA',
      iconColor: '#D98A1A',
      onClick: onOpenProfileEdit,
    },
    {
      title: '同窓生限定優待スポット',
      subtitle: '花巻市内の協賛店で優待',
      icon: Store,
      iconBg: '#FCEBE4',
      iconColor: '#D95D39',
      onClick: onOpenPerks,
    },
    {
      title: 'デジタル会報誌アーカイブ',
      subtitle: '同窓会ニュースレター閲覧',
      icon: Newspaper,
      iconBg: '#EAF4EC',
      iconColor: '#2B7A4B',
      onClick: onOpenNewsletter,
    },
    {
      title: '同窓生キャリアマッチング',
      subtitle: '同窓生・メンターとつながる',
      icon: Handshake,
      iconBg: '#F9F0DB',
      iconColor: '#C58325',
      onClick: () => onNavigate('marche'),
    },
    {
      title: '会費納入・応援寄付',
      subtitle: '年会費納入＆母校応援寄付',
      icon: HeartHandshake,
      iconBg: '#FDECE8',
      iconColor: '#E25942',
      onClick: () => onNavigate('support'),
    },
    {
      title: '母校応援メッセージ',
      subtitle: '在校生への応援ボード',
      icon: MessagesSquare,
      iconBg: '#E7F5EE',
      iconColor: '#2E8B57',
      onClick: onOpenCheers,
    },
  ];

  return (
    <div className="w-full overflow-x-clip">
      {/* Top Digital Membership Card Band with Organic Pastel Blobs matching IMG_4658 */}
      <section className="relative pt-4 pb-5 sm:pt-7 sm:pb-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-8 top-0 w-40 sm:w-64 h-36 rounded-br-full bg-[#87C997]/65"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-14 -top-4 w-28 sm:w-44 h-24 rounded-b-full bg-[#F57C52]/75"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-6 top-0 w-24 sm:w-40 h-32 rounded-bl-full bg-[#64C0CB]/70"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-6 bottom-6 w-24 sm:w-36 h-24 rounded-tr-full bg-[#5BC0C5]/60"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-6 bottom-2 w-32 sm:w-48 h-28 rounded-tl-full bg-[#F7C74B]/75"
        />

        <div className="relative z-10 max-w-5xl mx-auto px-3.5 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-start">
            {/* Left Column: Membership Card + Stats Strip */}
            <div className="lg:col-span-6 space-y-3.5">
              {/* Signature Botanical Leaf-Framed Alumni Membership Card */}
              <div className="membership-leaf-frame p-2.5 sm:p-3.5 rounded-[22px] shadow-lg shadow-[#195E2F]/18">
                <div className="relative bg-[#FAF6EB] rounded-[14px] border border-[#B9C79E] p-3.5 sm:p-5 overflow-hidden">
                  {/* Top Header Row */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
                      <SchoolCrestIcon className="w-10 h-10 sm:w-11 sm:h-11 shrink-0" />
                      <div className="min-w-0">
                        <div className="font-display font-extrabold text-[12px] min-[390px]:text-[13px] sm:text-[15px] text-[#1A241D] leading-tight whitespace-nowrap jp-palt">
                          岩手県立花巻農業高等学校 同窓会
                        </div>
                        <div className="font-latin text-[9.5px] sm:text-[10.5px] font-bold tracking-[0.08em] text-[#5C6A5F] mt-0.5">
                          ALUMNI MEMBERSHIP CARD
                        </div>
                      </div>
                    </div>

                    <GoldSealBadge className="w-12 h-14 sm:w-14 sm:h-16 -mt-1 -mr-1 shrink-0" />
                  </div>

                  {/* Card Body: Portrait + Member Details + QR */}
                  <div className="mt-3 sm:mt-4 grid grid-cols-12 items-center gap-2.5 sm:gap-3">
                    {/* Circular Member Portrait */}
                    <div className="col-span-4 flex justify-center">
                      <div className="w-[84px] h-[84px] sm:w-[104px] sm:h-[104px] rounded-full overflow-hidden border-2 border-white shadow-sm bg-[#E9ECE6]">
                        <img
                          src="/assets/crops/member_taro.jpg"
                          alt={member.name}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    </div>

                    {/* Member Text Info */}
                    <div className="col-span-5 min-w-0">
                      <div className="font-display font-extrabold text-[18px] min-[390px]:text-[19px] sm:text-[22px] leading-tight text-[#1A241D] truncate">
                        {member.name}
                      </div>
                      <div className="font-latin text-[9.5px] sm:text-[11px] font-bold tracking-wider text-[#556158] mt-0.5 truncate">
                        {member.romaji}
                      </div>
                      <div className="mt-2 text-[11px] sm:text-[12.5px] font-bold text-[#223026] leading-snug tabular-nums">
                        <div className="whitespace-nowrap">{member.gradYear}</div>
                        <div className="text-[10px] min-[390px]:text-[10.5px] sm:text-[11.5px] font-medium text-[#435046] whitespace-nowrap jp-palt">
                          （{member.generation}・{member.department}）
                        </div>
                      </div>
                      <div className="mt-1.5 font-latin font-extrabold text-[11.5px] sm:text-[13px] text-[#1A241D] tabular-nums whitespace-nowrap">
                        {member.memberNo}
                      </div>
                    </div>

                    {/* Interactive QR Check-In Box */}
                    <div className="col-span-3 flex flex-col items-center text-center">
                      <button
                        onClick={onOpenQr}
                        className="p-1.5 bg-white rounded-xl border border-[#1F2A22]/12 shadow-xs hover:scale-105 active:scale-95 transition-transform cursor-pointer"
                        aria-label="受付用QRコードを拡大表示"
                      >
                        <QrCodeSvg className="w-14 h-14 sm:w-16 sm:h-16" />
                      </button>
                      <span className="mt-1 font-bold text-[8.5px] min-[390px]:text-[9px] sm:text-[10px] text-[#1F2A22] leading-tight whitespace-nowrap jp-palt">
                        受付用QRコード
                      </span>
                      <span className="text-[7.5px] sm:text-[8.5px] text-[#616F64] leading-tight whitespace-nowrap jp-palt">
                        入場時に提示
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* 3-Column Stats Strip */}
              <div className="hananou-card rounded-2xl py-3.5 px-2 grid grid-cols-3 divide-x divide-[#1F2A22]/10 text-center">
                <div className="px-1">
                  <div className="text-[10.5px] sm:text-[11.5px] text-[#556158] whitespace-nowrap">保有ポイント</div>
                  <div className="mt-0.5 font-latin font-extrabold text-[17px] sm:text-[20px] text-[#1A241D] tabular-nums whitespace-nowrap">
                    {member.points} <span className="text-[12px] font-bold">pt</span>
                  </div>
                </div>
                <div className="px-1">
                  <div className="text-[10.5px] sm:text-[11.5px] text-[#556158] whitespace-nowrap">参加イベント</div>
                  <div className="mt-0.5 font-display font-extrabold text-[17px] sm:text-[20px] text-[#1A241D] tabular-nums whitespace-nowrap">
                    {member.eventsAttended}回
                  </div>
                </div>
                <div className="px-1">
                  <div className="text-[10.5px] sm:text-[11.5px] text-[#556158] whitespace-nowrap">会員ランク</div>
                  <div className="mt-0.5 font-display font-extrabold text-[16px] sm:text-[19px] text-[#1A241D] whitespace-nowrap">
                    {member.rank}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column on Desktop / Below on Mobile: 6-Tile Grid + Benefit Banner */}
            <div className="lg:col-span-6 space-y-4">
              <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5">
                {tiles.map((tile) => {
                  const Icon = tile.icon;
                  return (
                    <button
                      key={tile.title}
                      onClick={tile.onClick}
                      className="hananou-card hananou-card-hover rounded-2xl px-2 py-4 sm:p-4 flex flex-col items-center justify-center text-center cursor-pointer"
                    >
                      <div
                        className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                        style={{ backgroundColor: tile.iconBg, color: tile.iconColor }}
                      >
                        <Icon className="w-5 h-5 stroke-[2.1]" />
                      </div>
                      <span className="mt-2.5 font-display font-extrabold text-[11px] min-[390px]:text-[11.5px] sm:text-[14px] text-[#1F2A22] leading-snug tracking-tight whitespace-nowrap jp-palt">
                        {tile.title}
                      </span>
                      <span className="mt-0.5 text-[9.5px] min-[390px]:text-[10px] sm:text-[11.5px] text-[#657268] leading-snug tracking-tight whitespace-nowrap jp-palt">
                        {tile.subtitle}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Member Benefit Highlight Banner matching IMG_4658 */}
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#FFF3D8] via-[#FEF9EC] to-[#E6F4E7] border border-[#195E2F]/12 p-4 shadow-xs">
                <SparkleIcon className="w-4 h-4 absolute top-2.5 right-3" />
                <div className="font-display font-extrabold text-[12.5px] sm:text-[14.5px] text-[#1F2A22]">
                  【会員特典】花巻市内の協賛店で特典が受けられます！
                </div>
                <div className="mt-2.5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-white/90 border border-[#D95D39]/20 flex items-center justify-center shrink-0">
                      <Store className="w-5 h-5 text-[#D95D39]" />
                    </div>
                    <p className="text-[10.5px] sm:text-[12px] text-[#3B483E] leading-snug">
                      カフェ、農家直売所、温泉施設など20店舗以上で割引やサービス実施中
                    </p>
                  </div>
                  <button
                    onClick={onOpenPerks}
                    className="px-3.5 py-2 rounded-xl bg-[#1D7C4C] hover:bg-[#16653C] active:scale-[0.98] text-white font-bold text-[11px] sm:text-[12px] shrink-0 transition-all cursor-pointer whitespace-nowrap shadow-xs"
                  >
                    対象スポットを見る
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Support Contact Link at Bottom */}
          <div className="mt-7 sm:mt-9 text-center">
            <p className="font-bold text-[12.5px] sm:text-[14px] text-[#2C372F]">
              困ったときは：同窓会事務局へのお問い合わせ
            </p>
            <button
              onClick={() => onNavigate('contact')}
              className="mt-2.5 px-7 py-2.5 rounded-xl bg-white hover:bg-[#EBF6EE] border-2 border-[#2C7B42] text-[#195E2F] font-bold text-[13px] sm:text-[14px] transition-colors cursor-pointer"
            >
              お問い合わせフォーム
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
