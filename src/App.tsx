import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import {
  CheerMessage,
  EventBooking,
  MemberProfile,
  ModalState,
  PageId,
  SupportProject,
} from './types';
import {
  DEFAULT_MEMBER,
  INITIAL_CHEERS,
  INITIAL_SUPPORT_PROJECTS,
} from './data/siteData';
import { Layout } from './components/Layout';
import { Modals } from './components/Modals';
import { AlumniChatbot } from './components/AlumniChatbot';
import { HomePage } from './pages/HomePage';
import { U30Page } from './pages/U30Page';
import { StoriesPage } from './pages/StoriesPage';
import { MemberCardPage } from './pages/MemberCardPage';
import { AboutPage } from './pages/AboutPage';
import { SupportFundPage } from './pages/SupportFundPage';
import { MarchePage } from './pages/MarchePage';
import { ContactPage } from './pages/ContactPage';

const STORAGE_KEY = 'hananou_alumni_state_v2';

const VALID_PAGES: PageId[] = [
  'home',
  'u30',
  'stories',
  'card',
  'about',
  'support',
  'marche',
  'contact',
];

const PAGE_DOC_TITLES: Record<PageId, string> = {
  home: '花農同窓会｜岩手県立花巻農業高等学校 同窓会公式WEB',
  u30: 'U-30コミュニティ＆イベント｜花農同窓会',
  stories: '卒業生インタビュー・花農の『今』｜花農同窓会',
  card: 'デジタル会員証・マイページ｜花農同窓会',
  about: '同窓会について｜花農同窓会',
  support: '母校支援・応援基金｜花農同窓会',
  marche: '同窓生お仕事マルシェ｜花農同窓会',
  contact: 'お問い合わせ・各種手続き｜花農同窓会',
};

