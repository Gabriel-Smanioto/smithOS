
export interface HandCursor {
  x: number;
  y: number;
  isPinching: boolean;
  active: boolean;
}

export interface TopicCard {
  id: string;
  title: string;
  description: string;
  imagePrompt: string;
  color: string;
}

export enum LoadingState {
  IDLE = 'IDLE',
  INITIALIZING = 'INITIALIZING',
  READY = 'READY',
  ERROR = 'ERROR',
}

export interface User {
  id: number;
  name: string;
  nickname: string;
  registrationNumber: string;
  profileImageUrl: string;
  status: string;
  mission: string;
  academic: string[];
  password?: string;
  role: string;
  permissions?: string[];
  dateOfBirth?: string;
  managedEnvironments?: string[];
}

export interface Shortcut {
  name: string;
  url: string;
  domain: string;
}

export interface CalendarEvent {
  date: string;
  title: string;
  type: 'holiday' | 'task' | 'event' | 'birthday';
  time?: string;
}

export interface PotentialUser {
  id: number;
  registrationNumber: string;
  name: string;
  nickname: string;
  role: string;
  defaultProfilePictureUrl: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  publisher?: string;
  genre: string;
  synopsis?: string;
  keywords?: string[];
  coverUrl?: string; // Optional cover
  status?: 'available' | 'loaned';
  rating?: number; // 1-5 for ranking
  loanCount?: number; // for "Top Books"
}

export interface LibraryLoan {
  loanId: string;
  bookId: string;
  userId: number;
  loanDate: string;
  dueDate: string;
}

export interface LibraryReservation {
  reservationId: string;
  resource: string;
  userId: number;
  date: string;
  startTime: string;
  endTime: string;
  status: 'pending' | 'approved' | 'rejected';
}

export interface NewsArticle {
  title: string;
  description: string;
  url: string;
  urlToImage?: string;
}

export interface SmithAction {
  action: string;
  parameters?: Record<string, any>;
}

export interface WeatherHourly {
  time: string;
  temp: number;
  condition: string;
  isDay: boolean;
}

export interface WeatherDaily {
  day: string;
  high: number;
  low: number;
  condition: string;
  humidity?: number;
  isDay?: boolean;
}

export interface WeatherData {
  location: string;
  temperature: number;
  condition: string;
  humidity: number;
  isDay: boolean;
  hourly: WeatherHourly[];
  daily: WeatherDaily[];
}

export interface QueryFilter {
  field: string;
  op: any;
  value: any;
}

export interface Reminder {
  id: number;
  text: string;
  done: boolean;
  time: string;
  tag: string;
}

export interface Notification {
    id: number;
    title: string;
    description: string;
    time: string;
    type: 'alert' | 'info' | 'success';
    read: boolean;
}
