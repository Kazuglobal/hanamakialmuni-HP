import React, { useState } from 'react';
import { ArrowLeft, Check, Copy, FileText, Mail, ShieldCheck } from 'lucide-react';
import { PageId } from '../types';

interface PrivacyPolicyPageProps {
  onNavigate: (page: PageId) => void;
  onNotify: (msg: string) => void;
}

export function PrivacyPolicyPage({ onNavigate, onNotify }: PrivacyPolicyPageProps) {
  const [copied, setCopied] = useState(false);

  const canonicalUrl =
    typeof window !== 'undefined' ? `${window.location.origin}/privacy` : '/privacy';

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(canonicalUrl);
      setCopied(true);
      onNotify('プライバシーポリシーのURLをコピーしました');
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
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>個人情報保護方針</span>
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
          プライバシーポリシー
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-[#4C584F] leading-relaxed">
          岩手県立花巻農業高等学校同窓会（以下「本会」といいます。）は、本会が運営する公式WEBサイトおよび公式LINEアカウント（以下総称して「本サービス」といいます。）における会員および利用者の皆さまの個人情報の取扱いについて、以下のとおりプライバシーポリシーを定め、適切な保護と管理に努めます。
        </p>
        <p className="mt-2 text-[11px] sm:text-xs text-[#667368] tabular-nums">
          制定日：2026年6月1日 ／ 最終改定日：2026年10月1日
        </p>

        {/* Main Sections */}
        <div className="mt-6 space-y-6 text-[13px] sm:text-[14.5px] leading-[1.85] text-[#28332B]">
          <section className="space-y-2">
            <h2 className="font-display font-extrabold text-[15.5px] sm:text-[17px] text-[#195E2F] border-b border-[#195E2F]/15 pb-1.5">
              第1条（運営主体）
            </h2>
            <p>
              本サービスは、岩手県立花巻農業高等学校同窓会事務局（〒025-0004 岩手県花巻市葛1-68 花農資料館・黎明館内）が運営・管理いたします。
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-extrabold text-[15.5px] sm:text-[17px] text-[#195E2F] border-b border-[#195E2F]/15 pb-1.5">
              第2条（取得する情報および利用目的）
            </h2>
            <p>
              本会は、お問い合わせ・住所変更届・会報誌送付設定・行事参加予約・母校応援基金のご寄付等に際し、利用者ご本人の入力または届出により、氏名、卒業年度・学科、住所、電話番号、メールアドレス等の情報を取得することがあります。取得した情報は、以下の目的に限定して利用いたします。
            </p>
            <ul className="list-disc pl-5 space-y-1 text-[#354238]">
              <li>定時総会、支部総会、同期会および各種交流行事のご案内・出欠管理のため</li>
              <li>同窓会報「黎明」の発送またはデジタル配信案内のため</li>
              <li>母校支援・応援基金のご寄付受付、受領確認および活動報告のため</li>
              <li>お問い合わせ、各種届出、お仕事マルシェ掲載・相談等への対応のため</li>
              <li>本サービスの利便性向上および不正利用防止のため</li>
            </ul>
          </section>

          <section className="space-y-2 rounded-2xl bg-[#E3F3E8]/55 border border-[#195E2F]/18 p-4 sm:p-5">
            <h2 className="font-display font-extrabold text-[15.5px] sm:text-[17px] text-[#195E2F]">
              第3条（LINE公式アカウントにおける取扱い）
            </h2>
            <p>
              本会が運営するLINE公式アカウントにおいては、以下の運用方針を採用しております。
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-[#1F3526]">
              <li>
                <strong>配信タグの活用：</strong>
                ご希望の受信カテゴリ（総会・行事・会報誌・マルシェ・母校応援・エリア支部等）のタグ選択情報を用い、必要な情報をお届けするためのセグメント配信・自動応答に利用します。
              </li>
              <li>
                <strong>配信停止・解除について：</strong>
                LINEアプリ上のブロック操作またはタグ設定の変更により、いつでも自由に配信の停止・変更を行うことができます。
              </li>
              <li>
                <strong>プラットフォーム提供元の規約：</strong>
                LINEアプリ上での通信および識別子等の技術情報の取扱いには、LINEヤフー株式会社の定めるプライバシーポリシーが適用されます。
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-extrabold text-[15.5px] sm:text-[17px] text-[#195E2F] border-b border-[#195E2F]/15 pb-1.5">
              第4条（個人情報の第三者提供および業務委託）
            </h2>
            <p>
              本会は、法令に基づく場合、人の生命・身体または財産の保護のために必要がある場合、またはご本人の事前の同意がある場合を除き、個人情報を第三者へ提供いたしません。なお、会報誌の印刷・発送、WEBサイト・配信ツールの保守運用等にあたり業務を外部に委託する場合は、適切な管理・監督を行います。
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-extrabold text-[15.5px] sm:text-[17px] text-[#195E2F] border-b border-[#195E2F]/15 pb-1.5">
              第5条（安全管理措置およびブラウザ保存データ）
            </h2>
            <p>
              本会は、お預かりした情報の漏えい、滅失またはき損を防止するため、適切なアクセス制御および情報管理体制を整備します。また、公式WEBサイトでは、イベント予約状況やご希望の配信タグ選択状態等を端末内に保持するためブラウザのローカルストレージ機能を使用することがありますが、これによって個人を特定する情報を外部へ自動送信することはありません。
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-extrabold text-[15.5px] sm:text-[17px] text-[#195E2F] border-b border-[#195E2F]/15 pb-1.5">
              第6条（開示・訂正・利用停止等のご請求）
            </h2>
            <p>
              ご本人から個人情報の開示、訂正、追加、削除または利用停止のお申し出があった場合は、ご本人確認のうえ、法令に従い速やかに対応いたします。
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display font-extrabold text-[15.5px] sm:text-[17px] text-[#195E2F] border-b border-[#195E2F]/15 pb-1.5">
              第7条（プライバシーポリシーの変更）
            </h2>
            <p>
              本会は、法令の改正や運用内容の変更に応じて、本プライバシーポリシーの内容を適宜見直し、改定することがあります。改定後の内容は、本ページに掲載した時点から効力を生じるものとします。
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
              onClick={() => onNavigate('terms')}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-[#FAF8EF] border border-[#195E2F]/25 text-[#195E2F] font-bold text-xs sm:text-sm transition-colors cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              <span>利用規約を見る</span>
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
