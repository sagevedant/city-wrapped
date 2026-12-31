import type { BarsSlide, City, Palette, ReceiptSlide, ShareSlide } from './types';

/**
 * Source IDs — the 18 posts in @riteshagar's #Checkin2027 thread, all published
 * on Dec 31, 2026 (IST). Nothing older is used anywhere in this file.
 */
const ROOT = '2138547770126750025'; // 1:38 pm · 5.5 crore guests, 31 countries
const PUNE = '2138550532411392336'; // 1:49 pm · Pune, 184 nights
const BRISTOL = '2138556127038337293'; // 2:11 pm · Bristol, 486 nights
const SUNDAYS = '2138561367485616334'; // 2:32 pm · DanCenter & Belvilla, five Sundays
const PATTAYA = '2138567632991490338'; // 2:57 pm · Pattaya beat Bangkok by one booking
const VARANASI = '2138573749704335794'; // 3:21 pm · Varanasi > Goa + Puri combined
const GOA_PURI = '2138578793300361234'; // 3:41 pm · Puri won Android, Goa won iOS
const GERMANY = '2138582360954446118'; // 3:55 pm · Germany beat every other country combined
const SHILLONG = '2138587556346503374'; // 4:16 pm · Shillong > Shimla + Manali combined
const CANADA_MEXICO = '2138592909939364343'; // 4:37 pm · Canada + Mexico > half of US international visitors
const GOA_BALI = '2138600432549478720'; // 5:07 pm · Goa won Jan–Feb, Bali won Mar–Nov
const CUPID = '2138605505924997533'; // 5:27 pm · Feb 14–15 weekend, +6% vs Christmas
const UK_US = '2138609492933894322'; // 5:43 pm · nearly 1 in 5 US-bound flight bookings from the UK
const AHMEDABAD = '2138613673069510935'; // 6:00 pm · ~25% more Ahmedabad bookings in May than March
const NETHERLANDS = '2138616234623356947'; // 6:10 pm · Netherlands > Spain + Britain combined for American guests
const DALLAS = '2138624999963660503'; // 6:45 pm · nearly 9 in 10 Dallas + Houston check-ins booked on arrival day
const INDIA_3AM = '2138625277391704213'; // 6:46 pm · India 2–5 am > Mumbai around the clock
const RAYAGADA = '2138628968765091876'; // 7:00 pm · Rayagada > Munnar or Kodaikanal individually

const FOOT = 'Ritesh Agarwal, #Checkin2027 · Dec 31, 2026';

const receipt = (sourceId: string, note?: string): ReceiptSlide => ({
  type: 'receipt',
  kicker: 'THE RECEIPT',
  sourceId,
  ...(note ? { note } : {}),
});

const share = (title: string, body: string, sourceIds: string[]): ShareSlide => ({
  type: 'share',
  kicker: 'PASS IT ON',
  title,
  body,
  sourceIds,
});

/* -------------------------------------------------------------------------- */
/*  Palettes                                                                  */
/* -------------------------------------------------------------------------- */

const PAL = {
  marigold: {
    bg: '#F05A2A', ink: '#2B0B0B', accent: '#FFD166', accentInk: '#2B0B0B',
    accent2: '#7B1E3A', accent2Ink: '#FFF3D6', paper: '#FFF3D6',
  },
  harbour: {
    bg: '#0E7C86', bg2: '#0A5C64', ink: '#FFF7E8', accent: '#FFD166', accentInk: '#13251F',
    accent2: '#FF6B6B', accent2Ink: '#FFF7E8', paper: '#FFF7E8',
  },
  midnight: {
    bg: '#1B1035', bg2: '#3A1550', ink: '#FFF4DC', accent: '#FF8A3D', accentInk: '#1B1035',
    accent2: '#E9466B', accent2Ink: '#FFF4DC', paper: '#FFF4DC',
  },
  rose: {
    bg: '#FF8FA3', bg2: '#FF7089', ink: '#2B1020', accent: '#7A1E48', accentInk: '#FFF3D6',
    accent2: '#FFD166', accent2Ink: '#2B1020', paper: '#FFF3D6',
  },
  sunflower: {
    bg: '#FFC53D', ink: '#13251F', accent: '#F24E3B', accentInk: '#FFF7E8',
    accent2: '#0A6B67', accent2Ink: '#FFF7E8', paper: '#FFF8E7',
  },
  tram: {
    bg: '#F7C600', bg2: '#F0B800', ink: '#1D1A16', accent: '#D7263D', accentInk: '#FFF9E3',
    accent2: '#2E4057', accent2Ink: '#FFF9E3', paper: '#FFF9E3',
  },
  lagoon: {
    bg: '#073B4C', bg2: '#0B5266', ink: '#FFF1D0', accent: '#FFB703', accentInk: '#13251F',
    accent2: '#EF476F', accent2Ink: '#FFF1D0', paper: '#FFF1D0',
  },
  sky: {
    bg: '#BFE3F0', bg2: '#8FCFE0', ink: '#0D2B36', accent: '#0F6E78', accentInk: '#F5FBFC',
    accent2: '#FF6B57', accent2Ink: '#0D2B36', paper: '#F5FBFC',
  },
  emerald: {
    bg: '#1E6F5C', bg2: '#155748', ink: '#FFF5E6', accent: '#FFB4A2', accentInk: '#1E2A25',
    accent2: '#FFD166', accent2Ink: '#1E2A25', paper: '#FFF5E6',
  },
  forest: {
    bg: '#0F5132', bg2: '#0A3D26', ink: '#FFF6E5', accent: '#FFD166', accentInk: '#13251F',
    accent2: '#F4A261', accent2Ink: '#2B1B0E', paper: '#FFF6E5',
  },
  grape: {
    bg: '#5B2A86', bg2: '#3F1D63', ink: '#FFF3E6', accent: '#FFC857', accentInk: '#2B1020',
    accent2: '#67E0C2', accent2Ink: '#10261F', paper: '#FFF3E6',
  },
  taxi: {
    bg: '#F4C430', bg2: '#E9B51C', ink: '#121212', accent: '#111111', accentInk: '#FFF9E8',
    accent2: '#2C6BED', accent2Ink: '#FFF9E8', paper: '#FFF9E8',
  },
  tea: {
    bg: '#A7C957', bg2: '#8FB347', ink: '#16240D', accent: '#BC4749', accentInk: '#FFF7E8',
    accent2: '#386641', accent2Ink: '#FFF7E8', paper: '#F7FBEF',
  },
  slate: {
    bg: '#2F4858', bg2: '#223744', ink: '#FFF4E3', accent: '#E07A5F', accentInk: '#1A1410',
    accent2: '#F2CC8F', accent2Ink: '#223744', paper: '#FFF4E3',
  },
  sandstone: {
    bg: '#F2E3C6', bg2: '#EAD4AF', ink: '#1F2440', accent: '#2F3E9E', accentInk: '#FFF8EA',
    accent2: '#D8753F', accent2Ink: '#1F2440', paper: '#FFF8EA',
  },
  ivory: {
    bg: '#F4ECDD', bg2: '#EADFC9', ink: '#15132B', accent: '#E4572E', accentInk: '#FFF7E8',
    accent2: '#1F7A8C', accent2Ink: '#FFFFFF', paper: '#FFF9EF',
  },
  royal: {
    bg: '#1D3FBF', bg2: '#122C92', ink: '#FFF7E8', accent: '#FF5A5F', accentInk: '#FFF7E8',
    accent2: '#FFD166', accent2Ink: '#111B3A', paper: '#FFF7E8',
  },
  space: {
    bg: '#2B2D6E', bg2: '#1B1C4A', ink: '#FFF7E8', accent: '#FF9F1C', accentInk: '#1B1C4A',
    accent2: '#5BC0EB', accent2Ink: '#1B1C4A', paper: '#FFF7E8',
  },
  ink: {
    bg: '#15132B', bg2: '#2A1F5C', ink: '#FFF7E8', accent: '#FFC53D', accentInk: '#15132B',
    accent2: '#FF5E4A', accent2Ink: '#FFF7E8', paper: '#FFF7E8',
  },
  sunrise: {
    bg: '#FFE8A3', bg2: '#FFD97A', ink: '#2B1B0E', accent: '#FF6B35', accentInk: '#FFF7E8',
    accent2: '#2A9D8F', accent2Ink: '#FFF7E8', paper: '#FFF9EC',
  },
  terracotta: {
    bg: '#C8553D', bg2: '#A8432F', ink: '#2A0E08', accent: '#FFE8C2', accentInk: '#2A0E08',
    accent2: '#1F6F5C', accent2Ink: '#FFF7E8', paper: '#FFF3E2',
  },
  neighbour: {
    bg: '#9AD1D4', bg2: '#6FBDC2', ink: '#072A30', accent: '#F25F5C', accentInk: '#FFF7E8',
    accent2: '#FFE066', accent2Ink: '#072A30', paper: '#F2FBFC',
  },
  navy: {
    bg: '#13234D', bg2: '#0B1733', ink: '#FFF4DC', accent: '#FF4D6D', accentInk: '#FFF4DC',
    accent2: '#FFD166', accent2Ink: '#13234D', paper: '#FFF4DC',
  },
  cobalt: {
    bg: '#2449E8', bg2: '#1732B0', ink: '#F7F4E8', accent: '#D8FF6A', accentInk: '#13251F',
    accent2: '#FF7A59', accent2Ink: '#13251F', paper: '#F7F4E8',
  },
  orange: {
    bg: '#FF8A3D', bg2: '#F0731F', ink: '#2A1205', accent: '#1D3FBF', accentInk: '#FFF7E8',
    accent2: '#173B2C', accent2Ink: '#FFF7E8', paper: '#FFF5E8',
  },
} satisfies Record<string, Palette>;

