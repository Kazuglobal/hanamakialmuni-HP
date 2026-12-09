export type PageId =
  | 'home'
  | 'u30'
  | 'stories'
  | 'card'
  | 'about'
  | 'support'
  | 'marche'
  | 'contact';

export interface MemberProfile {
  name: string;
  romaji: string;
  gradYear: string;
  generation: string;
  department: string;
  memberNo: string;
  points: number;
  eventsAttended: number;
  rank: string;
  city: string;
  occupation: string;
  newsletterEnabled: boolean;
}

export interface SupportProject {
  id: string;
  badge: string;
  badgeColor: string;
  title: string;
  image?: string;
  targetAmount: number;
  currentAmount: number;
  summary: string;
  ctaLabel: string;
  isOutlineCta?: boolean;
}

export interface CheerMessage {
  id: string;
  author: string;
  gradYear: string;
  message: string;
  date: string;
}

export interface EventBooking {
  eventId: string;
  bookingCode: string;
  guests: number;
  note: string;
  bookedAt: string;
}

export interface ModalState {
  type:
    | null
    | 'line'
    | 'news'
    | 'event'
    | 'circle'
    | 'story'
    | 'storySubmit'
    | 'qr'
    | 'profileEdit'
    | 'perks'
    | 'newsletter'
    | 'cheers'
    | 'notifications'
    | 'settings'
    | 'chairman'
    | 'history'
    | 'document'
    | 'donate'
    | 'shop'
    | 'job'
    | 'privacy'
    | 'terms';
  payload?: Record<string, unknown>;
}
