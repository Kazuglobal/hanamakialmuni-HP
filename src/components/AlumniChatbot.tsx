import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  MessageCircle,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import { PageId } from '../types';
import {
  HananouFlowerLogo,
  SparkleIcon,
  SproutDoodle,
} from './BotanicalIcons';

interface AlumniChatbotProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  suggestedPage?: PageId;
  isError?: boolean;
}

const PAGE_LABELS: Record<PageId, string> = {
  home: 'ホームを開く',
  events: '総会・行事＆交流ひろばを見る',
  stories: '卒業生インタビューを読む',
  about: '同窓会・総会資料を見る',
  support: '母校支援・応援基金へ',
  marche: 'お仕事マルシェ・求人を見る',
  contact: 'お問い合わせ・手続きへ',
  privacy: 'プライバシーポリシーを見る',
  terms: '利用規約を見る',
};

const QUICK_PROMPTS = [
  '2026年度総会の日程は？',
  '行事・同期会の参加方法',
  '協賛店の優待特典を教えて',
  '住所変更・会報誌設定',
];

const INITIAL_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'model',
  text: 'こんにちは！花農同窓会コンシェルジュです。\n総会・交流行事・同期会告知・協賛店の優待特典・母校応援基金・住所変更など、気になることを何でもお尋ねください。',
};