/* -------------------------------------------------------------------------- */
/*  Shared slides                                                             */
/* -------------------------------------------------------------------------- */

const longStayBars = (highlight: 'Pune' | 'Bristol'): BarsSlide => ({
  type: 'bars',
  kicker: 'THE LONG-STAY SCOREBOARD',
  title: 'Nights in a single room',
  unit: ' nights',
  items: [
    { label: 'Pune', value: 184, highlight: highlight === 'Pune' },
    { label: 'Bristol', value: 486, highlight: highlight === 'Bristol' },
  ],
  note: 'Nights per booking, exactly as Ritesh stated them',
  footnote: FOOT,
  sourceIds: [PUNE, BRISTOL],
  scope: 'city',
});

const goaBaliBars = (highlight: 'Goa' | 'Bali'): BarsSlide => ({
  type: 'bars',
  kicker: 'GOA vs BALI · BY MONTH',
  title: 'Who won the booking charts',
  unit: ' months',
  items: [
    { label: 'Goa', value: 2, highlight: highlight === 'Goa' },
    { label: 'Bali', value: 9, highlight: highlight === 'Bali' },
  ],
  note: 'Months won, Jan–Nov: Goa took January & February; Bali took March–November',
  footnote: FOOT,
  sourceIds: [GOA_BALI],
  scope: 'city',
});

/* -------------------------------------------------------------------------- */
/*  Stories — 18 cities + 7 global briefings, all from the Dec 31, 2026 thread */
/* -------------------------------------------------------------------------- */

