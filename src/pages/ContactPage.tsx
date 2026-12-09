import React, { useState } from 'react';
import {
  MapPin,
  Mail,
  FileBadge2,
  CalendarClock,
  CheckCircle2,
  Phone,
  AlertCircle,
} from 'lucide-react';
import {
  MailboxIllustration,
  SparkleIcon,
  SproutDoodle,
} from '../components/BotanicalIcons';

interface ContactPageProps {
  defaultTopic?: string;
}

const TOPICS = [
  '同窓会について',
  'イベントについて',
  '会員情報変更（住所・連絡先）',
  '会報誌の送付設定',
  '証明書・発行手続き',
  'お仕事掲載・求人の相談',
  'その他',
];

export function ContactPage({ defaultTopic }: ContactPageProps) {
  const [name, setName] = useState('');
  const [gradInfo, setGradInfo] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState(defaultTopic || TOPICS[0]);
  const [message, setMessage] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState('');
  const [step, setStep] = useState<'form' | 'confirm' | 'done'>('form');
  const [quickNotice, setQuickNotice] = useState('');
  const [receiptNo, setReceiptNo] = useState('');

  const quickProcedures = [
    {
      title: '住所・連絡先の変更',
      sub: 'Address Change',
      icon: MapPin,
      iconColor: '#E86843',
      topicValue: '会員情報変更（住所・連絡先）',
      template: '【新住所・新しい連絡先】\n郵便番号：\nご住所：\n電話番号：',
    },
    {
      title: '会報誌の送付設定',
      sub: 'Newsletter Settings',
      icon: Mail,
      iconColor: '#2E8E7E',
      topicValue: '会報誌の送付設定',
      template: '【ご希望の設定】\n・デジタル会報誌へ切替 / 送付再開 / 送付停止：',
    },
    {
      title: '証明書・発行手続き',
      sub: 'Certificates',
      icon: FileBadge2,
      iconColor: '#3B9453',
      topicValue: '証明書・発行手続き',
      template: '【必要証明書の種類・部数】\n例：卒業証明書 1部（用途：）',
    },
    {
      title: 'イベント参加の変更',
      sub: 'Event Changes',
      icon: CalendarClock,
      iconColor: '#3A82B5',
      topicValue: 'イベントについて',
      template: '【対象イベント名・変更内容】\n例：第3回若手キャリアカフェの参加人数変更',
    },
  ];

  const handleQuickSelect = (proc: (typeof quickProcedures)[number]) => {
    setTopic(proc.topicValue);
    if (!message.trim()) {
      setMessage(proc.template);
    }
    setQuickNotice(`「${proc.title}」を選択しました。下のフォームにご入力ください。`);
    const el = document.getElementById('contact-form-section');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('お名前を入力してください。');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('有効なメールアドレスを入力してください。');
      return;
    }
    if (!message.trim()) {
      setError('お問い合わせ内容を入力してください。');
      return;
    }
    if (!agreed) {
      setError('個人情報の取り扱いに同意してください。');
      return;
    }
    setError('');
    setStep('confirm');
  };

  const handleSubmitFinal = () => {
    const code = `INQ-2026-${String(Math.floor(1000 + Math.random() * 9000))}`;
    setReceiptNo(code);
    setStep('done');
  };

  const handleReset = () => {
    setName('');
    setGradInfo('');
    setEmail('');
    setPhone('');
    setTopic(TOPICS[0]);
    setMessage('');
    setAgreed(false);
    setQuickNotice('');
    setReceiptNo('');
    setStep('form');
  };

  return (
    <div className="w-full overflow-x-clip">
      {/* Hero Banner with Red Mailbox Illustration matching IMG_4662 */}
      <section className="relative bg-[#FDFBF3] overflow-hidden border-b border-[#1F2A22]/8 py-7 sm:py-10">
        <svg
          viewBox="0 0 800 280"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 w-full h-full"
          aria-hidden="true"
        >
          <path d="M0,0 L165,0 C145,65 80,75 0,115 Z" fill="#77C07D" opacity="0.72" />
          <path d="M610,0 L800,0 L800,130 C710,110 665,60 610,0 Z" fill="#6AC5C9" opacity="0.75" />
          <path d="M0,175 C65,200 105,235 135,280 L0,280 Z" fill="#F6C84C" opacity="0.82" />
          <path d="M645,280 C695,220 745,195 800,175 L800,280 Z" fill="#F47E4F" opacity="0.82" />
        </svg>

        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <div className="flex items-center justify-center gap-3">
            <SparkleIcon className="w-5 h-5" />
            <MailboxIllustration className="w-20 h-20 sm:w-24 sm:h-24" />
            <SproutDoodle className="w-7 h-7" />
          </div>
          <h2 className="mt-2 font-display font-extrabold text-[22px] sm:text-[32px] text-[#1A241D] whitespace-nowrap">
            お問い合わせ・各種お手続き
          </h2>
          <p className="mt-1.5 text-[11.5px] sm:text-[14px] text-[#4C584F] leading-relaxed jp-phrase">
            住所変更、会報誌の送付停止・再開、証明書発行、
            <br />
            お問い合わせはこちらから。
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-3.5 sm:px-6 py-6 sm:py-9 space-y-7 sm:space-y-9">
        {/* よくあるお手続き（Webで完結） */}
        <section>
          <h3 className="font-display font-extrabold text-[15.5px] sm:text-[19px] text-[#1A241D] mb-3">
            よくあるお手続き（Webで完結）
          </h3>

          <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
            {quickProcedures.map((proc) => {
              const Icon = proc.icon;
              return (
                <button
                  key={proc.title}
                  onClick={() => handleQuickSelect(proc)}
                  className="bg-white hananou-card-hover rounded-2xl border-[1.5px] border-[#66AF7A] px-2.5 py-3 sm:px-5 sm:py-4 flex items-center gap-2 sm:gap-3.5 text-left cursor-pointer"
                >
                  <div
                    className="w-8 h-8 sm:w-11 sm:h-11 rounded-xl bg-[#F5FAF5] flex items-center justify-center shrink-0"
                    style={{ color: proc.iconColor }}
                  >
                    <Icon className="w-4 h-4 sm:w-6 sm:h-6" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-display font-extrabold text-[11px] min-[390px]:text-[11.5px] sm:text-[14.5px] text-[#1A241D] leading-snug tracking-tight whitespace-nowrap jp-palt">
                      {proc.title}
                    </div>
                    <div className="font-latin text-[9.5px] sm:text-[11.5px] text-[#667368] whitespace-nowrap mt-0.5">
                      {proc.sub}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* お問い合わせフォーム */}
        <section id="contact-form-section" className="scroll-mt-32">
          <h3 className="font-display font-extrabold text-[15.5px] sm:text-[19px] text-[#1A241D] mb-3">
            お問い合わせフォーム
          </h3>

          {quickNotice && step === 'form' && (
            <div className="mb-4 px-4 py-2.5 rounded-xl bg-[#E3F3E8] border border-[#195E2F]/20 text-[12.5px] font-bold text-[#195E2F]">
              {quickNotice}
            </div>
          )}

          {step === 'done' ? (
            <div className="hananou-card rounded-2xl p-6 sm:p-8 text-center">
              <CheckCircle2 className="w-12 h-12 text-[#51A126] mx-auto" />
              <h4 className="mt-3 font-display font-extrabold text-[19px] sm:text-[22px] text-[#1A241D]">
                お問い合わせを受け付けました
              </h4>
              {receiptNo && (
                <div className="mt-2 inline-block px-4 py-1.5 rounded-full bg-[#E3F3E8] text-[#195E2F] font-latin font-extrabold text-xs sm:text-sm tabular-nums">
                  受付番号：{receiptNo}
                </div>
              )}
              <p className="mt-2.5 text-[13px] sm:text-[14px] text-[#4C584F] leading-relaxed">
                {name} 様、ご連絡ありがとうございます。
                <br />
                同窓会事務局にて内容を確認のうえ、通常2〜3営業日以内にご返信いたします。
              </p>
              <button
                onClick={handleReset}
                className="mt-5 px-6 py-2.5 rounded-full bg-[#195E2F] hover:bg-[#144B25] text-white font-bold text-sm cursor-pointer"
              >
                別のお問い合わせを送る
              </button>
            </div>
          ) : step === 'confirm' ? (
            <div className="hananou-card rounded-2xl p-5 sm:p-7 space-y-4">
              <h4 className="font-display font-extrabold text-[16px] sm:text-[18px] text-[#195E2F]">
                送信内容のご確認
              </h4>
              <dl className="divide-y divide-[#1F2A22]/10 text-[13px] sm:text-[14px]">
                <div className="py-2.5 grid grid-cols-3 gap-2">
                  <dt className="text-[#667368] font-bold">お名前</dt>
                  <dd className="col-span-2 font-bold text-[#1A241D]">{name}</dd>
                </div>
                <div className="py-2.5 grid grid-cols-3 gap-2">
                  <dt className="text-[#667368] font-bold">卒業年度 / 科</dt>
                  <dd className="col-span-2 text-[#1A241D]">{gradInfo || '未入力'}</dd>
                </div>
                <div className="py-2.5 grid grid-cols-3 gap-2">
                  <dt className="text-[#667368] font-bold">メールアドレス</dt>
                  <dd className="col-span-2 text-[#1A241D] break-all">{email}</dd>
                </div>
                <div className="py-2.5 grid grid-cols-3 gap-2">
                  <dt className="text-[#667368] font-bold">お電話番号</dt>
                  <dd className="col-span-2 text-[#1A241D] tabular-nums">{phone || '未入力'}</dd>
                </div>
                <div className="py-2.5 grid grid-cols-3 gap-2">
                  <dt className="text-[#667368] font-bold">お問い合わせ項目</dt>
                  <dd className="col-span-2 font-bold text-[#195E2F]">{topic}</dd>
                </div>
                <div className="py-2.5 grid grid-cols-3 gap-2">
                  <dt className="text-[#667368] font-bold">お問い合わせ内容</dt>
                  <dd className="col-span-2 whitespace-pre-wrap text-[#1A241D]">{message}</dd>
                </div>
              </dl>

              <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
                <button
                  onClick={() => setStep('form')}
                  className="flex-1 py-3 rounded-xl border border-[#1F2A22]/20 bg-white hover:bg-[#FAF8EE] font-bold text-sm text-[#2C372F] cursor-pointer"
                >
                  修正する
                </button>
                <button
                  onClick={handleSubmitFinal}
                  className="flex-1 py-3 rounded-xl bg-[#FF6E41] hover:bg-[#EA592C] text-white font-extrabold text-sm cursor-pointer shadow-xs"
                >
                  この内容で送信する
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleConfirm} className="space-y-4">
              {error && (
                <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-[#FCEAE6] border border-[#E85B3C]/30 text-[#B8321A] text-xs sm:text-sm font-bold">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-[12.5px] sm:text-[13.5px] text-[#1A241D] mb-1.5">
                    お名前 <span className="text-[#D9432B]">（必須）</span>
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="例: 花巻 太郎"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#1F2A22]/18 text-[13.5px] focus:outline-none focus:border-[#195E2F] focus:ring-2 focus:ring-[#195E2F]/15"
                  />
                </div>

                <div>
                  <label className="block font-bold text-[12.5px] sm:text-[13.5px] text-[#1A241D] mb-1.5">
                    卒業年度 / 科（わかる範囲で）
                  </label>
                  <input
                    type="text"
                    value={gradInfo}
                    onChange={(e) => setGradInfo(e.target.value)}
                    placeholder="例: 2018年度卒・園芸科学科"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#1F2A22]/18 text-[13.5px] focus:outline-none focus:border-[#195E2F] focus:ring-2 focus:ring-[#195E2F]/15"
                  />
                </div>

                <div>
                  <label className="block font-bold text-[12.5px] sm:text-[13.5px] text-[#1A241D] mb-1.5">
                    メールアドレス <span className="text-[#D9432B]">（必須）</span>
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="例: name@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#1F2A22]/18 text-[13.5px] focus:outline-none focus:border-[#195E2F] focus:ring-2 focus:ring-[#195E2F]/15"
                  />
                </div>

                <div>
                  <label className="block font-bold text-[12.5px] sm:text-[13.5px] text-[#1A241D] mb-1.5">
                    お電話番号
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="例: 090-0000-0000"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#1F2A22]/18 text-[13.5px] focus:outline-none focus:border-[#195E2F] focus:ring-2 focus:ring-[#195E2F]/15 tabular-nums"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-[12.5px] sm:text-[13.5px] text-[#1A241D] mb-1.5">
                  お問い合わせ項目 <span className="text-[#D9432B]">（必須）</span>
                </label>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#1F2A22]/18 text-[13.5px] focus:outline-none focus:border-[#195E2F] focus:ring-2 focus:ring-[#195E2F]/15"
                >
                  {TOPICS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-bold text-[12.5px] sm:text-[13.5px] text-[#1A241D] mb-1.5">
                  お問い合わせ内容 <span className="text-[#D9432B]">（必須）</span>
                </label>
                <textarea
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="メッセージを入力してください"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#1F2A22]/18 text-[13.5px] focus:outline-none focus:border-[#195E2F] focus:ring-2 focus:ring-[#195E2F]/15"
                />
              </div>

              <label className="flex items-center gap-2.5 cursor-pointer select-none pt-1">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="w-4 h-4 rounded accent-[#195E2F] cursor-pointer"
                />
                <span className="text-[12.5px] sm:text-[13.5px] text-[#2C372F] font-medium">
                  個人情報の取り扱いに同意する
                </span>
              </label>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-[#FF6E41] hover:bg-[#EA592C] active:scale-[0.99] text-white font-extrabold text-[14.5px] sm:text-[15.5px] shadow-sm transition-all cursor-pointer"
              >
                送信内容を確認する
              </button>
            </form>
          )}
        </section>

        {/* お電話・FAX・窓口でのお問い合わせ */}
        <section className="hananou-card rounded-2xl p-4 sm:p-6">
          <div className="flex items-center gap-2 font-display font-extrabold text-[14.5px] sm:text-[16.5px] text-[#1A241D]">
            <Phone className="w-4 h-4 text-[#195E2F]" />
            <h3>お電話・FAX・窓口でのお問い合わせ</h3>
          </div>
          <div className="mt-2.5 text-[12.5px] sm:text-[14px] leading-[1.8] text-[#2F3B32] tabular-nums">
            <p className="font-bold">岩手県立花巻農業高等学校同窓会事務局（花農資料館・黎明館内）</p>
            <p>TEL：0198-26-3131（受付時間：平日 9:00〜16:00／祝祭日・年末年始を除く）</p>
            <p>FAX：0198-26-3132 ／ メール：info@hananou-alumni.jp</p>
            <p>住所：〒025-0004 岩手県花巻市葛1-68（JR花巻空港駅より車で約5分・新花巻駅より約12分）</p>
          </div>
        </section>
      </div>
    </div>
  );
}
