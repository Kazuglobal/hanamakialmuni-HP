import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react';
import { LineIcon } from './BotanicalIcons';

const LINE_PREFS_STORAGE_KEY = 'hananou_line_prefs_v1';

const TOPIC_TAGS = [
  { id: 'general', label: '総会・全体お知らせ', desc: '定時総会・重要なご連絡' },
  { id: 'newsletter', label: '会報誌「黎明」公開', desc: 'デジタル版発行の通知' },
  { id: 'events', label: '行事・同期会・交流会', desc: '収穫祭BBQ・見学会・同期会等' },
  { id: 'marche', label: 'お仕事マルシェ・求人', desc: '同窓生ショップ・相談' },
  { id: 'support', label: '母校応援・部活動速報', desc: '全国大会・実習レポート' },
];

const AREA_TAGS = [
  '花巻エリア',
  '盛岡エリア',
  '仙台・東北',
  '東京・関東',
  '関西・その他',
];

interface SavedLinePrefs {
  linked: boolean;
  topicTags: string[];
  areaTags: string[];
}

function loadLinePrefs(): SavedLinePrefs {
  try {
    const raw = localStorage.getItem(LINE_PREFS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<SavedLinePrefs>;
      return {
        linked: Boolean(parsed.linked),
        topicTags:
          Array.isArray(parsed.topicTags) && parsed.topicTags.length > 0
            ? parsed.topicTags
            : ['general', 'newsletter'],
        areaTags: Array.isArray(parsed.areaTags) ? parsed.areaTags : [],
      };
    }
  } catch {
    // Ignore storage read errors
  }
  return {
    linked: false,
    topicTags: ['general', 'newsletter'],
    areaTags: [],
  };
}

interface LineConnectModalContentProps {
  onNotify: (msg: string) => void;
}

