import React, { useState } from 'react';
import { ArrowLeft, Check, Copy, FileText, Mail, ShieldCheck } from 'lucide-react';
import { PageId } from '../types';

interface TermsOfServicePageProps {
  onNavigate: (page: PageId) => void;
  onNotify: (msg: string) => void;
}

export function TermsOfServicePage({ onNavigate, onNotify }: TermsOfServicePageProps) {
  const [copied, setCopied] = useState(false);

  const canonicalUrl =
    typeof window !== 'undefined' ? `${window.location.origin}/terms` : '/terms';

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(canonicalUrl);
      setCopied(true);
      onNotify('利用規約のURLをコピーしました');
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      onNotify('URLバーからアドレスをコピーしてください');
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-3.5 sm:px-6 pt-6 sm:pt-9 pb-10">
      {/* Header Banner */}
      <section className="hananou-card rounded-3xl p-5 sm:p-8 bg-white border border-[#195E2F]/12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E3F3E8] text-[#195E2F] text-xs font-extrabold">
            <FileText className="w-4 h-4 shrink-0" />
            <span>公式WEB・公式LINE共通</span>
          </div>

          <button
            type="button"
            onClick={handleCopyUrl}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FAF8EF] hover:bg-[#EFEBD8] border border-[#1F2A22]/12 text-[#195E2F] text-xs font-bold transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>URLをコピーしました</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>このページのURLをコピー</span>
              </>
            )}
          </button>
        </div>

        <h1 className="mt-3 font-display font-black text-[22px] sm:text-[30px] leading-snug text-[#101B13]">
          利用規約
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-[#4C584F] leading-relaxed">
          この利用規約（以下「本規約」といいます。）は、岩手県立花巻農業高等学校同窓会（以下「本会」といいます。）が運営する公式WEBサイトおよび公式LINEアカウント（以下総称して「本サービス」といいます。）の利用条件を定めるものです。ご利用の皆さまは、本規約に同意のうえ本サービスをご利用ください。
        </p>
        <p className="mt-2 text-[11px] sm:text-xs text-[#667368] tabular-nums">
          制定日：2026年6月1日 ／ 最終改定日：2026年10月1日
        </p>

        {/* Main Articles */}
        <div className="mt-6 space-y-6 text-[13px] sm:text-[14.5px] leading-[1.85] text-[#28332B]">
          <section className="space-y-2">
            <h2 className="font-display font-extrabold text-[15.5px] sm:text-[17px] text-[#195E2F] border-b border-[#195E2F]/15 pb-1.5">
              第1条（適用範囲）
            </h2>
            <p>
              本規約は、本会の会員（卒業生および現旧教職員）、在校生、保護者、地域の方々その他本サービスを閲覧・利用されるすべての方に適用されます。
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-extrabold text-[15.5px] sm:text-[17px] text-[#195E2F] border-b border-[#195E2F]/15 pb-1.5">
              第2条（提供内容および変更・中断）
            </h2>
            <p>
              本会は、定時総会・支部総会・行事・同期会のご案内、会報誌「黎明」の公開、卒業生インタビュー、お仕事マルシェ、母校支援・応援基金の案内、AI案内コンシェルジュおよびLINE公式アカウントによる情報配信等を提供します。なお、システム保守、天災その他の事由により、事前の通知なく本サービスの全部または一部を変更・中断・終了することがあります。
            </p>
          </section>

          <section className="space-y-2 rounded-2xl bg-[#E3F3E8]/55 border border-[#195E2F]/18 p-4 sm:p-5">
            <h2 className="font-display font-extrabold text-[15.5px] sm:text-[17px] text-[#195E2F]">
              第3条（LINE公式アカウントの利用について）
            </h2>
            <ul className="list-disc pl-5 space-y-1.5 text-[#1F3526]">
              <li>
                LINE公式アカウントの友だち追加および配信受信は無料ですが、ご利用に伴う通信料は利用者のご負担となります。
              </li>
              <li>
                本会のLINE公式アカウントでは、利用者が任意に選択した配信タグ等に基づいて、総会・行事・会報誌などのお知らせをお届けします。
              </li>
              <li>
                配信の停止を希望される場合は、LINEアプリ上のブロック機能によりいつでも利用を終了できます。
              </li>
              <li>
                LINEアプリ自体の仕様・障害等については、LINEヤフー株式会社の定める規約に従うものとし、本会は責任を負いかねます。
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-extrabold text-[15.5px] sm:text-[17px] text-[#195E2F] border-b border-[#195E2F]/15 pb-1.5">
              第4条（禁止事項）
            </h2>
            <p>本サービスの利用にあたり、以下の行為を禁止いたします。</p>
            <ul className="list-disc pl-5 space-y-1 text-[#354238]">
              <li>法令または公序良俗に反する行為</li>
              <li>本会、母校、他の会員または第三者の名誉・信用・プライバシー・知的財産権を侵害する行為</li>
              <li>本会の許可なく行う営利目的の宣伝、勧誘、営業行為または政治・宗教活動</li>
              <li>他の会員や関係者になりすます行為、虚偽の情報を送信・登録する行為</li>
              <li>本サービスのサーバーやネットワークに過度な負荷をかける行為、不正アクセス等の妨害行為</li>
              <li>その他、本会が不適切と判断する行為</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-extrabold text-[15.5px] sm:text-[17px] text-[#195E2F] border-b border-[#195E2F]/15 pb-1.5">
              第5条（著作権・知的財産権）
            </h2>
            <p>
              本サービスに掲載される文章、写真、校章、ロゴ、イラスト、資料等の著作権その他の知的財産権は、本会または正当な権利者に帰属します。私的使用など著作権法上認められた範囲を超えて、無断で複製、転載、改変、商用利用することを禁じます。
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-extrabold text-[15.5px] sm:text-[17px] text-[#195E2F] border-b border-[#195E2F]/15 pb-1.5">
              第6条（免責事項）
            </h2>
            <p>
              本会は、本サービスに掲載する情報の正確性・最新性の確保に努めますが、その完全性を保証するものではありません。また、お仕事マルシェ掲載店舗での取引、イベント参加、外部リンク先サイトの利用、およびAI案内コンシェルジュの回答内容に起因して生じた損害について、本会に故意または重大な過失がある場合を除き責任を負いかねます。重要な手続きや最新条件については事務局窓口へご確認ください。
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-extrabold text-[15.5px] sm:text-[17px] text-[#195E2F] border-b border-[#195E2F]/15 pb-1.5">
              第7条（規約の変更・準拠法および管轄）
            </h2>
            <p>
              本会は、必要と判断した場合には本規約を改定できるものとし、改定後の規約は本ページに掲載した時点から効力を生じます。本規約の解釈には日本法を準拠法とし、本サービスに関して紛争が生じた場合は、本会事務局所在地を管轄する盛岡地方裁判所を第一審の専属的合意管轄裁判所とします。
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-extrabold text-[15.5px] sm:text-[17px] text-[#195E2F] border-b border-[#195E2F]/15 pb-1.5">
              第8条（お問い合わせ窓口）
            </h2>
            <div className="rounded-xl bg-[#FAF8EF] border border-[#1F2A22]/10 p-4 text-xs sm:text-sm space-y-1">
              <p className="font-extrabold text-[#1A241D]">
                岩手県立花巻農業高等学校同窓会事務局（花農資料館・黎明館内）
              </p>
              <p>住所：〒025-0004 岩手県花巻市葛1-68</p>
              <p className="tabular-nums">電話：0198-26-3131（平日 9:00〜16:00／祝祭日・年末年始を除く）</p>
              <p>メール：info@hananou-alumni.jp</p>
            </div>
          </section>
        </div>

        {/* Footer Navigation Actions */}
        <div className="mt-8 pt-5 border-t border-[#1F2A22]/10 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FAF8EF] hover:bg-[#EFEBD8] text-[#1A241D] font-bold text-xs sm:text-sm transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>ホームへ戻る</span>
          </button>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate('privacy')}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-[#FAF8EF] border border-[#195E2F]/25 text-[#195E2F] font-bold text-xs sm:text-sm transition-colors cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>プライバシーポリシーを見る</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#195E2F] hover:bg-[#144B25] text-white font-bold text-xs sm:text-sm transition-colors cursor-pointer"
            >
              <Mail className="w-4 h-4" />
              <span>お問い合わせ窓口へ</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