function getPageFromHash(): PageId {
  const raw = window.location.hash.replace(/^#\/?/, '').trim() as PageId;
  return VALID_PAGES.includes(raw) ? raw : 'home';
}

interface SavedState {
  member: MemberProfile;
  eventBookings: Record<string, EventBooking>;
  joinedCircleIds: string[];
  projects: SupportProject[];
  totalRaisedBonus: number;
  cheers: CheerMessage[];
}

function loadSavedState(): SavedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<SavedState>;
      return {
        member: { ...DEFAULT_MEMBER, ...(parsed.member || {}) },
        eventBookings: parsed.eventBookings || {},
        joinedCircleIds: parsed.joinedCircleIds || [],
        projects: parsed.projects || INITIAL_SUPPORT_PROJECTS,
        totalRaisedBonus: parsed.totalRaisedBonus || 0,
        cheers: parsed.cheers || INITIAL_CHEERS,
      };
    }
  } catch {
    // Ignore storage read errors
  }
  return {
    member: DEFAULT_MEMBER,
    eventBookings: {},
    joinedCircleIds: [],
    projects: INITIAL_SUPPORT_PROJECTS,
    totalRaisedBonus: 0,
    cheers: INITIAL_CHEERS,
  };
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(() => getPageFromHash());
  const [history, setHistory] = useState<PageId[]>(() => [getPageFromHash()]);
  const [modal, setModal] = useState<ModalState>({ type: null });
  const [unreadNotifications, setUnreadNotifications] = useState(2);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const initial = useRef<SavedState | null>(null);
  if (!initial.current) {
    initial.current = loadSavedState();
  }

  const [member, setMember] = useState<MemberProfile>(initial.current.member);
  const [eventBookings, setEventBookings] = useState<Record<string, EventBooking>>(
    initial.current.eventBookings
  );
  const [joinedCircleIds, setJoinedCircleIds] = useState<string[]>(initial.current.joinedCircleIds);
  const [projects, setProjects] = useState<SupportProject[]>(initial.current.projects);
  const [totalRaisedBonus, setTotalRaisedBonus] = useState<number>(initial.current.totalRaisedBonus);
  const [cheers, setCheers] = useState<CheerMessage[]>(initial.current.cheers);

  const marcheSearchRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    document.title = PAGE_DOC_TITLES[currentPage];
  }, [currentPage]);

  useEffect(() => {
    const onHashChange = () => {
      const page = getPageFromHash();
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    try {
      const payload: SavedState = {
        member,
        eventBookings,
        joinedCircleIds,
        projects,
        totalRaisedBonus,
        cheers,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage write errors
    }
  }, [member, eventBookings, joinedCircleIds, projects, totalRaisedBonus, cheers]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMessage(null), 3200);
  };

  const navigate = (page: PageId) => {
    const targetHash = page === 'home' ? '#/' : `#/${page}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    setCurrentPage(page);
    setHistory((prev) => (prev[prev.length - 1] === page ? prev : [...prev, page]));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    if (history.length > 1) {
      const nextHistory = history.slice(0, -1);
      const prevPage = nextHistory[nextHistory.length - 1];
      setHistory(nextHistory);
      const targetHash = prevPage === 'home' ? '#/' : `#/${prevPage}`;
      if (window.location.hash !== targetHash) {
        window.location.hash = targetHash;
      }
      setCurrentPage(prevPage);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('home');
    }
  };

  const handleBookEvent = (eventId: string, guests: number, note: string) => {
    const code = `HN-2026-${String(Math.floor(1000 + Math.random() * 9000))}`;
    const today = new Date().toISOString().slice(0, 10);
    setEventBookings((prev) => ({
      ...prev,
      [eventId]: { eventId, bookingCode: code, guests, note, bookedAt: today },
    }));
    setMember((m) => ({
      ...m,
      eventsAttended: m.eventsAttended + 1,
      points: m.points + 100,
    }));
  };

  const handleCancelEvent = (eventId: string) => {
    setEventBookings((prev) => {
      const next = { ...prev };
      delete next[eventId];
      return next;
    });
    setMember((m) => ({
      ...m,
      eventsAttended: Math.max(5, m.eventsAttended - 1),
      points: Math.max(0, m.points - 100),
    }));
  };

  const handleToggleJoinCircle = (circleId: string) => {
    setJoinedCircleIds((prev) =>
      prev.includes(circleId) ? prev.filter((id) => id !== circleId) : [...prev, circleId]
    );
  };

  const handleDonate = (projectId: string, amount: number) => {
    setProjects((prev) =>
      prev.map((p) =>
        p.id === projectId ? { ...p, currentAmount: p.currentAmount + amount } : p
      )
    );
    setTotalRaisedBonus((prev) => prev + amount);
    setMember((m) => ({ ...m, points: m.points + Math.round(amount / 100) }));
  };

  const handleAddCheer = (author: string, gradYear: string, message: string) => {
    const now = new Date();
    const dateStr = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, '0')}.${String(
      now.getDate()
    ).padStart(2, '0')}`;
    setCheers((prev) => [
      { id: `c-${Date.now()}`, author, gradYear, message, date: dateStr },
      ...prev,
    ]);
  };

  const focusMarcheSearch = () => {
    marcheSearchRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => marcheSearchRef.current?.focus(), 250);
  };

  return (
    <>
      <Layout
        currentPage={currentPage}
        onNavigate={navigate}
        onBack={handleBack}
        onOpenLineModal={() => setModal({ type: 'line' })}
        onOpenNotifications={() => {
          setUnreadNotifications(0);
          setModal({ type: 'notifications' });
        }}
        onOpenSettings={() => setModal({ type: 'settings' })}
        onOpenPrivacy={() => setModal({ type: 'privacy' })}
        onOpenTerms={() => setModal({ type: 'terms' })}
        onFocusMarcheSearch={focusMarcheSearch}
        unreadNotifications={unreadNotifications}
      >
        {currentPage === 'home' && (
          <HomePage
            onNavigate={navigate}
            onOpenLineModal={() => setModal({ type: 'line' })}
            onOpenNews={(item) => setModal({ type: 'news', payload: { item } })}
            onOpenStory={(story) => setModal({ type: 'story', payload: { story } })}
            onOpenEvent={(event) => setModal({ type: 'event', payload: { event } })}
          />
        )}

        {currentPage === 'u30' && (
          <U30Page
            bookedEventIds={Object.keys(eventBookings)}
            joinedCircleIds={joinedCircleIds}
            onOpenEvent={(event) => setModal({ type: 'event', payload: { event } })}
            onOpenCircle={(circle) => setModal({ type: 'circle', payload: { circle } })}
            onOpenLineModal={() => setModal({ type: 'line' })}
          />
        )}

        {currentPage === 'stories' && (
          <StoriesPage
            onOpenStory={(story) => setModal({ type: 'story', payload: { story } })}
            onOpenSubmitStory={() => setModal({ type: 'storySubmit' })}
          />
        )}

        {currentPage === 'card' && (
          <MemberCardPage
            member={member}
            onNavigate={navigate}
            onOpenQr={() => setModal({ type: 'qr' })}
            onOpenProfileEdit={() => setModal({ type: 'profileEdit' })}
            onOpenPerks={() => setModal({ type: 'perks' })}
            onOpenNewsletter={() => setModal({ type: 'newsletter' })}
            onOpenCheers={() => setModal({ type: 'cheers' })}
          />
        )}

        {currentPage === 'about' && (
          <AboutPage
            onNavigate={navigate}
            onOpenChairmanModal={() => setModal({ type: 'chairman' })}
            onOpenHistoryModal={() => setModal({ type: 'history' })}
            onOpenDocumentModal={(docType) => setModal({ type: 'document', payload: { docType } })}
          />
        )}

        {currentPage === 'support' && (
          <SupportFundPage
            projects={projects}
            totalRaisedBonus={totalRaisedBonus}
            onOpenDonate={(project, method) =>
              setModal({ type: 'donate', payload: { project, method } })
            }
          />
        )}

        {currentPage === 'marche' && (
          <MarchePage
            searchInputRef={marcheSearchRef}
            onOpenShop={(shop) => setModal({ type: 'shop', payload: { shop } })}
            onOpenJob={(job) => setModal({ type: 'job', payload: { job } })}
            onNavigate={navigate}
          />
        )}

        {currentPage === 'contact' && <ContactPage />}
      </Layout>

      <Modals
        key={`${modal.type || 'closed'}-${JSON.stringify(modal.payload?.docType || '')}`}
        modal={modal}
        onClose={() => setModal({ type: null })}
        member={member}
        onUpdateMember={setMember}
        eventBookings={eventBookings}
        onBookEvent={handleBookEvent}
        onCancelEvent={handleCancelEvent}
        joinedCircleIds={joinedCircleIds}
        onToggleJoinCircle={handleToggleJoinCircle}
        onDonate={handleDonate}
        cheers={cheers}
        onAddCheer={handleAddCheer}
        onNotify={showToast}
      />

      {/* Botanical Alumni AI Concierge Chatbot */}
      <AlumniChatbot currentPage={currentPage} onNavigate={navigate} />

      {/* Refined Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 max-w-[92vw] px-4 py-2.5 rounded-full bg-[#195E2F] text-white text-xs sm:text-sm font-bold shadow-lg flex items-center gap-2"
        >
          <CheckCircle2 className="w-4 h-4 text-[#8CE07A] shrink-0" />
          <span className="truncate">{toastMessage}</span>
        </div>
      )}
    </>
  );
}
