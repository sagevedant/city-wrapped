export type Palette = {
  bg: string;
  bg2?: string;
  ink: string;
  accent: string;
  accentInk: string;
  accent2: string;
  accent2Ink: string;
  paper: string;
};

export type CityCategory = 'india' | 'world' | 'global';

export type Source = {
  id: string;
  date: string;
  dateLabel: string;
  /** Time of posting, in IST (all posts are from Dec 31, 2026). */
  timeLabel?: string;
  likes: number;
  retweets: number;
  replies: number;
  text: string;
  url: string;
  tag?: string;
};

export type StatScope = 'city' | 'global' | 'india' | 'post' | 'country';

export type CoverSlide = {
  type: 'cover';
  eyebrow: string;
  tagline: string;
  caption: string;
  stamp: string;
};

export type StatSlide = {
  type: 'stat';
  kicker: string;
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  raw?: boolean;
  label: string;
  detail?: string;
  footnote?: string;
  sourceIds: string[];
  scope: StatScope;
  tone?: 'default' | 'accent' | 'paper';
};

export type BarsSlide = {
  type: 'bars';
  kicker: string;
  title: string;
  unit: string;
  items: { label: string; value: number; highlight?: boolean }[];
  /** Short caption under the bars explaining exactly what is being counted. */
  note?: string;
  footnote?: string;
  sourceIds: string[];
  scope: StatScope;
};

export type QuoteSlide = {
  type: 'quote';
  kicker: string;
  text: string;
  sourceId: string;
  context?: string;
};

export type ReceiptSlide = {
  type: 'receipt';
  kicker?: string;
  sourceId: string;
  note?: string;
  /** Contiguous opening excerpt for posts too long to fit a story card. Full text stays in the receipt drawer. */
  excerpt?: string;
};

export type NoteSlide = {
  type: 'note';
  kicker: string;
  big?: string;
  title: string;
  body: string;
  bullets?: string[];
  sourceIds?: string[];
  scope?: StatScope;
  tone?: 'default' | 'accent' | 'paper' | 'outline';
};

export type ShareSlide = {
  type: 'share';
  kicker: string;
  title: string;
  body: string;
  sourceIds?: string[];
};

export type Slide =
  | CoverSlide
  | StatSlide
  | BarsSlide
  | QuoteSlide
  | ReceiptSlide
  | NoteSlide
  | ShareSlide;

export type City = {
  slug: string;
  name: string;
  region: string;
  country: string;
  category: CityCategory;
  tag: string;
  pattern: number;
  palette: Palette;
  headline: { value: string; label: string };
  dek: string;
  sourceIds: string[];
  slides: Slide[];
};