export const CITIES: City[] = [
  /* ------------------------------ 01 · Pune ------------------------------ */
  {
    slug: 'pune',
    name: 'Pune',
    region: 'Maharashtra',
    country: 'India',
    category: 'india',
    tag: 'Long stay',
    pattern: 14,
    palette: PAL.marigold,
    headline: { value: '184', label: 'nights in one Pune hotel room' },
    dek: 'Booked May 31, checked in the same day, checked out December 1. The hotel owner thought they’d lost a tenant. They gained a resident.',
    sourceIds: [PUNE, BRISTOL],
    slides: [
      {
        type: 'cover',
        eyebrow: 'LONG STAY · NO. 01',
        tagline: 'One room. 184 nights. A guest who moved in.',
        caption: 'Somewhere in Pune, a hotel owner missed out on a tenant this year.',
        stamp: 'PUNE · 184 NIGHTS',
      },
      {
        type: 'stat',
        kicker: 'THE HEADLINE',
        value: 184,
        suffix: ' nights',
        label: 'in a single Pune hotel room',
        detail:
          'Booked on May 31, checked in the very same day, checked out on December 1. Ritesh’s question: at what point do you add a guest to the society WhatsApp group?',
        footnote: FOOT,
        sourceIds: [PUNE],
        scope: 'city',
        tone: 'accent',
      },
      {
        type: 'note',
        kicker: 'THE FINE PRINT',
        big: 'May 31 → Dec 1.',
        title: 'Booked and checked in on the same day.',
        body:
          'The first story of Ritesh’s 2026 thread wasn’t a palace or a beach. It was a hotel owner in Pune who “missed out on a tenant this year” — and picked up a guest for 184 nights instead.',
        sourceIds: [PUNE],
        tone: 'paper',
      },
      {
        type: 'note',
        kicker: 'PLOT TWIST',
        big: 'Then Bristol called.',
        title: 'Pune, you have competition.',
        body:
          'Two posts later, a walk-in booking in Bristol, England, checked in on September 1 with checkout scheduled for December 31, 2027. That’s 486 nights — 302 more than Pune. Ritesh: “Who’s going to tell the Pune landlord?”',
        sourceIds: [BRISTOL],
        tone: 'outline',
      },
      longStayBars('Pune'),
      receipt(PUNE, 'The post that opened the #Checkin2027 thread.'),
      share(
        'Send this to your landlord.',
        '184 nights in Pune. 486 in Bristol. The society WhatsApp group is taking new members.',
        [PUNE, BRISTOL],
      ),
    ],
  },

  /* ----------------------------- 02 · Bristol ---------------------------- */
  {
    slug: 'bristol',
    name: 'Bristol',
    region: 'England',
    country: 'UK',
    category: 'world',
    tag: 'Long stay',
    pattern: 7,
    palette: PAL.harbour,
    headline: { value: '486', label: 'nights in one Bristol booking' },
    dek: 'A walk-in at a Bristol hotel checked in on September 1. Checkout is scheduled for December 31, 2027. Pune has competition.',
    sourceIds: [BRISTOL, PUNE],
    slides: [
      {
        type: 'cover',
        eyebrow: 'LONG STAY · NO. 02',
        tagline: 'Pune, you have competition.',
        caption: 'A walk-in booking in Bristol, England, that runs into 2027.',
        stamp: 'BRISTOL · 486 NIGHTS',
      },
      {
        type: 'stat',
        kicker: 'THE HEADLINE',
        value: 486,
        suffix: ' nights',
        label: 'in one Bristol hotel booking',
        detail:
          'A walk-in booking at one of the hotels in Bristol, England. Check-in on September 1, 2026. Checkout scheduled for December 31, 2027.',
        footnote: FOOT,
        sourceIds: [BRISTOL],
        scope: 'city',
        tone: 'accent',
      },
      {
        type: 'note',
        kicker: 'THE CALENDAR',
        big: 'Sep 1 → Dec 31, 2027.',
        title: 'It runs across two calendar years.',
        body:
          'At 486 nights, it is the longest stay Ritesh flagged in the thread — 302 nights longer than the 184-night Pune booking he opened with. His punchline: “Who’s going to tell the Pune landlord?”',
        sourceIds: [BRISTOL, PUNE],
        tone: 'paper',
      },
      longStayBars('Bristol'),
      {
        type: 'quote',
        kicker: 'IN HIS WORDS',
        text: 'Pune, you have competition.',
        sourceId: BRISTOL,
        context: 'The opening line of his Bristol post.',
      },
      receipt(BRISTOL, 'The 486-night walk-in in Bristol, England.'),
      share(
        'Tell the Pune landlord.',
        'Bristol just booked a room for 486 nights — through December 31, 2027.',
        [BRISTOL],
      ),
    ],
  },

  /* ---------------------------- 03 · Varanasi ---------------------------- */
  {
    slug: 'varanasi',
    name: 'Varanasi',
    region: 'Uttar Pradesh',
    country: 'India',
    category: 'india',
    tag: 'Booking battle',
    pattern: 1,
    palette: PAL.midnight,
    headline: { value: 'Goa + Puri', label: 'out-booked combined by Varanasi' },
    dek: 'The ghats beat the beaches. Varanasi recorded more bookings than Goa and Puri put together.',
    sourceIds: [VARANASI, GOA_PURI],
    slides: [
      {
        type: 'cover',
        eyebrow: 'BOOKING BATTLE · NO. 03',
        tagline: 'The ghats took on the beaches. And won.',
        caption: 'Kashi ki baat hi kuch aur hai.',
        stamp: 'VARANASI > GOA + PURI',
      },
      {
        type: 'note',
        kicker: 'THE HEADLINE',
        big: 'Goa + Puri.',
        title: 'Varanasi out-booked both. Combined.',
        body:
          '“Varanasi recorded more bookings with us than Goa and Puri combined.” Not one beach city or the other — both of them added together. Kashi ki baat hi kuch aur hai!',
        sourceIds: [VARANASI],
        scope: 'city',
        tone: 'accent',
      },
      {
        type: 'quote',
        kicker: 'IN HIS WORDS',
        text:
          'Goa has its sunsets. Puri has its beaches. Banaras has its ghats.\n\nSo how did the ghats fare against the beaches?',
        sourceId: VARANASI,
        context: 'Setting up the biggest city-vs-city flex of the thread.',
      },
      {
        type: 'note',
        kicker: 'WAIT, BOTH?',
        big: 'Both.',
        title: 'Goa on iOS, Puri on Android — Varanasi still beat the total.',
        body:
          'The two beach cities split the phone vote: Puri won on Android, Goa won on iOS by almost 2:1. It didn’t matter. Varanasi’s booking total was higher than Goa and Puri combined.',
        sourceIds: [GOA_PURI],
        tone: 'paper',
      },
      receipt(VARANASI, 'The ghats vs the beaches.'),
      share(
        'Kashi ki baat hi kuch aur hai.',
        'Varanasi out-booked Goa and Puri combined in Ritesh’s 2026 numbers.',
        [VARANASI],
      ),
    ],
  },

  /* ----------------------------- 04 · Pattaya ---------------------------- */
  {
    slug: 'pattaya',
    name: 'Pattaya',
    region: 'Chonburi',
    country: 'Thailand',
    category: 'world',
    tag: 'Photo finish',
    pattern: 20,
    palette: PAL.rose,
    headline: { value: 'By 1', label: 'Pattaya beat Bangkok in August' },
    dek: 'Cricket matches are decided by a single run. Ritesh never thought he’d see the hotel equivalent.',
    sourceIds: [PATTAYA],
    slides: [
      {
        type: 'cover',
        eyebrow: 'PHOTO FINISH · NO. 04',
        tagline: 'Decided by a single booking. Literally.',
        caption: 'Pattaya beat Bangkok in August. By ONE.',
        stamp: 'PATTAYA · +1',
      },
      {
        type: 'stat',
        kicker: 'THE HEADLINE',
        value: 1,
        label: 'booking — Pattaya’s winning margin over Bangkok in August',
        detail:
          '“I’ve seen cricket matches decided by a single run. I never thought I’d see the hotel equivalent.”',
        footnote: FOOT,
        sourceIds: [PATTAYA],
        scope: 'city',
        tone: 'accent',
      },
      {
        type: 'note',
        kicker: 'THE SCORECARD',
        big: 'August.',
        title: 'Pattaya beat Bangkok in our booking charts.',
        body:
          'By one booking. Not a trend across the year — a single month decided by the thinnest margin possible. Ritesh: “I’d love to know who scored the winning run!”',
        sourceIds: [PATTAYA],
        tone: 'paper',
      },
      {
        type: 'quote',
        kicker: 'IN HIS WORDS',
        text: 'In August, Pattaya beat Bangkok in our booking charts.\n\nBy ONE booking.',
        sourceId: PATTAYA,
      },
      receipt(PATTAYA, 'The one-booking win in August.'),
      share(
        'One booking. That’s all it took.',
        'Pattaya beat Bangkok in August’s booking charts by a single booking — the hotel equivalent of a one-run win.',
        [PATTAYA],
      ),
    ],
  },

  /* ------------------------------- 05 · Goa ------------------------------ */
  {
    slug: 'goa',
    name: 'Goa',
    region: 'Konkan coast',
    country: 'India',
    category: 'india',
    tag: 'Booking battle',
    pattern: 0,
    palette: PAL.sunflower,
    headline: { value: '2:1', label: 'Goa over Puri on iOS — almost' },
    dek: 'Goa took January and February against Bali and almost doubled Puri on iOS. Then Varanasi and Android had other plans.',
    sourceIds: [GOA_BALI, GOA_PURI, VARANASI],
    slides: [
      {
        type: 'cover',
        eyebrow: 'THE BEACH DERBY · NO. 05',
        tagline: 'Two months up on Bali. Almost double Puri on iOS.',
        caption: 'The beaches had range. Then the ghats showed up.',
        stamp: 'GOA · 2:1 ON iOS',
      },
      {
        type: 'stat',
        kicker: 'iOS HEAD-TO-HEAD',
        value: 2,
        suffix: ':1',
        label: 'Goa over Puri on the iOS app — almost',
        detail:
          '“On iOS, Goa beat Puri by almost two to one.” The Android app told a different story.',
        footnote: FOOT,
        sourceIds: [GOA_PURI],
        scope: 'city',
        tone: 'accent',
      },
      {
        type: 'note',
        kicker: 'THE OTHER PHONE',
        big: 'Android went Puri.',
        title: 'Same two cities. Different winner.',
        body:
          '“Between Goa and Puri, Puri won on our Android app. On iOS, Goa beat Puri by almost two to one.” Ritesh’s new argument for the Android vs iPhone debate — he left the interpretations to us.',
        sourceIds: [GOA_PURI],
        tone: 'paper',
      },
      goaBaliBars('Goa'),
      {
        type: 'note',
        kicker: 'THEN THIS HAPPENED',
        big: 'Goa + Puri.',
        title: 'Varanasi out-booked both of them combined.',
        body:
          'Goa won January and February against Bali, and took iOS against Puri by almost 2:1. Then Ritesh posted that Varanasi recorded more bookings than Goa and Puri combined.',
        sourceIds: [VARANASI],
        tone: 'outline',
      },
      receipt(GOA_PURI, 'The Android vs iOS post.'),
      share(
        'Send this to your Goa group chat.',
        'Goa won January and February against Bali. Goa beat Puri on iOS. Then Varanasi and Android had other plans.',
        [GOA_BALI, GOA_PURI],
      ),
    ],
  },

  /* ----------------------------- 06 · Bangkok ---------------------------- */
  {
    slug: 'bangkok',
    name: 'Bangkok',
    region: 'Central Thailand',
    country: 'Thailand',
    category: 'world',
    tag: 'Photo finish',
    pattern: 12,
    palette: PAL.tram,
    headline: { value: 'By 1', label: 'short of Pattaya in August' },
    dek: 'In a year of big numbers, Bangkok’s August came down to a single booking — and it went to Pattaya.',
    sourceIds: [PATTAYA],
    slides: [
      {
        type: 'cover',
        eyebrow: 'PHOTO FINISH · NO. 06',
        tagline: 'One booking short. In August.',
        caption: 'The other side of the closest race in the thread.',
        stamp: 'BANGKOK · −1',
      },
      {
        type: 'stat',
        kicker: 'THE HEADLINE',
        value: 1,
        label: 'booking — Bangkok’s August gap behind Pattaya',
        detail:
          'Pattaya beat Bangkok in the August booking charts by exactly one booking.',
        footnote: FOOT,
        sourceIds: [PATTAYA],
        scope: 'city',
        tone: 'accent',
      },
      {
        type: 'note',
        kicker: 'THE SCORECARD',
        big: 'August.',
        title: 'Pattaya beat Bangkok in our booking charts. By ONE booking.',
        body:
          'Ritesh’s post doesn’t say who made the winning booking — only that he’d love to know who “scored the winning run”.',
        sourceIds: [PATTAYA],
        tone: 'paper',
      },
      {
        type: 'quote',
        kicker: 'IN HIS WORDS',
        text: 'I’ve seen cricket matches decided by a single run.\n\nI never thought I’d see the hotel equivalent.',
        sourceId: PATTAYA,
        context: 'Before naming Pattaya and Bangkok.',
      },
      receipt(PATTAYA, 'The one-booking win in August.'),
      share(
        'One booking. That’s the whole margin.',
        'Bangkok lost August to Pattaya by a single booking — the hotel equivalent of a one-run defeat.',
        [PATTAYA],
      ),
    ],
  },

  /* ------------------------------- 07 · Puri ----------------------------- */
  {
    slug: 'puri',
    name: 'Puri',
    region: 'Odisha',
    country: 'India',
    category: 'india',
    tag: 'Booking battle',
    pattern: 5,
    palette: PAL.lagoon,
    headline: { value: 'Android', label: 'Puri beat Goa on the OYO app' },
    dek: 'The beach city split the phone vote with Goa: Puri took Android. On iOS, Goa almost doubled it.',
    sourceIds: [GOA_PURI, VARANASI],
    slides: [
      {
        type: 'cover',
        eyebrow: 'THE BEACH DERBY · NO. 07',
        tagline: 'On Android, the temple town beat the beach state.',
        caption: 'Puri won the Android vote against Goa.',
        stamp: 'PURI · ANDROID WINS',
      },
      {
        type: 'note',
        kicker: 'THE HEADLINE',
        big: 'Android went Puri.',
        title: 'Puri beat Goa on the OYO app’s Android numbers.',
        body:
          '“Between Goa and Puri, Puri won on our Android app.” Ritesh’s new argument for the Android vs iPhone debate. “I’ll leave the interpretations to you.”',
        sourceIds: [GOA_PURI],
        scope: 'city',
        tone: 'accent',
      },
      {
        type: 'stat',
        kicker: 'iOS HEAD-TO-HEAD',
        value: 2,
        suffix: ':1',
        label: 'Goa over Puri on iOS — almost',
        detail: 'The other side of the phone divide. On iOS, Goa beat Puri by almost two to one.',
        footnote: FOOT,
        sourceIds: [GOA_PURI],
        scope: 'city',
        tone: 'paper',
      },
      {
        type: 'note',
        kicker: 'BUT THEN',
        big: 'Varanasi.',
        title: 'Varanasi out-booked Goa and Puri combined.',
        body:
          'Puri’s Android win was real. So was Varanasi’s year: more bookings than the two beach cities put together.',
        sourceIds: [VARANASI],
        tone: 'outline',
      },
      receipt(GOA_PURI, 'The Android vs iOS post.'),
      share(
        'Team Android, this one’s for you.',
        'Puri beat Goa on Android. On iOS, Goa won by almost 2:1. Ritesh left the interpretations to us.',
        [GOA_PURI],
      ),
    ],
  },

  /* ---------------------------- 08 · Shillong ---------------------------- */
  {
    slug: 'shillong',
    name: 'Shillong',
    region: 'Meghalaya',
    country: 'India',
    category: 'india',
    tag: 'Hill stations',
    pattern: 16,
    palette: PAL.sky,
    headline: { value: 'Shimla + Manali', label: 'out-booked combined by Shillong' },
    dek: '“Pahadon mein chalte hain” usually means Shimla or Manali. In 2026, the Northeast entered the group chat.',
    sourceIds: [SHILLONG],
    slides: [
      {
        type: 'cover',
        eyebrow: 'THE HILL STATIONS · NO. 08',
        tagline: 'The Northeast entered the group chat.',
        caption: 'Shillong out-booked Shimla and Manali. Combined.',
        stamp: 'SHILLONG > 2 HILLS',
      },
      {
        type: 'note',
        kicker: 'THE HEADLINE',
        big: 'Shimla + Manali.',
        title: 'Shillong received more bookings than both combined.',
        body:
          'Whenever someone says “pahadon mein chalte hain”, Shimla and Manali are usually the first suggestions. This year, Ritesh’s booking charts had a different answer.',
        sourceIds: [SHILLONG],
        scope: 'city',
        tone: 'accent',
      },
      {
        type: 'quote',
        kicker: 'IN HIS WORDS',
        text:
          'Whenever someone says “Pahadon mein chalte hain”, Shimla and Manali are usually among the first suggestions.\n\nShillong received more bookings with us than both of them combined.',
        sourceId: SHILLONG,
        context: 'The post that put the Northeast in the group chat.',
      },
      receipt(SHILLONG, 'Shillong vs Shimla and Manali, combined.'),
      share(
        'Book the Northeast this year.',
        'Shillong received more bookings than Shimla and Manali combined, per Ritesh’s #Checkin2027 thread.',
        [SHILLONG],
      ),
    ],
  },

  /* ------------------------------ 09 · Bali ------------------------------ */
  {
    slug: 'bali',
    name: 'Bali',
    region: 'Indonesia',
    country: 'Indonesia',
    category: 'world',
    tag: 'Booking battle',
    pattern: 2,
    palette: PAL.emerald,
    headline: { value: '9 months', label: 'Bali beat Goa from March to November' },
    dek: 'Goa or Bali? The WhatsApp group chat debate was settled month by month. Bali won every month from March through November.',
    sourceIds: [GOA_BALI],
    slides: [
      {
        type: 'cover',
        eyebrow: 'THE BEACH DERBY · NO. 09',
        tagline: 'Goa or Bali? Bali answered from March onward.',
        caption: 'Bali won every month from March through November.',
        stamp: 'BALI · 9 MONTHS',
      },
      {
        type: 'note',
        kicker: 'THE HEADLINE',
        big: 'March → November.',
        title: 'Bali won every month from March through November.',
        body:
          'Goa took January and February in the booking charts. After that, it was Bali’s year — nine months straight. “International trip pakki?”',
        sourceIds: [GOA_BALI],
        scope: 'city',
        tone: 'accent',
      },
      goaBaliBars('Bali'),
      {
        type: 'quote',
        kicker: 'IN HIS WORDS',
        text: 'Goa or Bali?\n\nTwo destinations that have probably caused more disagreements in Indian WhatsApp groups than any others.',
        sourceId: GOA_BALI,
        context: 'The debate Ritesh settled with booking charts.',
      },
      receipt(GOA_BALI, 'Goa vs Bali, month by month.'),
      share(
        'Goa or Bali? Bali has receipts.',
        'Goa won January and February. Bali won every month from March through November, per Ritesh’s #Checkin2027 thread.',
        [GOA_BALI],
      ),
    ],
  },

  /* ------------------------------ 10 · Shimla ---------------------------- */
  {
    slug: 'shimla',
    name: 'Shimla',
    region: 'Himachal Pradesh',
    country: 'India',
    category: 'india',
    tag: 'Hill stations',
    pattern: 16,
    palette: PAL.forest,
    headline: { value: 'Shillong', label: 'out-booked Shimla and Manali combined' },
    dek: 'The classic hill-station pick got a surprise in 2026: the Northeast out-booked Shimla and Manali put together.',
    sourceIds: [SHILLONG],
    slides: [
      {
        type: 'cover',
        eyebrow: 'THE HILL STATIONS · NO. 10',
        tagline: 'The classic hill pick, out-booked by the Northeast.',
        caption: 'Shillong received more bookings than Shimla and Manali combined.',
        stamp: 'SHIMLA · OUTDONE',
      },
      {
        type: 'note',
        kicker: 'THE HEADLINE',
        big: 'Shimla + Manali.',
        title: 'Out-booked by Shillong — combined.',
        body:
          'Ritesh’s post opens with the phrase every hill lover knows: “Pahadon mein chalte hain.” Shimla and Manali are usually the first suggestions. This year, Shillong received more bookings than both put together.',
        sourceIds: [SHILLONG],
        scope: 'city',
        tone: 'accent',
      },
      {
        type: 'quote',
        kicker: 'IN HIS WORDS',
        text:
          'Whenever someone says “Pahadon mein chalte hain”, Shimla and Manali are usually among the first suggestions.\n\nShillong received more bookings with us than both of them combined.',
        sourceId: SHILLONG,
        context: 'Shillong vs Shimla and Manali.',
      },
      receipt(SHILLONG, 'Shillong vs Shimla and Manali, combined.'),
      share(
        'Pahadon mein chalte hain? Consider the Northeast.',
        'Shillong received more bookings than Shimla and Manali combined in 2026, per Ritesh.',
        [SHILLONG],
      ),
    ],
  },

  /* ------------------------------ 11 · Manali ---------------------------- */
  {
    slug: 'manali',
    name: 'Manali',
    region: 'Himachal Pradesh',
    country: 'India',
    category: 'india',
    tag: 'Hill stations',
    pattern: 3,
    palette: PAL.grape,
    headline: { value: 'Shillong', label: 'out-booked Shimla and Manali combined' },
    dek: 'Manali made the classic hill-station shortlist. Shillong beat the whole shortlist combined.',
    sourceIds: [SHILLONG],
    slides: [
      {
        type: 'cover',
        eyebrow: 'THE HILL STATIONS · NO. 11',
        tagline: 'The other half of the classic hill-station shortlist.',
        caption: 'Shillong received more bookings than Shimla and Manali combined.',
        stamp: 'MANALI · OUTDONE',
      },
      {
        type: 'note',
        kicker: 'THE HEADLINE',
        big: 'Shimla + Manali.',
        title: 'Out-booked by Shillong — combined.',
        body:
          'Manali made the classic “pahadon mein chalte hain” shortlist alongside Shimla. Ritesh’s finding: Shillong received more bookings than both of them combined. “The Northeast has entered the group chat!”',
        sourceIds: [SHILLONG],
        scope: 'city',
        tone: 'accent',
      },
      {
        type: 'quote',
        kicker: 'IN HIS WORDS',
        text:
          'Whenever someone says “Pahadon mein chalte hain”, Shimla and Manali are usually among the first suggestions.\n\nShillong received more bookings with us than both of them combined.',
        sourceId: SHILLONG,
        context: 'Shillong vs Shimla and Manali.',
      },
      receipt(SHILLONG, 'Shillong vs Shimla and Manali, combined.'),
      share(
        'Send this to the Manali group chat.',
        'Shillong received more bookings than Shimla and Manali combined in 2026, per Ritesh.',
        [SHILLONG],
      ),
    ],
  },

  /* ----------------------------- 12 · Rayagada --------------------------- */
  {
    slug: 'rayagada',
    name: 'Rayagada',
    region: 'Odisha',
    country: 'India',
    category: 'india',
    tag: 'Hometown',
    pattern: 6,
    palette: PAL.taxi,
    headline: { value: '2 for 2', label: 'Rayagada out-booked Munnar and Kodaikanal — individually' },
    dek: 'Ritesh ended the thread where he grew up. Rayagada, Odisha, had more bookings than Munnar or Kodaikanal individually.',
    sourceIds: [RAYAGADA],
    slides: [
      {
        type: 'cover',
        eyebrow: 'HOMETOWN · NO. 12',
        tagline: 'He ended the thread where he grew up.',
        caption: 'Rayagada, Odisha. More bookings than Munnar, or Kodaikanal individually.',
        stamp: 'RAYAGADA · HOME',
      },
      {
        type: 'note',
        kicker: 'THE HEADLINE',
        big: 'Rayagada, Odisha.',
        title: 'More bookings than Munnar or Kodaikanal — individually.',
        body:
          'Not the two hill stations combined. Rayagada had more bookings than Munnar, and more than Kodaikanal, one at a time. “I wish I could show this to my 19-year-old self.”',
        sourceIds: [RAYAGADA],
        scope: 'city',
        tone: 'accent',
      },
      {
        type: 'quote',
        kicker: 'IN HIS WORDS',
        text:
          'After a day of talking about cities around the world, I’d like to take you back to where I grew up.\n\nRayagada, Odisha.',
        sourceId: RAYAGADA,
        context: 'The closing post of the #Checkin2027 thread.',
      },
      {
        type: 'note',
        kicker: 'THE CLOSER',
        big: '19-year-old self.',
        title: 'The last post of the thread is the most personal.',
        body:
          'After 17 posts about long stays, beaches, hills, World Cups and 3 am bookings, Ritesh signed off in Rayagada — his hometown, and the town that out-booked two famous hill stations.',
        sourceIds: [RAYAGADA],
        tone: 'paper',
      },
      receipt(RAYAGADA, 'The final post in the #Checkin2027 thread.'),
      share(
        'From Rayagada, with receipts.',
        'Ritesh closed his #Checkin2027 thread with his hometown out-booking Munnar and Kodaikanal individually.',
        [RAYAGADA],
      ),
    ],
  },

  /* ------------------------------ 13 · Munnar ---------------------------- */
  {
    slug: 'munnar',
    name: 'Munnar',
    region: 'Kerala',
    country: 'India',
    category: 'india',
    tag: 'Hill stations',
    pattern: 16,
    palette: PAL.tea,
    headline: { value: 'Rayagada', label: 'had more bookings than Munnar' },
    dek: 'The tea hills made Ritesh’s closing stat — on the other side of it. Rayagada had more bookings than Munnar.',
    sourceIds: [RAYAGADA],
    slides: [
      {
        type: 'cover',
        eyebrow: 'THE HILL STATIONS · NO. 13',
        tagline: 'The tea hills made the closing stat — as the benchmark.',
        caption: 'Rayagada had more bookings than Munnar individually.',
        stamp: 'MUNNAR · OUTDONE',
      },
      {
        type: 'note',
        kicker: 'THE HEADLINE',
        big: 'Rayagada, Odisha.',
        title: 'More bookings than Munnar — individually.',
        body:
          'Ritesh’s closing post compared his hometown with two hill favourites. Munnar was one of them — compared one at a time, not combined.',
        sourceIds: [RAYAGADA],
        scope: 'city',
        tone: 'accent',
      },
      {
        type: 'quote',
        kicker: 'IN HIS WORDS',
        text:
          'We had more bookings there than in Munnar, or Kodaikanal individually.\n\nI wish I could show this to my 19-year-old self.',
        sourceId: RAYAGADA,
        context: 'On Rayagada, the town he grew up in.',
      },
      receipt(RAYAGADA, 'The final post in the #Checkin2027 thread.'),
      share(
        'The tea hills, out-booked by a hometown.',
        'Rayagada had more bookings than Munnar individually, per the closing post of Ritesh’s #Checkin2027 thread.',
        [RAYAGADA],
      ),
    ],
  },

  /* ---------------------------- 14 · Kodaikanal -------------------------- */
  {
    slug: 'kodaikanal',
    name: 'Kodaikanal',
    region: 'Tamil Nadu',
    country: 'India',
    category: 'india',
    tag: 'Hill stations',
    pattern: 3,
    palette: PAL.slate,
    headline: { value: 'Rayagada', label: 'had more bookings than Kodaikanal' },
    dek: 'Kodaikanal was the other hill station in Ritesh’s closing post — and Rayagada had more bookings than it too.',
    sourceIds: [RAYAGADA],
    slides: [
      {
        type: 'cover',
        eyebrow: 'THE HILL STATIONS · NO. 14',
        tagline: 'One more hill station on the closing scoreboard.',
        caption: 'Rayagada had more bookings than Kodaikanal individually.',
        stamp: 'KODAIKANAL · OUTDONE',
      },
      {
        type: 'note',
        kicker: 'THE HEADLINE',
        big: 'Rayagada, Odisha.',
        title: 'More bookings than Kodaikanal — individually.',
        body:
          'Kodaikanal was the second hill station Ritesh named in his closing post. Rayagada had more bookings than Kodaikanal on its own — and more than Munnar on its own, too.',
        sourceIds: [RAYAGADA],
        scope: 'city',
        tone: 'accent',
      },
      {
        type: 'quote',
        kicker: 'IN HIS WORDS',
        text:
          'We had more bookings there than in Munnar, or Kodaikanal individually.\n\nI wish I could show this to my 19-year-old self.',
        sourceId: RAYAGADA,
        context: 'On Rayagada, the town he grew up in.',
      },
      receipt(RAYAGADA, 'The final post in the #Checkin2027 thread.'),
      share(
        'Kodaikanal made the closing stat.',
        'Rayagada had more bookings than Kodaikanal individually, per the closing post of Ritesh’s #Checkin2027 thread.',
        [RAYAGADA],
      ),
    ],
  },

  /* ----------------------------- 15 · Ahmedabad -------------------------- */
  {
    slug: 'ahmedabad',
    name: 'Ahmedabad',
    region: 'Gujarat',
    country: 'India',
    category: 'india',
    tag: 'Cricket effect',
    pattern: 13,
    palette: PAL.sandstone,
    headline: { value: '~25%', label: 'more Ahmedabad bookings in May than March' },
    dek: 'India lifted the T20 World Cup in March. RCB lifted the IPL in May. Ahmedabad’s booking chart noticed.',
    sourceIds: [AHMEDABAD],
    slides: [
      {
        type: 'cover',
        eyebrow: 'THE CRICKET EFFECT · NO. 15',
        tagline: 'March had the T20 World Cup. May had RCB.',
        caption: 'Ahmedabad saw nearly 25% more bookings in May than in March.',
        stamp: 'AHMEDABAD · +25%',
      },
      {
        type: 'stat',
        kicker: 'THE HEADLINE',
        value: 25,
        prefix: '~',
        suffix: '%',
        label: 'more bookings in Ahmedabad in May than in March',
        detail:
          '“Ahmedabad saw India lift the T20 World Cup in March and RCB lift the IPL trophy in May.” Nearly 25% more bookings in May than March. “RCB fans, I’m going to let you make your own case here.”',
        footnote: FOOT,
        sourceIds: [AHMEDABAD],
        scope: 'city',
        tone: 'accent',
      },
      {
        type: 'quote',
        kicker: 'IN HIS WORDS',
        text:
          'Ahmedabad saw India lift the T20 World Cup in March and RCB lift the IPL trophy in May.\n\nWe received nearly 25% more bookings in Ahmedabad in May than in March.',
        sourceId: AHMEDABAD,
      },
      {
        type: 'note',
        kicker: 'READ THE ROOM',
        big: 'Make your own case.',
        title: 'Ritesh is leaving the RCB interpretation to you.',
        body:
          'The post lines up two trophies with two months: the T20 World Cup in March and the IPL in May. It doesn’t claim cricket caused the bump — it simply lets RCB fans do the talking.',
        sourceIds: [AHMEDABAD],
        tone: 'paper',
      },
      receipt(AHMEDABAD, 'Ahmedabad, March vs May.'),
      share(
        'RCB fans, make your own case.',
        'Ahmedabad bookings were nearly 25% higher in May than in March, per Ritesh’s #Checkin2027 post.',
        [AHMEDABAD],
      ),
    ],
  },

  /* ------------------------------ 16 · Mumbai ---------------------------- */
  {
    slug: 'mumbai',
    name: 'Mumbai',
    region: 'Maharashtra',
    country: 'India',
    category: 'india',
    tag: 'Night shift',
    pattern: 11,
    palette: PAL.ivory,
    headline: { value: '2–5 am', label: 'when India out-booked Mumbai’s whole day' },
    dek: 'Mumbai’s around-the-clock bookings were the benchmark for India between 2 am and 5 am. Same result every month, January to November.',
    sourceIds: [INDIA_3AM],
    slides: [
      {
        type: 'cover',
        eyebrow: 'THE NIGHT SHIFT · NO. 16',
        tagline: 'Mumbai booked around the clock. India booked at 3 am.',
        caption: 'India between 2 am and 5 am out-booked Mumbai’s whole day — every month.',
        stamp: 'MUMBAI · BENCHMARK',
      },
      {
        type: 'note',
        kicker: 'THE HEADLINE',
        big: '2 am – 5 am.',
        title: 'India’s bookings in those three hours beat Mumbai’s around the clock.',
        body:
          '“We received more bookings across India between 2 am and 5 am than Mumbai recorded around the clock. I checked every month from January to November. Same result every time.”',
        sourceIds: [INDIA_3AM],
        scope: 'india',
        tone: 'accent',
      },
      {
        type: 'stat',
        kicker: 'THE CHECK',
        value: 11,
        suffix: ' months',
        label: 'checked, January to November — same result every time',
        detail:
          'Eleven monthly checks, one winner. Ritesh: “What exactly is India up to at 3 am?”',
        footnote: FOOT,
        sourceIds: [INDIA_3AM],
        scope: 'india',
        tone: 'paper',
      },
      {
        type: 'quote',
        kicker: 'IN HIS WORDS',
        text: 'What exactly is India up to at 3 am?',
        sourceId: INDIA_3AM,
        context: 'The question behind the 2–5 am stat.',
      },
      receipt(INDIA_3AM, 'India between 2 am and 5 am vs Mumbai around the clock.'),
      share(
        'What is India doing at 3 am?',
        'India’s 2–5 am bookings beat Mumbai’s around-the-clock total — every month from January to November, per Ritesh.',
        [INDIA_3AM],
      ),
    ],
  },

  /* ------------------------------ 17 · Dallas ---------------------------- */
  {
    slug: 'dallas',
    name: 'Dallas',
    region: 'Texas',
    country: 'USA',
    category: 'world',
    tag: 'Same-day stays',
    pattern: 11,
    palette: PAL.royal,
    headline: { value: '~9 in 10', label: 'Dallas & Houston check-ins booked on arrival day' },
    dek: 'With the FIFA World Cup coming to the US, you’d think everyone booked ahead. Across Dallas and Houston, nearly 9 in 10 check-ins were booked the day they arrived.',
    sourceIds: [DALLAS],
    slides: [
      {
        type: 'cover',
        eyebrow: 'WORLD CUP 2026 · NO. 17',
        tagline: '“Arre, ho jayega” travels internationally too.',
        caption: 'Nearly 9 in 10 check-ins across Dallas and Houston were booked on the day of arrival.',
        stamp: 'DALLAS · SAME DAY',
      },
      {
        type: 'stat',
        kicker: 'THE HEADLINE',
        value: 90,
        prefix: '~',
        suffix: '%',
        label: 'of check-ins across Dallas & Houston were booked on the day of arrival',
        detail:
          'Ritesh’s words: “Nearly 9 in 10 of our check-ins across Dallas and Houston were booked on the day of arrival.”',
        footnote: FOOT,
        sourceIds: [DALLAS],
        scope: 'city',
        tone: 'accent',
      },
      {
        type: 'note',
        kicker: 'WHY IT’S FUNNY',
        big: '“Arre, ho jayega.”',
        title: 'Even the World Cup didn’t make Dallas book ahead.',
        body:
          'With the FIFA World Cup coming to the US, you’d think everyone would have booked their hotels well in advance. Nearly 9 in 10 check-ins across Dallas and Houston were booked on the day of arrival.',
        sourceIds: [DALLAS],
        tone: 'paper',
      },
      {
        type: 'quote',
        kicker: 'IN HIS WORDS',
        text:
          "With the FIFA World Cup coming to the US, you'd think everyone would have booked their hotels well in advance.\n\nNearly 9 in 10 of our check-ins across Dallas and Houston were booked on the day of arrival.",
        sourceId: DALLAS,
      },
      receipt(DALLAS, 'Dallas + Houston check-ins, booked on arrival day.'),
      share(
        'Arre, ho jayega.',
        'Nearly 9 in 10 check-ins across Dallas and Houston were booked on the day of arrival, per Ritesh’s #Checkin2027 thread.',
        [DALLAS],
      ),
    ],
  },

  /* ------------------------------ 18 · Houston --------------------------- */
  {
    slug: 'houston',
    name: 'Houston',
    region: 'Texas',
    country: 'USA',
    category: 'world',
    tag: 'Same-day stays',
    pattern: 4,
    palette: PAL.space,
    headline: { value: '~9 in 10', label: 'Houston & Dallas check-ins booked on arrival day' },
    dek: 'World Cup summer in the US, and nearly 9 in 10 check-ins across Houston and Dallas were still booked on the day of arrival.',
    sourceIds: [DALLAS],
    slides: [
      {
        type: 'cover',
        eyebrow: 'WORLD CUP 2026 · NO. 18',
        tagline: 'Same-day stays, World Cup summer.',
        caption: 'Nearly 9 in 10 check-ins across Dallas and Houston were booked on the day of arrival.',
        stamp: 'HOUSTON · SAME DAY',
      },
      {
        type: 'stat',
        kicker: 'THE HEADLINE',
        value: 90,
        prefix: '~',
        suffix: '%',
        label: 'of check-ins across Houston & Dallas were booked on the day of arrival',
        detail:
          'Ritesh’s words: “Nearly 9 in 10 of our check-ins across Dallas and Houston were booked on the day of arrival.”',
        footnote: FOOT,
        sourceIds: [DALLAS],
        scope: 'city',
        tone: 'accent',
      },
      {
        type: 'note',
        kicker: 'THE HEADLINE',
        big: 'Booked today. Slept tonight.',
        title: 'Nearly 9 in 10 check-ins across Houston and Dallas were same-day.',
        body:
          'The FIFA World Cup was coming to the US. The spreadsheets said book ahead. The check-ins said “Arre, ho jayega.”',
        sourceIds: [DALLAS],
        tone: 'paper',
      },
      {
        type: 'quote',
        kicker: 'IN HIS WORDS',
        text:
          'Nearly 9 in 10 of our check-ins across Dallas and Houston were booked on the day of arrival.\n\nApparently, “Arre, ho jayega” travels internationally too.',
        sourceId: DALLAS,
      },
      receipt(DALLAS, 'Dallas + Houston check-ins, booked on arrival day.'),
      share(
        'Houston, we booked today.',
        'Nearly 9 in 10 check-ins across Dallas and Houston were booked on the day of arrival, per Ritesh’s #Checkin2027 thread.',
        [DALLAS],
      ),
    ],
  },

  /* ------------------------- 19 · The Big Picture ------------------------ */
  {
    slug: 'the-big-picture',
    name: 'The Big Picture',
    region: 'Global',
    country: '2026',
    category: 'global',
    tag: 'Global briefing',
    pattern: 17,
    palette: PAL.ink,
    headline: { value: '5.5 crore', label: 'guests across 31 countries and territories' },
    dek: 'How the world travelled with PRISM in 2026, according to the thread Ritesh Agarwal posted on December 31.',
    sourceIds: [ROOT],
    slides: [
      {
        type: 'cover',
        eyebrow: 'GLOBAL BRIEFING · NO. 19',
        tagline: '5.5 crore guests. 31 countries and territories.',
        caption: 'How the world travelled with PRISM in 2026, in Ritesh’s own numbers.',
        stamp: 'PRISM · 2026',
      },
      {
        type: 'stat',
        kicker: 'THE HEADLINE',
        value: 5.5,
        decimals: 1,
        suffix: ' crore',
        label: 'guests across 31 countries and territories in 2026',
        detail:
          '“As I do every year, I’m back to share how the world travelled with us at PRISM in 2026.” An estimated 5.5 crore guests. And, he adds, “a few discoveries that made me ask the team to check again.”',
        footnote: FOOT,
        sourceIds: [ROOT],
        scope: 'global',
        tone: 'accent',
      },
      {
        type: 'stat',
        kicker: 'THE FOOTPRINT',
        value: 31,
        label: 'countries and territories',
        detail:
          'The footprint behind the posts that follow: a Pune hotel room, a Bristol walk-in, a 4 am habit and a hometown called Rayagada.',
        footnote: FOOT,
        sourceIds: [ROOT],
        scope: 'global',
        tone: 'paper',
      },
      {
        type: 'note',
        kicker: 'THE THREAD',
        big: '1 thread. 18 posts.',
        title: 'One afternoon, one number after another.',
        body:
          'Posted between 1:38 pm and 7:00 pm IST on December 31, 2026, the #Checkin2027 thread moved from long stays to cricket, the World Cup, 2–5 am bookings and back to Rayagada. City Wrapped uses these 18 posts only.',
        sourceIds: [ROOT, PUNE, RAYAGADA],
        tone: 'outline',
      },
      receipt(ROOT, 'The post that opened the #Checkin2027 thread.'),
      share(
        '5.5 crore guests. 31 countries.',
        'That’s how the world travelled with PRISM in 2026, per Ritesh’s #Checkin2027 thread.',
        [ROOT],
      ),
    ],
  },

  /* -------------------------- 20 · Sunday Effect ------------------------- */
  {
    slug: 'sunday-effect',
    name: 'Sunday Effect',
    region: 'Europe',
    country: 'Holiday homes',
    category: 'global',
    tag: 'Global briefing',
    pattern: 18,
    palette: PAL.sunrise,
    headline: { value: '5 for 5', label: 'busiest booking days were the first five Sundays of 2026' },
    dek: 'Across DanCenter and Belvilla holiday homes in Europe, the five busiest booking days of 2026 were the first five Sundays of the year. Every single one.',
    sourceIds: [SUNDAYS],
    slides: [
      {
        type: 'cover',
        eyebrow: 'GLOBAL BRIEFING · NO. 20',
        tagline: 'How do you cope with Monday blues? Plan the next holiday.',
        caption: 'Europe’s busiest booking days in 2026: the first five Sundays. Every single one.',
        stamp: '5 SUNDAYS · 5/5',
      },
      {
        type: 'stat',
        kicker: 'THE HEADLINE',
        value: 5,
        suffix: ' for 5',
        label: 'of the busiest booking days were the first five Sundays of 2026',
        detail:
          'Across DanCenter and Belvilla holiday homes in Europe, Ritesh says, the five busiest booking days this year were the first five Sundays of 2026. “Every single one of them.”',
        footnote: FOOT,
        sourceIds: [SUNDAYS],
        scope: 'global',
        tone: 'accent',
      },
      {
        type: 'note',
        kicker: 'THE MONDAY THEORY',
        big: 'Sunday.',
        title: 'The best way to prepare for work is to plan the next holiday.',
        body:
          'Ritesh’s theory: booking a break is how people cope with the Monday blues. The proof: five Sundays in a row at the top of the booking charts at DanCenter and Belvilla holiday homes in Europe.',
        sourceIds: [SUNDAYS],
        tone: 'paper',
      },
      {
        type: 'quote',
        kicker: 'IN HIS WORDS',
        text: "I think I've figured out how people cope with the Monday blues.",
        sourceId: SUNDAYS,
        context: 'What follows is five Sundays, five for five.',
      },
      receipt(SUNDAYS, 'Europe’s five busiest booking days of 2026.'),
      share(
        'Book your next holiday on a Sunday.',
        'The five busiest booking days at DanCenter and Belvilla holiday homes in Europe were the first five Sundays of 2026.',
        [SUNDAYS],
      ),
    ],
  },

  /* ----------------------------- 21 · Germany ---------------------------- */
  {
    slug: 'germany',
    name: 'Germany',
    region: 'European holiday homes',
    country: 'Top source market',
    category: 'global',
    tag: 'Global briefing',
    pattern: 17,
    palette: PAL.terracotta,
    headline: { value: 'No. 1', label: 'Germany vs every other country combined — Germany won' },
    dek: 'Germany sent the most international guests to DanCenter and Belvilla holiday homes in Europe. Then Ritesh added up every other country in the world. Germany still won.',
    sourceIds: [GERMANY],
    slides: [
      {
        type: 'cover',
        eyebrow: 'GLOBAL BRIEFING · NO. 21',
        tagline: 'Germany vs the rest of the world. Germany won.',
        caption: 'The top source of international guests at Europe’s holiday homes — even against everyone else combined.',
        stamp: 'GERMANY · NO. 1',
      },
      {
        type: 'note',
        kicker: 'THE HEADLINE',
        big: 'Germany.',
        title: 'More international guests than every other country combined.',
        body:
          'Ritesh wanted to find out which country was sending the most international guests to DanCenter and Belvilla holiday homes in Europe. Germany won. “So I added up every other country in the world. Germany still won.”',
        sourceIds: [GERMANY],
        scope: 'country',
        tone: 'accent',
      },
      {
        type: 'quote',
        kicker: 'IN HIS WORDS',
        text: 'So I added up every other country in the world.\n\nGermany still won.',
        sourceId: GERMANY,
        context: 'After Germany topped international guests at Europe’s holiday homes.',
      },
      {
        type: 'note',
        kicker: 'THE TAKEAWAY',
        big: 'Annual leave, seriously.',
        title: 'Now that’s how you take your annual leave seriously.',
        body:
          'The US had the World Cup. The UK went looking for it. Germany, meanwhile, quietly sent more guests to Europe’s holiday homes than the rest of the world put together, according to Ritesh.',
        sourceIds: [GERMANY, UK_US, CANADA_MEXICO],
        tone: 'paper',
      },
      receipt(GERMANY, 'Germany vs every other country combined.'),
      share(
        'Germany takes annual leave seriously.',
        'Germany sent more international guests to DanCenter and Belvilla holiday homes than every other country combined, per Ritesh.',
        [GERMANY],
      ),
    ],
  },

  /* --------------------------- 22 · The Neighbours ----------------------- */
  {
    slug: 'the-neighbours',
    name: 'The Neighbours',
    region: 'World Cup month',
    country: 'US-bound visitors',
    category: 'global',
    tag: 'Global briefing',
    pattern: 17,
    palette: PAL.neighbour,
    headline: { value: '> half', label: 'of international visitors to the US in the final’s month came from Canada & Mexico' },
    dek: '48 teams. Three host countries. One World Cup. And more than half of all international visitors to the US in the final’s month came from just two neighbours.',
    sourceIds: [CANADA_MEXICO],
    slides: [
      {
        type: 'cover',
        eyebrow: 'GLOBAL BRIEFING · NO. 22',
        tagline: 'Even the world’s biggest football tournament was a neighbourhood affair.',
        caption: 'More than half of all international visitors to the US in the month of the final came from Canada and Mexico.',
        stamp: 'CANADA + MEXICO',
      },
      {
        type: 'stat',
        kicker: 'THE HEADLINE',
        value: 50,
        prefix: '>',
        suffix: '%',
        label: 'of international visitors to the US in the month of the World Cup final came from Canada and Mexico',
        detail:
          '“48 teams. Three host countries. One World Cup. And yet, in the month of the final, more than half of all international visitors to the US came from just two countries.”',
        footnote: FOOT,
        sourceIds: [CANADA_MEXICO],
        scope: 'country',
        tone: 'accent',
      },
      {
        type: 'quote',
        kicker: 'IN HIS WORDS',
        text: "Turns out, even the world's biggest football tournament was quite the neighbourhood affair!",
        sourceId: CANADA_MEXICO,
        context: 'On Canada and Mexico sending more than half of the US’s international visitors.',
      },
      receipt(CANADA_MEXICO, 'Canada and Mexico in the month of the World Cup final.'),
      share(
        'The World Cup was a neighbourhood affair.',
        'In the month of the final, more than half of all international visitors to the US came from Canada and Mexico, per Ritesh.',
        [CANADA_MEXICO],
      ),
    ],
  },

  /* ------------------------- 23 · Cupid vs Cricket ----------------------- */
  {
    slug: 'cupid-vs-cricket',
    name: 'Cupid vs Cricket',
    region: 'Feb 14–15',
    country: 'India',
    category: 'global',
    tag: 'Global briefing',
    pattern: 19,
    palette: PAL.navy,
    headline: { value: '+6%', label: 'more average daily app bookings than over Christmas' },
    dek: 'February 14 was Valentine’s Day. February 15 was India vs Pakistan. That weekend, average daily app bookings were 6% higher than over Christmas.',
    sourceIds: [CUPID],
    slides: [
      {
        type: 'cover',
        eyebrow: 'GLOBAL BRIEFING · NO. 23',
        tagline: 'Cupid and cricket vs Santa. Cupid and cricket won.',
        caption: 'Average daily app bookings on the Feb 14–15 weekend were 6% higher than over Christmas.',
        stamp: 'CUPID + CRICKET',
      },
      {
        type: 'stat',
        kicker: 'THE HEADLINE',
        value: 6,
        prefix: '+',
        suffix: '%',
        label: 'average daily app bookings vs Christmas',
        detail:
          '“February 14: Valentine’s Day. February 15: India vs Pakistan. Our average daily app bookings that weekend were 6% higher than over Christmas.”',
        footnote: FOOT,
        sourceIds: [CUPID],
        scope: 'global',
        tone: 'accent',
      },
      {
        type: 'note',
        kicker: 'THE WEEKEND',
        big: 'Cupid met cricket.',
        title: 'Valentine’s Day. Then India vs Pakistan. Then the bookings jumped.',
        body:
          'Ritesh’s comparison: average daily app bookings over that February 14–15 weekend were 6% higher than over Christmas. “Cupid and Cricket fans aside, even Santa had some serious competition.”',
        sourceIds: [CUPID],
        tone: 'paper',
      },
      {
        type: 'quote',
        kicker: 'IN HIS WORDS',
        text: 'Cupid and Cricket fans aside, even Santa had some serious competition.',
        sourceId: CUPID,
        context: 'February 14: Valentine’s Day. February 15: India vs Pakistan.',
      },
      receipt(CUPID, 'The Feb 14–15 weekend vs Christmas.'),
      share(
        'Valentine’s + India vs Pakistan > Christmas.',
        'Average daily app bookings that weekend were 6% higher than over Christmas, per Ritesh’s #Checkin2027 post.',
        [CUPID],
      ),
    ],
  },

  /* ---------------------------- 24 · The UK → US ------------------------- */
  {
    slug: 'the-uk-to-us',
    name: 'The UK → US',
    region: 'World Cup 2026',
    country: 'US host cities',
    category: 'global',
    tag: 'Global briefing',
    pattern: 17,
    palette: PAL.cobalt,
    headline: { value: '~1 in 5', label: 'US-bound World Cup flight bookings came from the UK' },
    dek: 'For years, the English have sung “It’s coming home.” Ahead of the World Cup, nearly one in five international flight bookings to US host cities came from the UK.',
    sourceIds: [UK_US],
    slides: [
      {
        type: 'cover',
        eyebrow: 'GLOBAL BRIEFING · NO. 24',
        tagline: '“It’s coming home” — this time by air.',
        caption: 'Nearly one in five international flight bookings to US host cities came from the UK.',
        stamp: 'UK → US · 1 IN 5',
      },
      {
        type: 'stat',
        kicker: 'THE HEADLINE',
        value: 1,
        prefix: '~',
        suffix: ' in 5',
        label: 'international flight bookings to US host cities came from the UK',
        detail:
          'Ahead of the World Cup, nearly one in five international flight bookings to US host cities came from the UK. “That’s some serious commitment to bringing it home!”',
        footnote: FOOT,
        sourceIds: [UK_US],
        scope: 'country',
        tone: 'accent',
      },
      {
        type: 'quote',
        kicker: 'IN HIS WORDS',
        text:
          'For years, the English have been singing “It\'s coming home.”\n\nThis World Cup, they decided to go looking for it instead.',
        sourceId: UK_US,
        context: 'Before the 1-in-5 flight booking stat.',
      },
      receipt(UK_US, 'UK flight bookings to US host cities.'),
      share(
        'They really went looking for it.',
        'Nearly 1 in 5 international flight bookings to US World Cup host cities came from the UK, per Ritesh.',
        [UK_US],
      ),
    ],
  },

  /* ---------------------------- 25 · Netherlands ------------------------- */
  {
    slug: 'netherlands',
    name: 'Netherlands',
    region: 'European holidays',
    country: 'American guests',
    category: 'global',
    tag: 'Global briefing',
    pattern: 17,
    palette: PAL.orange,
    headline: { value: 'Spain + Britain', label: 'both out-booked combined by the Netherlands' },
    dek: 'London, Barcelona or Amsterdam? Ritesh’s American guests answered with their bookings: the Netherlands beat Spain and Britain combined.',
    sourceIds: [NETHERLANDS],
    slides: [
      {
        type: 'cover',
        eyebrow: 'GLOBAL BRIEFING · NO. 25',
        tagline: 'London, Barcelona or Amsterdam? American guests picked Amsterdam.',
        caption: 'American guests booked more in the Netherlands than in Spain and Britain combined.',
        stamp: 'NETHERLANDS · WINS',
      },
      {
        type: 'note',
        kicker: 'THE HEADLINE',
        big: 'Netherlands.',
        title: 'More bookings from American guests than Spain and Britain combined.',
        body:
          '“If I asked you to plan a European holiday for an American friend, would you suggest London, Barcelona, or Amsterdam? Our American guests made more bookings in the Netherlands than in Spain and Britain combined.”',
        sourceIds: [NETHERLANDS],
        scope: 'country',
        tone: 'accent',
      },
      {
        type: 'quote',
        kicker: 'IN HIS WORDS',
        text: 'The Dutch are clearly doing something right.',
        sourceId: NETHERLANDS,
        context: 'After the Netherlands out-booked Spain and Britain combined with American guests.',
      },
      receipt(NETHERLANDS, 'American guests: Netherlands vs Spain + Britain.'),
      share(
        'Amsterdam over London and Barcelona.',
        'American guests booked more in the Netherlands than in Spain and Britain combined, per Ritesh’s #Checkin2027 thread.',
        [NETHERLANDS],
      ),
    ],
  },
];

export const CATEGORY_LABELS: Record<City['category'], string> = {
  india: 'India',
  world: 'Around the world',
  global: 'Global briefings',
};

export const CATEGORY_COPY: Record<'all' | City['category'], string> = {
  all: 'All stories',
  india: 'India',
  world: 'Around the world',
  global: 'Global briefings',
};

export const getCity = (slug: string | undefined): City | undefined =>
  CITIES.find((city) => city.slug === slug);

export const cityIndex = (slug: string): number =>
  CITIES.findIndex((city) => city.slug === slug);

export const cityPath = (city: City): string => `/c/${city.slug}`;