export function LineConnectModalContent({ onNotify }: LineConnectModalContentProps) {
  const [prefs, setPrefs] = useState<SavedLinePrefs>(() => loadLinePrefs());
  const [serverLineUrl, setServerLineUrl] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(LINE_PREFS_STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore storage write errors
    }
  }, [prefs]);

  useEffect(() => {
    let active = true;
    fetch('/api/line/config')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { addFriendUrl?: string | null } | null) => {
        if (!active || !data?.addFriendUrl) return;
        if (/^https:\/\/(line\.me|lin\.ee)\//i.test(data.addFriendUrl)) {
          setServerLineUrl(data.addFriendUrl);
        }
      })
      .catch(() => {
        // Ignore config fetch error gracefully
      });
    return () => {
      active = false;
    };
  }, []);

  const rawEnvUrl = (import.meta.env.VITE_LINE_ADD_FRIEND_URL as string | undefined)?.trim();
  const envLineUrl =
    rawEnvUrl && /^https:\/\/(line\.me|lin\.ee)\//i.test(rawEnvUrl) ? rawEnvUrl : null;
  const validExternalLineUrl = serverLineUrl || envLineUrl;

  const toggleTopicTag = (id: string) => {
    setPrefs((prev) => {
      const exists = prev.topicTags.includes(id);
      if (exists && prev.topicTags.length === 1) return prev;
      return {
        ...prev,
        topicTags: exists
          ? prev.topicTags.filter((t) => t !== id)
          : [...prev.topicTags, id],
      };
    });
  };

  const toggleAreaTag = (area: string) => {
    setPrefs((prev) => ({
      ...prev,
      areaTags: prev.areaTags.includes(area)
        ? prev.areaTags.filter((a) => a !== area)
        : [...prev.areaTags, area],
    }));
  };

  const selectedTopicLabels = TOPIC_TAGS.filter((t) => prefs.topicTags.includes(t.id)).map(
    (t) => t.label
  );

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-2xl bg-[#06C755] flex items-center justify-center shadow-sm shrink-0">
          <LineIcon className="w-8 h-8" />
        </div>
        <div className="min-w-0">
          <h3 className="font-display font-extrabold text-[17px] sm:text-xl text-[#1A241D] leading-snug">
            花農同窓会 LINE公式アカウント
          </h3>
          <p className="text-[11px] font-bold text-[#195E2F] mt-0.5">
            岩手県立花巻農業高等学校 同窓会公式
          </p>
        </div>
      </div>

      {/* Tag Delivery Notice */}
      <div className="rounded-xl bg-[#E3F3E8]/70 border border-[#195E2F]/18 p-3.5 text-xs text-[#1D3525] leading-relaxed flex items-start gap-2.5">
        <ShieldCheck className="w-4 h-4 text-[#195E2F] shrink-0 mt-0.5" />
        <div>
          <span className="font-extrabold text-[#195E2F]">欲しいお知らせだけを受け取れます。</span>
          配信タグ機能を活用し、総会・行事・会報誌・エリア支部などご希望の配信内容をお届けします（月1〜4回程度）。
        </div>
      </div>

      {/* Topic Tag Selector */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-extrabold text-[#1A241D]">
            1. 受け取りたい配信タグを選択（複数可）
          </span>
          <span className="text-[11px] font-bold text-[#195E2F] tabular-nums">
            {prefs.topicTags.length}件選択中
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {TOPIC_TAGS.map((tag) => {
            const selected = prefs.topicTags.includes(tag.id);
            return (
              <button
                key={tag.id}
                type="button"
                onClick={() => toggleTopicTag(tag.id)}
                className={`rounded-xl px-3 py-2.5 text-left border transition-colors cursor-pointer flex items-start gap-2 ${
                  selected
                    ? 'bg-[#EBF7EE] border-[#3BA81E] text-[#143D21]'
                    : 'bg-white border-[#1F2A22]/12 text-[#354238] hover:bg-[#FAF8EF]'
                }`}
              >
                <span
                  className={`mt-0.5 w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                    selected
                      ? 'bg-[#06C755] border-[#06C755] text-white'
                      : 'border-[#96A399] bg-white'
                  }`}
                >
                  {selected && <CheckCircle2 className="w-3 h-3" />}
                </span>
                <span className="min-w-0">
                  <span className="block font-bold text-xs leading-snug">{tag.label}</span>
                  <span className="block text-[10.5px] text-[#5C6A5F] mt-0.5">{tag.desc}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Optional Area Segment Tag */}
      <div className="space-y-2">
        <div className="text-xs font-extrabold text-[#1A241D]">
          2. お住まいのエリアタグ（任意・支部案内用）
        </div>
        <div className="flex flex-wrap gap-1.5">
          {AREA_TAGS.map((area) => {
            const selected = prefs.areaTags.includes(area);
            return (
              <button
                key={area}
                type="button"
                onClick={() => toggleAreaTag(area)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                  selected
                    ? 'bg-[#195E2F] border-[#195E2F] text-white'
                    : 'bg-[#FAF8EF] border-[#1F2A22]/15 text-[#354238] hover:border-[#195E2F]/40'
                }`}
              >
                #{area}
              </button>
            );
          })}
        </div>
      </div>

      {/* Action Area */}
      {prefs.linked ? (
        <div className="space-y-2.5">
          <div className="rounded-xl bg-[#E3F3E8] border border-[#195E2F]/20 p-3.5 text-left space-y-1.5">
            <div className="flex items-center gap-2 text-[#195E2F] font-extrabold text-sm">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <span>配信タグ設定を保存し、LINE連携準備が完了しました</span>
            </div>
            <p className="text-xs text-[#2E4835] leading-relaxed">
              設定タグ：{selectedTopicLabels.join(' / ')}
              {prefs.areaTags.length > 0 ? `（エリア：${prefs.areaTags.join('・')}）` : ''}
            </p>
            <p className="text-[11px] text-[#4C6253]">
              ※ タグを変更すると次回配信から反映されます。
            </p>
          </div>
          {validExternalLineUrl && (
            <a
              href={validExternalLineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 rounded-full bg-[#06C755] hover:bg-[#05B34C] text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-sm"
            >
              <span>LINEアプリで公式アカウントを開く</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
      ) : validExternalLineUrl ? (
        <a
          href={validExternalLineUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => {
            setPrefs((prev) => ({ ...prev, linked: true }));
            onNotify('配信タグを保存しました。LINE公式アカウントを開きます');
          }}
          className="w-full py-3.5 rounded-full bg-[#06C755] hover:bg-[#05B34C] text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-sm"
        >
          <span>選択したタグでLINE友だち追加する</span>
          <ExternalLink className="w-4 h-4" />
        </a>
      ) : (
        <button
          type="button"
          onClick={() => {
            setPrefs((prev) => ({ ...prev, linked: true }));
            onNotify('配信タグを設定し、LINE公式アカウント連携を完了しました');
          }}
          className="w-full py-3.5 rounded-full bg-[#06C755] hover:bg-[#05B34C] text-white font-extrabold text-sm cursor-pointer shadow-sm"
        >
          このタグ設定でLINE友だち追加・連携する
        </button>
      )}
    </div>
  );
}
