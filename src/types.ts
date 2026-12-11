export type PageId =
  | 'home'
  | 'events'
  | 'stories'
  | 'about'
  | 'support'
  | 'marche'
  | 'contact'
  | 'privacy'
  | 'terms';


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
