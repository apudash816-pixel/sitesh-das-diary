export type CategoryId =
  | 'lokenath'
  | 'kirtan-guru'
  | 'dhamail'
  | 'dehatattva'
  | 'bicched'
  | 'khed'
  | 'sanyas-kirtan'
  | 'regional'
  | 'ma-smarane'
  | 'oli-smarane';

export interface LyricistProfile {
  id: string;
  nameBn: string;
  shortNameBn?: string;
  nameEn: string;
  lifespanBn?: string;
  titleBn: string;
  portraitPath: string;
  shortBioBn: string;
  birthInfoBn?: string;
  musicalLifeBn?: string;
  passingBn?: string;
  tributeBn?: string;
  quoteBn?: string;
  fullBioBn: string;
  bioNoticeBn: string;
}

export interface OfficialContact {
  whatsappDisplayBn: string;
  whatsappNumber: string;
  noticeBn: string;
}

export interface SongCategory {
  id: CategoryId;
  nameBn: string;
  nameEn: string;
  descriptionBn: string;
  order: number;
}

export interface Song {
  id: string;
  categoryId: CategoryId;
  titleBn: string;
  titleEn: string;
  lyricistNameBn: string;
  lyricsBn: string;
  isSamplePlaceholder: boolean;
  sampleNoteBn: string;
  serialBn: string;
}

export interface DiaryDatabase {
  schemaVersion: number;
  appNameBn: string;
  appNameEn: string;
  appVersion: string;
  lyricist: LyricistProfile;
  contact?: OfficialContact;
  categories: SongCategory[];
  songs: Song[];
}

export type ThemeMode = 'light' | 'dark';

export type ScreenRoute =
  | { name: 'home' }
  | { name: 'category'; categoryId: CategoryId }
  | { name: 'lyrics'; songId: string; fromScreen?: 'home' | 'category' | 'search' | 'favorites' }
  | { name: 'search' }
  | { name: 'favorites' }
  | { name: 'settings' };

export interface DiaryHistoryState {
  __siteshDiary: true;
  depth: number;
  route: ScreenRoute;
  lastCategoryId: CategoryId;
  modal?: 'ios-install' | null;
}