export function AlumniChatbot({ currentPage, onNavigate }: AlumniChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      const timer = window.setTimeout(() => inputRef.current?.focus(), 180);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen, messages, isLoading]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const sendMessage = async (rawText: string) => {
    const text = rawText.trim();
    if (!text || isLoading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setIsLoading(true);

    try {
      const apiMessages = nextHistory
        .filter((m) => m.id !== 'welcome' && !m.isError)
        .map((m) => ({ role: m.role, text: m.text }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: apiMessages,
          currentPage,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        reply?: string;
        suggestedPage?: string;
        error?: string;
      };

      if (!res.ok || !data.reply) {
        throw new Error(
          data.error || '回答を取得できませんでした。時間をおいて再度お試しください。'
        );
      }

      const validPage =
        data.suggestedPage && data.suggestedPage in PAGE_LABELS
          ? (data.suggestedPage as PageId)
          : undefined;

      setMessages((prev) => [
        ...prev,
        {
          id: `m-${Date.now()}`,
          role: 'model',
          text: data.reply!,
          suggestedPage: validPage && validPage !== currentPage ? validPage : undefined,
        },
      ]);
    } catch (err: unknown) {
      const errMsg =
        err instanceof Error
          ? err.message
          : '通信エラーが発生しました。時間をおいて再度お試しください。';
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: 'model',
          text: errMsg,
          isError: true,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleReset = () => {
    setMessages([INITIAL_MESSAGE]);
    setInput('');
  };

  return (
    <>
      {/* Floating Botanical Chatbot Launcher */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="花農同窓会チャットボットを開く"
          className="fixed bottom-4 right-3.5 sm:bottom-6 sm:right-6 z-40 group flex items-center gap-2 pl-2.5 pr-4 py-2 rounded-full bg-[#195E2F] hover:bg-[#144B25] active:scale-[0.97] text-white shadow-lg shadow-[#195E2F]/30 border-2 border-[#E3F3E8] transition-all cursor-pointer"
        >
          <span className="relative flex items-center justify-center w-8 h-8 rounded-full bg-[#F8F6E9] shrink-0">
            <HananouFlowerLogo className="w-6 h-6" />
            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#FF6E41] ring-2 ring-[#195E2F]" />
          </span>
          <span className="flex flex-col items-start leading-tight">
            <span className="font-display font-black text-[12px] sm:text-[13px] tracking-tight whitespace-nowrap jp-palt">
              同窓会チャット
            </span>
            <span className="text-[9.5px] font-bold text-[#CBEAD3] whitespace-nowrap jp-palt">
              質問・案内はこちら
            </span>
          </span>
          <MessageCircle className="w-4 h-4 text-[#8FE07A] shrink-0 transition-transform group-hover:scale-110" />
        </button>
      )}

      {/* Chat Modal / Panel */}
      {isOpen && (
        <div
          className="fixed inset-0 sm:inset-auto sm:bottom-6 sm:right-6 z-50 flex items-end sm:items-stretch justify-center sm:justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="花農同窓会 公式案内チャット"
        >
          {/* Mobile Backdrop */}
          <div
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-[#141F17]/40 backdrop-blur-[2px] sm:hidden"
            aria-hidden="true"
          />

          {/* Main Botanical Chat Card */}
          <div className="relative z-10 w-full sm:w-[392px] h-[84vh] max-h-[640px] sm:h-[580px] mx-2 mb-2 sm:m-0 rounded-[26px] bg-[#F8F6E9] border border-[#195E2F]/15 shadow-2xl shadow-[#141F17]/25 flex flex-col overflow-hidden">
            {/* Forest Green Botanical Header */}
            <div className="relative bg-[#195E2F] text-white px-4 pt-3.5 pb-4 shrink-0 overflow-hidden">
              {/* Soft decorative leaves/circles */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-6 -top-6 w-24 h-24 rounded-full bg-[#51A126]/35"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-14 -bottom-8 w-20 h-20 rounded-full bg-[#F7C74B]/20"
              />

              <div className="relative z-10 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-[#F8F6E9] flex items-center justify-center shrink-0 shadow-xs ring-2 ring-[#8CE07A]/50">
                    <HananouFlowerLogo className="w-7 h-7" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <h2 className="font-display font-black text-[15px] tracking-tight text-white truncate">
                        花農コンシェルジュ
                      </h2>
                      <SparkleIcon className="w-3.5 h-3.5 shrink-0" />
                    </div>
                    <p className="text-[10.5px] font-bold text-[#CBEAD3] truncate jp-palt">
                      花農同窓会 公式案内チャット
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={handleReset}
                    title="会話をリセット"
                    aria-label="会話をリセット"
                    className="w-8 h-8 rounded-xl flex items-center justify-center text-white/85 hover:text-white hover:bg-white/15 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label="チャットを閉じる"
                    className="w-8 h-8 rounded-xl flex items-center justify-center text-white/90 hover:text-white hover:bg-white/15 transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Scrollable Message Stream */}
            <div className="flex-1 overflow-y-auto px-3.5 py-4 space-y-3.5">
              {messages.map((msg) => {
                const isUser = msg.role === 'user';
                return (
                  <div
                    key={msg.id}
                    className={`flex items-end gap-2 ${isUser ? 'justify-end' : 'justify-start'}`}
                  >
                    {!isUser && (
                      <div className="w-7 h-7 rounded-full bg-white border border-[#195E2F]/15 flex items-center justify-center shrink-0 shadow-2xs mb-0.5">
                        <SproutDoodle className="w-4 h-4" />
                      </div>
                    )}

                    <div
                      className={`max-w-[82%] space-y-2 ${
                        isUser ? 'items-end flex flex-col' : 'items-start flex flex-col'
                      }`}
                    >
                      <div
                        className={`rounded-2xl px-3.5 py-2.5 text-[12.5px] sm:text-[13px] leading-[1.65] whitespace-pre-wrap jp-palt ${
                          isUser
                            ? 'bg-[#195E2F] text-white rounded-br-md font-medium shadow-xs'
                            : msg.isError
                              ? 'bg-[#FCEAE6] border border-[#E85B3C]/25 text-[#9F2E1A] rounded-bl-md font-medium'
                              : 'bg-white border border-[#195E2F]/12 text-[#1A241D] rounded-bl-md shadow-2xs font-medium'
                        }`}
                      >
                        {msg.text}
                      </div>

                      {msg.suggestedPage && (
                        <button
                          type="button"
                          onClick={() => {
                            onNavigate(msg.suggestedPage!);
                            setIsOpen(false);
                          }}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#E3F3E8] hover:bg-[#D2EBD9] border border-[#195E2F]/20 text-[#195E2F] font-extrabold text-[11.5px] transition-colors cursor-pointer shadow-2xs"
                        >
                          <span>{PAGE_LABELS[msg.suggestedPage]}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}

              {isLoading && (
                <div className="flex items-end gap-2 justify-start">
                  <div className="w-7 h-7 rounded-full bg-white border border-[#195E2F]/15 flex items-center justify-center shrink-0 shadow-2xs">
                    <SproutDoodle className="w-4 h-4" />
                  </div>
                  <div className="rounded-2xl rounded-bl-md bg-white border border-[#195E2F]/12 px-4 py-3 shadow-2xs flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#51A126] animate-bounce [animation-delay:0ms]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#51A126] animate-bounce [animation-delay:150ms]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#51A126] animate-bounce [animation-delay:300ms]" />
                  </div>
                </div>
              )}

              {/* Quick Starter Prompts (shown when conversation is fresh) */}
              {messages.length <= 1 && !isLoading && (
                <div className="pt-1 space-y-2">
                  <div className="text-[10.5px] font-bold text-[#5C6A5F] pl-1">
                    よくあるご質問
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {QUICK_PROMPTS.map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => sendMessage(q)}
                        className="px-3 py-1.5 rounded-full bg-[#F8EFD2] hover:bg-[#F1E2B4] border border-[#E2CF98] text-[#1A241D] font-bold text-[11.5px] transition-colors cursor-pointer jp-palt"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div ref={scrollEndRef} />
            </div>

            {/* Bottom Input Composer */}
            <form
              onSubmit={handleSubmit}
              className="p-3 bg-white border-t border-[#195E2F]/10 shrink-0"
            >
              <div className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="総会・イベント・手続きなどを質問..."
                  disabled={isLoading}
                  maxLength={500}
                  className="flex-1 min-w-0 px-3.5 py-2.5 rounded-full bg-[#F8F6E9] border border-[#195E2F]/18 text-[13px] text-[#141F17] placeholder:text-[#78867B] focus:outline-none focus:border-[#195E2F] focus:ring-2 focus:ring-[#51A126]/20 disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  aria-label="送信する"
                  className="w-10 h-10 rounded-full bg-[#FF6E41] hover:bg-[#EA592C] disabled:bg-[#D5D9D2] active:scale-95 text-white flex items-center justify-center shrink-0 shadow-xs transition-all cursor-pointer disabled:cursor-not-allowed"
                >
                  <Send className="w-4 h-4 -ml-0.5" />
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
