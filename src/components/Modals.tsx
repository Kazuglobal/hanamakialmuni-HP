import React, { useEffect, useState } from 'react';
import {
  X,
  CheckCircle2,
  MapPin,
  Clock,
  Gift,
  Heart,
  Calendar,
  Users,
  Send,
  BookOpen,
  Printer,
  Share2,
  ShieldCheck,
  FileText,
  ChevronRight,
} from 'lucide-react';
import {
  CheerMessage,
  EventBooking,
  MemberProfile,
  ModalState,
  SupportProject,
} from '../types';
import {
  AlumniJob,
  BYLAWS_SECTIONS,
  CircleGroup,
  GENERAL_MEETING_REPORT,
  HISTORY_TIMELINE,
  MarcheShop,
  NEWSLETTER_ISSUES,
  NewsItem,
  OFFICERS_LIST,
  PARTNER_PERKS,
  StoryItem,
  U30Event,
} from '../data/siteData';
import { LineIcon, QrCodeSvg } from './BotanicalIcons';

interface ModalsProps {
  modal: ModalState;
  onClose: () => void;
  member: MemberProfile;
  onUpdateMember: (updated: MemberProfile) => void;
  eventBookings: Record<string, EventBooking>;
  onBookEvent: (eventId: string, guests: number, note: string) => void;
  onCancelEvent: (eventId: string) => void;
  joinedCircleIds: string[];
  onToggleJoinCircle: (circleId: string) => void;
  onDonate: (projectId: string, amount: number) => void;
  cheers: CheerMessage[];
  onAddCheer: (author: string, gradYear: string, message: string) => void;
  onNotify: (msg: string) => void;
}

