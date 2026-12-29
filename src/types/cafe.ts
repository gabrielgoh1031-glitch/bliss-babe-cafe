export type MoodMode = 'morning' | 'dusk';

export type StarId = 1 | 2 | 3 | 4 | 5;

export type ZoneId =
  | 'zone-1'
  | 'zone-2'
  | 'zone-3'
  | 'zone-4'
  | 'zone-5'
  | 'zone-6';

export type MenuCategory = 'coffee' | 'smokehouse' | 'breakfast' | 'desserts';

export interface ZoneMeta {
  id: ZoneId;
  number: number;
  shortTitle: string;
  title: string;
  subtitle: string;
  elevationLabel: string;
  starId?: StarId;
  starLabel?: string;
}

export interface MenuItem {
  id: string;
  category: MenuCategory;
  name: string;
  badge?: string;
  price: string; // Placeholder format so owner can swap easily
  description: string;
  imageUrl: string;
  highlightColor: string;
  tags?: string[];
}

export interface QuestState {
  collectedStars: StarId[];
  mood: MoodMode;
  muted: boolean;
  introCompleted: boolean;
  completedAt: string | null;
  voucherCopied: boolean;
  duckFeeds: number;
}