export function Modals({
  modal,
  onClose,
  member,
  onUpdateMember,
  eventBookings,
  onBookEvent,
  onCancelEvent,
  joinedCircleIds,
  onToggleJoinCircle,
  onDonate,
  cheers,
  onAddCheer,
  onNotify,
}: ModalsProps) {
  const [lineLinked, setLineLinked] = useState(false);
  const [donateAmount, setDonateAmount] = useState(3000);
  const [donateDone, setDonateDone] = useState(false);
  const [donateMethod, setDonateMethod] = useState('クレジットカード・スマホ決済');

  const [editForm, setEditForm] = useState(member);
  const [cheerInput, setCheerInput] = useState('');
  const [storySubmitName, setStorySubmitName] = useState('');
  const [storySubmitBody, setStorySubmitBody] = useState('');
  const [storySubmitted, setStorySubmitted] = useState(false);
  const [jobApplied, setJobApplied] = useState(false);

  const [guestCount, setGuestCount] = useState(1);
  const [bookingNote, setBookingNote] = useState('');
  const [meetingRsvp, setMeetingRsvp] = useState<'none' | 'attend' | 'proxy'>('none');
  const [selectedNewsletterId, setSelectedNewsletterId] = useState<string | null>(null);

  useEffect(() => {
    if (!modal.type) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [modal.type, onClose]);

  if (!modal.type) return null;

  const handleCopyShare = (label: string) => {
    try {
      navigator.clipboard?.writeText(window.location.href);
    } catch {
      // Clipboard fallback ignored cleanly
    }
    onNotify(`「${label}」のURLをコピーしました`);
  };

  const renderContent = () => {
    switch (modal.type) {
      case 'line':
        return (
          <div className="text-center space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-[#06C755] mx-auto flex items-center justify-center shadow-md">
              <LineIcon className="w-11 h-11" />
            </div>
            <div>
              <h3 className="font-display font-extrabold text-xl text-[#1A241D]">
                花農同窓会 LINE公式アカウント連携
              </h3>
              <p className="mt-1.5 text-sm text-[#4C584F] leading-relaxed">
                LINE連携により、総会・イベントのワンタップ出欠回答、デジタル会員証の即時提示、U-30オープンチャットへの参加がご利用いただけます。
              </p>
            </div>
            <div className="rounded-xl bg-[#FAF8EF] p-3.5 text-left text-xs text-[#354238] space-y-1">
              <div className="font-bold text-[#195E2F]">連携会員情報</div>
              <div>お名前：{member.name}（{member.gradYear}・{member.department}）</div>
              <div className="tabular-nums">会員番号：{member.memberNo}</div>
            </div>
            {lineLinked ? (
              <div className="rounded-xl bg-[#E3F3E8] p-4 text-[#195E2F] font-bold text-sm flex items-center justify-center gap-2">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                LINE連携が完了しました（+50pt付与）
              </div>
            ) : (
              <button
                onClick={() => {
                  setLineLinked(true);
                  onUpdateMember({ ...member, points: member.points + 50 });
                  onNotify('LINE公式アカウントとの連携が完了しました');
                }}
                className="w-full py-3.5 rounded-full bg-[#06C755] hover:bg-[#05B34C] text-white font-extrabold text-sm cursor-pointer shadow-sm"
              >
                LINEアカウントで連携・友だち追加する
              </button>
            )}
          </div>
        );

      case 'news': {
        const item = modal.payload?.item as NewsItem;
        if (!item) return null;
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  className="px-2.5 py-0.5 rounded-full text-xs font-bold"
                  style={{ backgroundColor: item.tagBg, color: item.tagText }}
                >
                  {item.tag}
                </span>
                <span className="text-xs text-[#667368] tabular-nums">{item.date}</span>
              </div>
              <button
                onClick={() => handleCopyShare(item.title)}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#556158] hover:text-[#195E2F] cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" />
                共有
              </button>
            </div>

            <h3 className="font-display font-extrabold text-lg sm:text-xl text-[#1A241D]">
              {item.title}
            </h3>

            {(item.schedule || item.location) && (
              <div className="rounded-xl bg-[#E3F3E8]/75 border border-[#195E2F]/15 p-3.5 text-xs sm:text-sm space-y-1.5 text-[#195E2F]">
                {item.schedule && (
                  <div className="flex items-start gap-2 font-bold">
                    <Clock className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{item.schedule}</span>
                  </div>
                )}
                {item.location && (
                  <div className="flex items-start gap-2 font-bold">
                    <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>会場：{item.location}</span>
                  </div>
                )}
              </div>
            )}

            <p className="text-sm leading-[1.8] text-[#354238]">{item.body}</p>

            {item.agenda && item.agenda.length > 0 && (
              <div className="rounded-xl bg-[#FAF8EF] border border-[#1F2A22]/8 p-3.5">
                <div className="font-display font-extrabold text-xs sm:text-sm text-[#1A241D] mb-2">
                  主な議題・プログラム
                </div>
                <ul className="space-y-1.5 text-xs sm:text-sm text-[#354238]">
                  {item.agenda.map((ag) => (
                    <li key={ag} className="leading-relaxed">
                      ・{ag}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {item.hasRsvp && (
              <div className="pt-1 border-t border-[#1F2A22]/8">
                {meetingRsvp !== 'none' ? (
                  <div className="rounded-xl bg-[#E3F3E8] p-3.5 text-center text-xs sm:text-sm font-bold text-[#195E2F] flex items-center justify-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    {meetingRsvp === 'attend'
                      ? '「出席」にてご回答を承りました。当日会場にてお待ちしております。'
                      : '「欠席（議決権委任状提出）」にて承りました。ご協力ありがとうございます。'}
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="text-xs font-bold text-[#4C584F]">Web出欠回答（会員番号：{member.memberNo}）</div>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        onClick={() => {
                          setMeetingRsvp('attend');
                          onNotify('出席のご回答を登録しました');
                        }}
                        className="py-2.5 rounded-xl bg-[#195E2F] hover:bg-[#144B25] text-white font-bold text-xs sm:text-sm cursor-pointer"
                      >
                        出席する
                      </button>
                      <button
                        onClick={() => {
                          setMeetingRsvp('proxy');
                          onNotify('委任状提出としてご回答を登録しました');
                        }}
                        className="py-2.5 rounded-xl bg-white hover:bg-[#FAF8EF] border border-[#195E2F]/35 text-[#195E2F] font-bold text-xs sm:text-sm cursor-pointer"
                      >
                        欠席（委任状提出）
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        );
      }

      case 'event': {
        const evt = modal.payload?.event as U30Event;
        if (!evt) return null;
        const existing = eventBookings[evt.id];
        return (
          <div className="space-y-4">
            <img
              src={evt.image}
              alt={evt.title}
              className="w-full h-44 sm:h-48 object-cover rounded-xl"
              referrerPolicy="no-referrer"
            />
            <div>
              <span className="inline-block px-3 py-0.5 rounded-full bg-[#FF6E41] text-white text-xs font-bold tabular-nums">
                {evt.code} | {evt.dateTimeLabel}
              </span>
              <h3 className="mt-2 font-display font-extrabold text-lg sm:text-xl text-[#1A241D]">
                {evt.title}
              </h3>
              <p className="mt-1.5 text-sm text-[#354238] leading-relaxed">{evt.description}</p>
            </div>

            <div className="rounded-xl bg-[#FAF8EF] p-3.5 text-xs sm:text-sm space-y-1.5 text-[#2F3B32] tabular-nums">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#195E2F] shrink-0" />
                <span>会場：{evt.venue}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#195E2F] shrink-0" />
                <span>会費：{evt.fee} ／ {evt.capacity}</span>
              </div>
            </div>

            {evt.program && (
              <div className="rounded-xl border border-[#1F2A22]/10 p-3.5">
                <div className="text-xs font-extrabold text-[#195E2F] mb-2">当日のタイムテーブル</div>
                <div className="space-y-1.5 text-xs sm:text-sm tabular-nums">
                  {evt.program.map((p) => (
                    <div key={p.time} className="flex items-baseline gap-3">
                      <span className="font-latin font-bold text-[#195E2F] w-11 shrink-0">{p.time}</span>
                      <span className="text-[#2F3B32]">{p.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {existing ? (
              <div className="space-y-3">
                <div className="rounded-xl bg-[#E3F3E8] border border-[#195E2F]/20 p-3.5 text-xs sm:text-sm space-y-1 text-[#195E2F]">
                  <div className="font-extrabold flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    参加予約が確定しています
                  </div>
                  <div className="tabular-nums">予約受付番号：<strong>{existing.bookingCode}</strong></div>
                  <div className="tabular-nums">参加人数：{existing.guests}名 ／ 申込者：{member.name}</div>
                  {existing.note && <div>ひとこと：{existing.note}</div>}
                </div>
                <button
                  onClick={() => {
                    onCancelEvent(evt.id);
                    onNotify('イベントの参加予約をキャンセルしました');
                  }}
                  className="w-full py-2.5 rounded-full bg-[#EEF2EE] hover:bg-[#E2E8E2] text-[#354238] font-bold text-xs sm:text-sm cursor-pointer"
                >
                  参加予約をキャンセルする
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  onBookEvent(evt.id, guestCount, bookingNote.trim());
                  onNotify(`「${evt.title}」の参加予約が完了しました（+100pt）`);
                }}
                className="space-y-3 pt-1 border-t border-[#1F2A22]/8"
              >
                <div className="grid grid-cols-3 gap-2.5">
                  <div>
                    <label className="block text-xs font-bold text-[#4C584F] mb-1">参加人数</label>
                    <select
                      value={guestCount}
                      onChange={(e) => setGuestCount(Number(e.target.value))}
                      className="w-full px-3 py-2 rounded-xl border border-[#1F2A22]/18 text-sm bg-white"
                    >
                      {[1, 2, 3, 4].map((n) => (
                        <option key={n} value={n}>{n}名</option>
                      ))}
                    </select>
                  </div>
                  <div className="col-span-2">
                    <label className="block text-xs font-bold text-[#4C584F] mb-1">
                      話してみたいテーマ（任意）
                    </label>
                    <input
                      value={bookingNote}
                      onChange={(e) => setBookingNote(e.target.value)}
                      placeholder="例：Uターン就職、新規就農について"
                      className="w-full px-3 py-2 rounded-xl border border-[#1F2A22]/18 text-sm"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-full bg-[#FF6E41] hover:bg-[#EB5A2D] text-white font-extrabold text-sm cursor-pointer shadow-sm"
                >
                  このイベントに参加予約する（+100pt）
                </button>
              </form>
            )}
          </div>
        );
      }

      case 'circle': {
        const circle = modal.payload?.circle as CircleGroup;
        if (!circle) return null;
        const joined = joinedCircleIds.includes(circle.id);
        return (
          <div className="space-y-4">
            <img
              src={circle.image}
              alt={circle.title}
              className="w-full h-44 object-cover rounded-xl"
              referrerPolicy="no-referrer"
            />
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display font-extrabold text-xl text-[#1A241D]">
                  {circle.title}
                </h3>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#195E2F] bg-[#E3F3E8] px-2.5 py-1 rounded-full tabular-nums">
                  <Users className="w-3.5 h-3.5" />
                  {circle.members + (joined ? 1 : 0)}名
                </span>
              </div>
              <div className="mt-2.5 rounded-xl bg-[#FAF8EF] p-3 text-xs space-y-1 text-[#2F3B32]">
                <div><strong>定例活動：</strong>{circle.schedule}</div>
                <div className="text-[#195E2F] font-bold">{circle.nextMeeting}</div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#354238]">{circle.detail}</p>
            </div>
            <button
              onClick={() => {
                onToggleJoinCircle(circle.id);
                onNotify(
                  joined
                    ? `「${circle.title}」の参加を解除しました`
                    : `「${circle.title}」に参加しました！次回定例会のご案内をお送りします`
                );
              }}
              className={`w-full py-3 rounded-full font-extrabold text-sm cursor-pointer transition-colors ${
                joined
                  ? 'bg-[#E3F3E8] text-[#195E2F] border border-[#195E2F]/25'
                  : 'bg-[#51A126] hover:bg-[#41861C] text-white'
              }`}
            >
              {joined ? 'サークルに参加中（退会する）' : 'このサークルに参加する'}
            </button>
          </div>
        );
      }

      case 'story': {
        const story = modal.payload?.story as StoryItem;
        if (!story) return null;
        return (
          <article className="space-y-4">
            <img
              src={story.image}
              alt={story.title}
              className="w-full h-48 sm:h-56 object-cover rounded-xl"
              referrerPolicy="no-referrer"
            />
            <div>
              <div className="flex items-center justify-between gap-2">
                <span
                  className="inline-block px-3 py-0.5 rounded-full text-xs font-bold text-white"
                  style={{ backgroundColor: story.badgeColor }}
                >
                  {story.badge}
                </span>
                <div className="flex items-center gap-3 text-xs text-[#667368]">
                  <span className="tabular-nums">{story.publishedAt}</span>
                  <button
                    onClick={() => handleCopyShare(story.title)}
                    className="inline-flex items-center gap-1 font-bold hover:text-[#195E2F] cursor-pointer"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    共有
                  </button>
                </div>
              </div>
              <h3 className="mt-2 font-display font-extrabold text-xl text-[#B54724]">
                {story.title}
              </h3>
              <p className="mt-1 text-xs font-bold text-[#4C584F]">{story.authorLine}</p>
            </div>

            <p className="text-sm leading-[1.8] text-[#2C372F] bg-[#FAF8EF] p-3.5 rounded-xl font-medium">
              {story.lead}
            </p>

            {/* Editorial Q&A Dialogue Format */}
            <div className="space-y-4">
              {story.qaList.map((qa, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex items-start gap-2">
                    <span className="font-latin font-extrabold text-sm text-[#195E2F] shrink-0">
                      Q{idx + 1}.
                    </span>
                    <h4 className="font-display font-extrabold text-sm text-[#1A241D] leading-snug">
                      {qa.question}
                    </h4>
                  </div>
                  <p className="text-sm leading-[1.8] text-[#2F3B32] pl-6">
                    {qa.answer}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[#1F2A22]/8">
              {story.hashtags.map((tag) => (
                <span key={tag} className="px-2.5 py-0.5 rounded-full bg-[#EFECE1] text-xs font-bold text-[#4C584F]">
                  {tag}
                </span>
              ))}
            </div>
          </article>
        );
      }

      case 'storySubmit':
        return (
          <div className="space-y-4">
            <h3 className="font-display font-extrabold text-xl text-[#1A241D]">
              取材・記事掲載のご推薦（自薦・他薦）
            </h3>
            {storySubmitted ? (
              <div className="rounded-xl bg-[#E3F3E8] p-5 text-center space-y-2">
                <CheckCircle2 className="w-10 h-10 text-[#51A126] mx-auto" />
                <p className="font-bold text-sm text-[#195E2F]">
                  ご推薦ありがとうございます。広報委員会にて内容を確認のうえ、順次ご連絡いたします。
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!storySubmitName.trim() || !storySubmitBody.trim()) return;
                  setStorySubmitted(true);
                  onNotify('取材リクエストを広報委員会へ送信しました');
                }}
                className="space-y-3"
              >
                <div>
                  <label className="block text-xs font-bold text-[#2C372F] mb-1">
                    お名前・卒業年度（自薦／他薦）
                  </label>
                  <input
                    required
                    value={storySubmitName}
                    onChange={(e) => setStorySubmitName(e.target.value)}
                    placeholder="例：花巻 太郎（2018年卒・園芸科学科）"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#1F2A22]/18 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#2C372F] mb-1">
                    ご活動内容・紹介したいエピソード
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={storySubmitBody}
                    onChange={(e) => setStorySubmitBody(e.target.value)}
                    placeholder="就農・起業・地域活動・同級生の活躍などをお知らせください"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#1F2A22]/18 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-full bg-[#FF6E41] hover:bg-[#EB5A2D] text-white font-extrabold text-sm cursor-pointer"
                >
                  広報委員会へ情報を送信する
                </button>
              </form>
            )}
          </div>
        );

      case 'qr':
        return (
          <div className="text-center space-y-4">
            <h3 className="font-display font-extrabold text-lg text-[#1A241D]">
              総会受付・協賛店提示用 デジタル会員証QR
            </h3>
            <div className="inline-block p-4 bg-white rounded-2xl border-2 border-[#195E2F]/25 shadow-md">
              <QrCodeSvg className="w-48 h-48 mx-auto" />
            </div>
            <div className="text-sm">
              <p className="font-display font-extrabold text-lg text-[#1A241D]">{member.name}</p>
              <p className="text-xs font-bold text-[#556158] tabular-nums">
                {member.memberNo} ／ {member.gradYear}（{member.department}）
              </p>
            </div>
            <p className="text-xs text-[#667368]">
              同窓会総会・イベント受付、または花巻市内協賛店レジにて本画面をご提示ください。
            </p>
          </div>
        );

      case 'profileEdit':
        return (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onUpdateMember(editForm);
              onNotify('会員プロフィール・近況情報を保存しました');
              onClose();
            }}
            className="space-y-3.5"
          >
            <h3 className="font-display font-extrabold text-lg text-[#1A241D]">
              登録情報・近況報告の更新
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold mb-1">氏名</label>
                <input
                  value={editForm.name}
                  onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-[#1F2A22]/18 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">ローマ字</label>
                <input
                  value={editForm.romaji}
                  onChange={(e) => setEditForm({ ...editForm, romaji: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-[#1F2A22]/18 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">卒業年度</label>
                <input
                  value={editForm.gradYear}
                  onChange={(e) => setEditForm({ ...editForm, gradYear: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-[#1F2A22]/18 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">学科</label>
                <input
                  value={editForm.department}
                  onChange={(e) => setEditForm({ ...editForm, department: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-[#1F2A22]/18 text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">現在の居住エリア</label>
              <input
                value={editForm.city}
                onChange={(e) => setEditForm({ ...editForm, city: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-[#1F2A22]/18 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">お仕事・近況</label>
              <input
                value={editForm.occupation}
                onChange={(e) => setEditForm({ ...editForm, occupation: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-[#1F2A22]/18 text-sm"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 rounded-full bg-[#195E2F] hover:bg-[#144B25] text-white font-extrabold text-sm cursor-pointer"
            >
              変更内容を保存する
            </button>
          </form>
        );

      case 'perks':
        return (
          <div className="space-y-3.5">
            <div className="flex items-center gap-2">
              <Gift className="w-5 h-5 text-[#D95D39]" />
              <h3 className="font-display font-extrabold text-lg text-[#1A241D]">
                同窓生限定優待スポット一覧
              </h3>
            </div>
            <p className="text-xs text-[#556158]">
              デジタル会員証をご提示いただくと、花巻市内の協賛店舗・施設にて以下の優待サービスが受けられます。
            </p>
            <div className="space-y-2.5 max-h-[52vh] overflow-y-auto pr-1">
              {PARTNER_PERKS.map((p) => (
                <div key={p.name} className="rounded-xl bg-[#FAF8EF] border border-[#1F2A22]/8 p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-sm text-[#1A241D]">{p.name}</span>
                    <span className="text-[10.5px] font-bold px-2 py-0.5 rounded-full bg-[#E3F3E8] text-[#195E2F]">
                      {p.category}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-bold text-[#B54724]">特典：{p.benefit}</p>
                  <p className="mt-0.5 text-[11px] text-[#667368]">エリア：{p.area}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'newsletter': {
        const activeIssue = NEWSLETTER_ISSUES.find((n) => n.id === selectedNewsletterId);
        return (
          <div className="space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#195E2F]" />
                <h3 className="font-display font-extrabold text-lg text-[#1A241D]">
                  デジタル会報誌アーカイブ
                </h3>
              </div>
              {activeIssue && (
                <button
                  onClick={() => setSelectedNewsletterId(null)}
                  className="text-xs font-bold text-[#195E2F] hover:underline cursor-pointer"
                >
                  一覧へ戻る
                </button>
              )}
            </div>

            {activeIssue ? (
              <div className="space-y-3.5">
                <div className="rounded-xl bg-[#E3F3E8]/70 p-4">
                  <div className="text-xs font-bold text-[#195E2F]">{activeIssue.issue} ／ {activeIssue.publishedAt}</div>
                  <h4 className="mt-1 font-display font-extrabold text-base text-[#1A241D]">
                    {activeIssue.title}
                  </h4>
                </div>
                <div className="space-y-2">
                  <div className="text-xs font-bold text-[#556158]">掲載コンテンツ目次</div>
                  {activeIssue.highlights.map((h) => (
                    <div key={h} className="rounded-xl bg-[#FAF8EF] p-3 text-xs sm:text-sm text-[#2F3B32] leading-relaxed">
                      ・{h}
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => window.print()}
                  className="w-full py-2.5 rounded-full border border-[#195E2F] text-[#195E2F] hover:bg-[#EBF6EE] font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  この号の要約を印刷・PDF保存
                </button>
              </div>
            ) : (
              <div className="space-y-2.5">
                {NEWSLETTER_ISSUES.map((n) => (
                  <button
                    key={n.id}
                    onClick={() => setSelectedNewsletterId(n.id)}
                    className="w-full text-left rounded-xl bg-[#FAF8EF] hover:bg-[#F3EEDB] border border-[#1F2A22]/10 p-3.5 flex items-center justify-between gap-3 transition-colors cursor-pointer"
                  >
                    <div>
                      <div className="text-xs font-bold text-[#195E2F]">{n.issue}（{n.publishedAt}）</div>
                      <div className="font-bold text-sm text-[#1A241D] mt-0.5">{n.title}</div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#195E2F] shrink-0" />
                  </button>
                ))}
              </div>
            )}
          </div>
        );
      }

      case 'cheers':
        return (
          <div className="space-y-4">
            <h3 className="font-display font-extrabold text-lg text-[#1A241D]">
              母校応援メッセージボード
            </h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!cheerInput.trim()) return;
                onAddCheer(member.name, `${member.gradYear}・${member.department}`, cheerInput.trim());
                setCheerInput('');
                onNotify('在校生への応援メッセージを投稿しました');
              }}
              className="flex gap-2"
            >
              <input
                value={cheerInput}
                onChange={(e) => setCheerInput(e.target.value)}
                placeholder="後輩たちへの応援メッセージを入力..."
                className="flex-1 px-3.5 py-2.5 rounded-xl border border-[#1F2A22]/18 text-sm"
              />
              <button
                type="submit"
                className="px-4 py-2.5 rounded-xl bg-[#51A126] hover:bg-[#41861C] text-white font-bold text-sm flex items-center gap-1 cursor-pointer shrink-0"
              >
                <Send className="w-4 h-4" />
                投稿
              </button>
            </form>
            <div className="space-y-2.5 max-h-[45vh] overflow-y-auto pr-1">
              {cheers.map((c) => (
                <div key={c.id} className="rounded-xl bg-[#FAF8EF] p-3.5 border border-[#1F2A22]/8">
                  <p className="text-sm text-[#1F2A22] leading-relaxed">「{c.message}」</p>
                  <div className="mt-1.5 flex items-center justify-between text-[11px] text-[#667368]">
                    <span className="font-bold">{c.author}（{c.gradYear}）</span>
                    <span className="tabular-nums">{c.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'notifications':
        return (
          <div className="space-y-3">
            <h3 className="font-display font-extrabold text-lg text-[#1A241D]">お知らせ通知</h3>
            <div className="space-y-2.5">
              <div className="rounded-xl bg-[#E3F3E8]/60 p-3.5 text-sm">
                <div className="font-bold text-[#195E2F]">2026年度定時総会・大懇親会のご案内</div>
                <p className="text-xs text-[#354238] mt-1">
                  10月17日（土）開催の定時総会について、Webからの出欠回答・委任状提出の受付を開始しました。
                </p>
              </div>
              <div className="rounded-xl bg-[#FAF8EF] p-3.5 text-sm">
                <div className="font-bold text-[#1A241D]">協賛店が新しく3店舗追加されました</div>
                <p className="text-xs text-[#354238] mt-1">
                  花巻温泉郷の日帰り湯や人気ベーカリーでデジタル会員証特典をご利用いただけます。
                </p>
              </div>
            </div>
          </div>
        );

      case 'settings':
        return (
          <div className="space-y-4">
            <h3 className="font-display font-extrabold text-lg text-[#1A241D]">会員・通知設定</h3>
            <label className="flex items-center justify-between p-3.5 rounded-xl bg-[#FAF8EF] cursor-pointer">
              <div>
                <div className="font-bold text-sm text-[#1A241D]">デジタル会報誌の配信を受け取る</div>
                <div className="text-xs text-[#667368]">年3回の最新号および総会案内をお届けします</div>
              </div>
              <input
                type="checkbox"
                checked={member.newsletterEnabled}
                onChange={(e) => {
                  onUpdateMember({ ...member, newsletterEnabled: e.target.checked });
                  onNotify('配信設定を更新しました');
                }}
                className="w-5 h-5 accent-[#195E2F]"
              />
            </label>
            <button
              onClick={onClose}
              className="w-full py-2.5 rounded-full bg-[#195E2F] text-white font-bold text-sm cursor-pointer"
            >
              設定を閉じる
            </button>
          </div>
        );

      case 'chairman':
        return (
          <div className="space-y-4">
            <div className="flex items-center gap-3.5">
              <img
                src="/assets/crops/about_chairman.jpg"
                alt="平賀健一会長"
                className="w-16 h-16 rounded-full object-cover object-top border-2 border-[#195E2F]/20"
                referrerPolicy="no-referrer"
              />
              <div>
                <h3 className="font-display font-extrabold text-lg text-[#1A241D]">
                  同窓会会長ご挨拶
                </h3>
                <p className="text-xs font-bold text-[#195E2F]">岩手県立花巻農業高等学校同窓会 会長 平賀 健一（第52期卒）</p>
              </div>
            </div>
            <div className="space-y-3 text-sm leading-[1.85] text-[#2C372F]">
              <p>
                岩手県立花巻農業高等学校同窓会の皆様におかれましては、日頃より同窓会事業ならびに母校教育の振興に格別のご理解とご支援を賜り、心より御礼申し上げます。
              </p>
              <p>
                大正10年に宮沢賢治先生が教壇に立たれ、「下ノ畑ニ居リマス」の言葉に象徴される現場主義と共生の精神を育まれた母校は、一世紀以上にわたり地域農業と社会を支える数多くの人材を輩出してまいりました。
              </p>
              <p>
                現在、同窓会では理事会およびU-30企画委員会での活発な議論を経て、公式WEBサイト・デジタル会員証・お仕事マルシェを統合した新しい交流基盤を整えました。世代や居住地を越えて「土に学び、未来を耕す」絆を深め、現役生徒の挑戦を力強く支えてまいります。今後とも変わらぬご参画をお願い申し上げます。
              </p>
            </div>
          </div>
        );

      case 'history':
        return (
          <div className="space-y-4">
            <h3 className="font-display font-extrabold text-lg text-[#1A241D]">
              花農と宮沢賢治先生・沿革アーカイブ
            </h3>
            <div className="space-y-3 max-h-[55vh] overflow-y-auto pr-1">
              {HISTORY_TIMELINE.map((h) => (
                <div key={h.year} className="rounded-xl bg-[#FAF8EF] p-3.5 border border-[#1F2A22]/8">
                  <div className="text-xs font-extrabold text-[#195E2F] tabular-nums">{h.year}</div>
                  <div className="font-bold text-sm text-[#1A241D] mt-0.5">{h.title}</div>
                  <p className="text-xs text-[#4C584F] mt-1 leading-relaxed">{h.desc}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'document': {
        const docType = modal.payload?.docType as 'rules' | 'officers' | 'report';
        const titles = {
          rules: '岩手県立花巻農業高等学校 同窓会会則・規約',
          officers: '2026年度 同窓会役員・理事名簿',
          report: GENERAL_MEETING_REPORT.title,
        };
        return (
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-[#195E2F] shrink-0" />
                <h3 className="font-display font-extrabold text-base sm:text-lg text-[#1A241D]">
                  {titles[docType || 'rules']}
                </h3>
              </div>
              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#195E2F]/30 text-[#195E2F] text-xs font-bold hover:bg-[#EBF6EE] shrink-0 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                印刷
              </button>
            </div>

            {docType === 'rules' && (
              <div className="space-y-2.5 max-h-[54vh] overflow-y-auto pr-1">
                {BYLAWS_SECTIONS.map((sec) => (
                  <div key={sec.article} className="rounded-xl bg-[#FAF8EF] p-3.5 text-xs sm:text-sm space-y-1">
                    <div className="font-extrabold text-[#195E2F]">{sec.article}</div>
                    <p className="text-[#2F3B32] leading-relaxed">{sec.text}</p>
                  </div>
                ))}
              </div>
            )}

            {docType === 'officers' && (
              <div className="space-y-2.5 max-h-[54vh] overflow-y-auto pr-1">
                <p className="text-xs font-bold text-[#556158]">
                  任期：令和7年4月1日〜令和9年3月31日（令和7年度定時総会選任）
                </p>
                <div className="divide-y divide-[#1F2A22]/10 bg-[#FAF8EF] px-4 py-1 rounded-xl text-xs sm:text-sm">
                  {OFFICERS_LIST.map((o) => (
                    <div key={`${o.role}-${o.name}`} className="py-2.5 flex items-center justify-between gap-3">
                      <div>
                        <span className="inline-block text-[11px] font-bold text-[#195E2F] mr-2">
                          {o.role}
                        </span>
                        <strong className="text-[#1A241D]">{o.name}</strong>
                        <span className="text-xs text-[#667368] ml-1.5">（{o.term}）</span>
                      </div>
                      <span className="text-[11px] text-[#556158] text-right">{o.note}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {docType === 'report' && (
              <div className="space-y-3.5 max-h-[56vh] overflow-y-auto pr-1 text-xs sm:text-sm">
                <div className="rounded-xl bg-[#E3F3E8]/70 p-3.5 space-y-1 text-[#195E2F]">
                  <div className="font-bold">開催日時・会場：{GENERAL_MEETING_REPORT.heldAt}</div>
                  <div>出席状況：{GENERAL_MEETING_REPORT.attendance}</div>
                </div>

                <div>
                  <div className="font-extrabold text-[#1A241D] mb-1.5">1. 会議決議事項（議事要旨）</div>
                  <div className="space-y-1.5">
                    {GENERAL_MEETING_REPORT.resolutions.map((r) => (
                      <div key={r.no} className="rounded-xl bg-[#FAF8EF] p-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-[#195E2F]">{r.no}</span>
                          <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-white text-[#195E2F] border border-[#195E2F]/20">
                            {r.result}
                          </span>
                        </div>
                        <div className="mt-1 text-[#2F3B32]">{r.subject}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="font-extrabold text-[#1A241D] mb-1.5">2. 令和7年度 収支決算概要</div>
                  <div className="divide-y divide-[#1F2A22]/10 bg-[#FAF8EF] px-3.5 py-1 rounded-xl tabular-nums">
                    {GENERAL_MEETING_REPORT.finance.map((f) => (
                      <div key={f.label} className="py-2 flex items-center justify-between gap-2">
                        <span className="text-[#354238]">{f.label}</span>
                        <strong className="text-[#1A241D] shrink-0">{f.amount}</strong>
                      </div>
                    ))}
                  </div>
                  <p className="mt-2 text-[11.5px] text-[#556158] leading-relaxed">
                    ※ {GENERAL_MEETING_REPORT.auditNote}
                  </p>
                </div>
              </div>
            )}
          </div>
        );
      }

      case 'donate': {
        const proj = modal.payload?.project as SupportProject | undefined;
        const presetMethod = (modal.payload?.method as string) || donateMethod;
        return (
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-[#FF6E41] fill-[#FF6E41]" />
              <h3 className="font-display font-extrabold text-lg text-[#1A241D]">
                母校支援・オンライン寄付
              </h3>
            </div>
            {proj && (
              <div className="rounded-xl bg-[#FAF8EF] p-3 text-xs sm:text-sm font-bold text-[#195E2F]">
                対象：{proj.title}
              </div>
            )}
            {donateDone ? (
              <div className="rounded-2xl bg-[#E3F3E8] p-5 text-center space-y-2">
                <CheckCircle2 className="w-11 h-11 text-[#51A126] mx-auto" />
                <div className="font-display font-extrabold text-lg text-[#195E2F] tabular-nums">
                  {donateAmount.toLocaleString()}円のご支援を受け付けました
                </div>
                <p className="text-xs text-[#354238] leading-relaxed">
                  後輩たちへの温かいご支援に心より感謝申し上げます。寄附金受領証明書のご案内は事務局よりメールにて送付いたします。
                </p>
              </div>
            ) : (
              <>
                <div>
                  <label className="block text-xs font-bold text-[#4C584F] mb-2">
                    応援金額を選択してください
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {[1000, 3000, 5000, 10000].map((amt) => (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => setDonateAmount(amt)}
                        className={`py-2.5 rounded-xl font-bold text-xs sm:text-sm tabular-nums cursor-pointer border transition-colors ${
                          donateAmount === amt
                            ? 'bg-[#FF6E41] text-white border-[#FF6E41]'
                            : 'bg-white text-[#1F2A22] border-[#1F2A22]/15 hover:border-[#FF6E41]'
                        }`}
                      >
                        {amt.toLocaleString()}円
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#4C584F] mb-1.5">決済方法</label>
                  <select
                    value={presetMethod}
                    onChange={(e) => setDonateMethod(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#1F2A22]/18 text-sm bg-white"
                  >
                    <option>クレジットカード・スマホ決済</option>
                    <option>ふるさと納税連携</option>
                    <option>銀行振込・会費納入</option>
                  </select>
                </div>
                <button
                  onClick={() => {
                    onDonate(proj?.id || 'proj-clubs', donateAmount);
                    setDonateDone(true);
                    onNotify(`${donateAmount.toLocaleString()}円のご支援を反映しました`);
                  }}
                  className="w-full py-3.5 rounded-full bg-[#FF6E41] hover:bg-[#EA592C] text-white font-extrabold text-sm cursor-pointer shadow-sm"
                >
                  {donateAmount.toLocaleString()}円で応援する
                </button>
              </>
            )}
          </div>
        );
      }

      case 'shop': {
        const shop = modal.payload?.shop as MarcheShop;
        if (!shop) return null;
        return (
          <div className="space-y-4">
            <img
              src={shop.image}
              alt={shop.name}
              className="w-full h-44 sm:h-52 object-cover rounded-xl"
              referrerPolicy="no-referrer"
            />
            <div>
              <span
                className="inline-block px-2.5 py-0.5 rounded-full text-xs font-bold text-white"
                style={{ backgroundColor: shop.badgeColor }}
              >
                {shop.badge}
              </span>
              <h3 className="mt-1.5 font-display font-extrabold text-xl text-[#1A241D]">
                {shop.name}
              </h3>
              <p className="mt-1 text-sm text-[#354238]">{shop.description}</p>
            </div>
            <div className="rounded-xl bg-[#FAF8EF] p-3.5 space-y-1.5 text-xs sm:text-sm text-[#2F3B32]">
              <div><strong>代表：</strong>{shop.owner}</div>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#195E2F] shrink-0" />
                <span>{shop.location}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#195E2F] shrink-0" />
                <span>{shop.hours}</span>
              </div>
              <div className="text-xs text-[#556158] pt-1">{shop.contactNote}</div>
            </div>
            <div className="rounded-xl bg-[#FCE9E3]/70 border border-[#DF6B45]/25 p-3.5 text-xs sm:text-sm">
              <div className="font-extrabold text-[#B54724] flex items-center gap-1.5">
                <Gift className="w-4 h-4" />
                同窓生限定特典
              </div>
              <p className="mt-1 text-[#354238]">{shop.perkDetail}</p>
            </div>
          </div>
        );
      }

      case 'job': {
        const job = modal.payload?.job as AlumniJob;
        if (!job) return null;
        return (
          <div className="space-y-4">
            <span className="inline-block px-3 py-0.5 rounded-full bg-[#195E2F] text-white text-xs font-bold">
              {job.tag}
            </span>
            <h3 className="font-display font-extrabold text-lg sm:text-xl text-[#1A241D]">
              {job.title}
            </h3>
            <div className="rounded-xl bg-[#FAF8EF] p-3.5 text-xs sm:text-sm space-y-1 text-[#2F3B32]">
              <div><strong>募集・担当：</strong>{job.company}</div>
              <div><strong>場所：</strong>{job.location}</div>
              <div><strong>形式：</strong>{job.type}</div>
            </div>
            <p className="text-sm leading-relaxed text-[#354238]">{job.summary}</p>
            {job.details && (
              <ul className="space-y-1.5 text-xs sm:text-sm text-[#2F3B32] bg-[#FAF8EF] p-3.5 rounded-xl">
                {job.details.map((d) => (
                  <li key={d}>・{d}</li>
                ))}
              </ul>
            )}
            {jobApplied ? (
              <div className="rounded-xl bg-[#E3F3E8] p-3.5 text-center font-bold text-sm text-[#195E2F]">
                面談・相談リクエストを受け付けました。キャリアマッチング担当より2営業日以内にご連絡いたします。
              </div>
            ) : (
              <button
                onClick={() => {
                  setJobApplied(true);
                  onNotify('キャリア相談・エントリーリクエストを送信しました');
                }}
                className="w-full py-3 rounded-full bg-[#195E2F] hover:bg-[#144B25] text-white font-extrabold text-sm cursor-pointer"
              >
                気軽に話を聞いてみる・面談を申し込む
              </button>
            )}
          </div>
        );
      }

      case 'privacy':
        return (
          <div className="space-y-3.5">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#195E2F]" />
              <h3 className="font-display font-extrabold text-lg text-[#1A241D]">
                プライバシーポリシー（個人情報保護方針）
              </h3>
            </div>
            <div className="space-y-2.5 text-xs sm:text-sm leading-relaxed text-[#354238] max-h-[54vh] overflow-y-auto pr-1">
              <p>
                岩手県立花巻農業高等学校同窓会（以下「本会」）は、会員の皆様からお預かりする個人情報の重要性を認識し、個人情報保護法および関連法令を遵守して適切に管理いたします。
              </p>
              <p>
                <strong>1. 利用目的：</strong>
                定時総会・支部総会・U-30交流会のご案内、会報誌の発送、デジタル会員証の運用、母校応援基金の受領管理、および会員名簿の維持管理に限定して利用いたします。
              </p>
              <p>
                <strong>2. 第三者提供の制限：</strong>
                法令に基づく場合を除き、ご本人の同意なく第三者へ個人情報を提供いたしません。
              </p>
              <p>
                <strong>3. 開示・訂正・利用停止：</strong>
                ご登録内容の変更や会報誌の送付停止等は、「お問い合わせ・各種手続き」ページまたは黎明館事務局窓口にて速やかに対応いたします。
              </p>
            </div>
          </div>
        );

      case 'terms':
        return (
          <div className="space-y-3.5">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-[#195E2F]" />
              <h3 className="font-display font-extrabold text-lg text-[#1A241D]">
                公式WEBサイト利用規約
              </h3>
            </div>
            <div className="space-y-2.5 text-xs sm:text-sm leading-relaxed text-[#354238] max-h-[54vh] overflow-y-auto pr-1">
              <p>
                本ウェブサイトは、岩手県立花巻農業高等学校同窓会事務局が運営する公式情報プラットフォームです。
              </p>
              <p>
                <strong>1. 著作権：</strong>
                本サイトに掲載される文章・写真・校章・イラスト等の著作権は本会または正当な権利者に帰属します。無断転載・商用転用を禁じます。
              </p>
              <p>
                <strong>2. コミュニティおよびマルシェの利用：</strong>
                会員同士の誠実な交流と相互扶助を前提とし、営利目的の無断勧誘や公序良俗に反する投稿・行為を禁止いたします。
              </p>
              <p>
                <strong>3. お問い合わせ：</strong>
                掲載内容の訂正依頼や取材に関するお問い合わせは、同窓会事務局（〒025-0004 岩手県花巻市葛1-68 黎明館内）までご連絡ください。
              </p>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
    >
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div className="relative z-10 w-full sm:max-w-lg bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl max-h-[88vh] flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-5 pt-3.5 pb-2 border-b border-[#1F2A22]/6">
          <div className="w-10 h-1 rounded-full bg-[#1F2A22]/15 mx-auto sm:hidden" />
          <button
            onClick={onClose}
            className="ml-auto w-9 h-9 rounded-full hover:bg-[#F3F0E4] flex items-center justify-center cursor-pointer"
            aria-label="閉じる"
          >
            <X className="w-5 h-5 text-[#2C372F]" />
          </button>
        </div>
        <div className="p-5 sm:p-6 overflow-y-auto">{renderContent()}</div>
      </div>
    </div>
  );
}
