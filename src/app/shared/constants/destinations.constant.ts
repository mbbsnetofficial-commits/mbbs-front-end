/**
 * Canonical list and metadata of MBBS.NET destination countries displayed across headers,
 * navigation dropdowns, and destination showcases on the site.
 */

export interface DestinationCountryMeta {
  readonly name: string;
  readonly shortName: string;
  readonly slug: string;
  readonly flag: string;
  readonly primaryColor: string;
  readonly accentColor: string;
  readonly lightBg: string;
  readonly borderLight: string;
  readonly tag?: string;
}

export const MBBS_DESTINATIONS_META: readonly DestinationCountryMeta[] = [
  {
    name: 'Australia',
    shortName: 'Australia',
    slug: 'australia',
    flag: '🇦🇺',
    primaryColor: '#0A3161', // Australian Deep Navy
    accentColor: '#D4AF37', // Australian Gold
    lightBg: '#EBF3FC',
    borderLight: 'rgba(10, 49, 97, 0.25)',
    tag: 'Group of Eight',
  },
  {
    name: 'Austria',
    shortName: 'Austria',
    slug: 'austria',
    flag: '🇦🇹',
    primaryColor: '#C9182B', // Austrian Imperial Crimson
    accentColor: '#DC2626',
    lightBg: '#FEE2E2',
    borderLight: 'rgba(201, 24, 43, 0.25)',
    tag: 'EU Schengen',
  },
  {
    name: 'Bulgaria',
    shortName: 'Bulgaria',
    slug: 'bulgaria',
    flag: '🇧🇬',
    primaryColor: '#00845A', // Bulgarian Pine Emerald
    accentColor: '#10B981',
    lightBg: '#DCFCE7',
    borderLight: 'rgba(0, 132, 90, 0.25)',
    tag: 'Affordable EU',
  },
  {
    name: 'Caribbean',
    shortName: 'Caribbean',
    slug: 'caribbean',
    flag: '🏝️',
    primaryColor: '#0891B2', // Caribbean Cyan / Turquoise
    accentColor: '#F59E0B',
    lightBg: '#ECFEFF',
    borderLight: 'rgba(8, 145, 178, 0.25)',
    tag: 'US Residency Match',
  },
  {
    name: 'Croatia',
    shortName: 'Croatia',
    slug: 'croatia',
    flag: '🇭🇷',
    primaryColor: '#4338CA', // Adriatic Indigo
    accentColor: '#EF4444',
    lightBg: '#EEF2FF',
    borderLight: 'rgba(67, 56, 202, 0.25)',
    tag: 'English Track',
  },
  {
    name: 'Cyprus',
    shortName: 'Cyprus',
    slug: 'cyprus',
    flag: '🇨🇾',
    primaryColor: '#D97706', // Cypriot Copper Amber
    accentColor: '#4D7C0F',
    lightBg: '#FEF3C7',
    borderLight: 'rgba(217, 119, 6, 0.25)',
    tag: 'Global Pathways',
  },
  {
    name: 'Czech Republic',
    shortName: 'Czech Republic',
    slug: 'czech-republic',
    flag: '🇨🇿',
    primaryColor: '#2563EB', // Bohemian Royal Blue
    accentColor: '#DC2626',
    lightBg: '#DBEAFE',
    borderLight: 'rgba(37, 99, 235, 0.25)',
    tag: 'Charles University',
  },
  {
    name: 'Estonia',
    shortName: 'Estonia',
    slug: 'estonia',
    flag: '🇪🇪',
    primaryColor: '#0284C7', // Nordic Cornflower Blue
    accentColor: '#334155',
    lightBg: '#E0F2FE',
    borderLight: 'rgba(2, 132, 199, 0.25)',
    tag: 'University of Tartu',
  },
  {
    name: 'Greece',
    shortName: 'Greece',
    slug: 'greece',
    flag: '🇬🇷',
    primaryColor: '#0D5EAF', // Aegean Cobalt Blue
    accentColor: '#38BDF8',
    lightBg: '#E0F2FE',
    borderLight: 'rgba(13, 94, 175, 0.25)',
    tag: 'Cradle of Medicine',
  },
  {
    name: 'Hungary',
    shortName: 'Hungary',
    slug: 'hungary',
    flag: '🇭🇺',
    primaryColor: '#2D6A4F', // Hungarian Meadow Deep Green
    accentColor: '#DC2626',
    lightBg: '#E8F5E9',
    borderLight: 'rgba(45, 106, 79, 0.25)',
    tag: 'Semmelweis & Debrecen',
  },
  {
    name: 'Ireland',
    shortName: 'Ireland',
    slug: 'ireland',
    flag: '🇮🇪',
    primaryColor: '#15803D', // Celtic Shamrock Green
    accentColor: '#EA580C',
    lightBg: '#DCFCE7',
    borderLight: 'rgba(21, 128, 61, 0.25)',
    tag: 'RCSI & Trinity',
  },
  {
    name: 'Latvia',
    shortName: 'Latvia',
    slug: 'latvia',
    flag: '🇱🇻',
    primaryColor: '#881337', // Latvian Carmine Maroon
    accentColor: '#BE123C',
    lightBg: '#FFE4E6',
    borderLight: 'rgba(136, 19, 55, 0.25)',
    tag: 'Riga Stradins',
  },
  {
    name: 'Lithuania',
    shortName: 'Lithuania',
    slug: 'lithuania',
    flag: '🇱🇹',
    primaryColor: '#B45309', // Baltic Amber Gold
    accentColor: '#047857',
    lightBg: '#FEF9C3',
    borderLight: 'rgba(180, 83, 9, 0.25)',
    tag: 'LSMU & Vilnius',
  },
  {
    name: 'Malaysia',
    shortName: 'Malaysia',
    slug: 'malaysia',
    flag: '🇲🇾',
    primaryColor: '#312E81', // Federal Midnight Blue
    accentColor: '#EAB308',
    lightBg: '#EFF6FF',
    borderLight: 'rgba(49, 46, 129, 0.25)',
    tag: 'UK Branch Campuses',
  },
  {
    name: 'Malta',
    shortName: 'Malta',
    slug: 'malta',
    flag: '🇲🇹',
    primaryColor: '#BE123C', // Maltese Cross Crimson
    accentColor: '#475569',
    lightBg: '#FEE2E2',
    borderLight: 'rgba(190, 18, 60, 0.25)',
    tag: 'QMUL Malta MBBS',
  },
  {
    name: 'New Zealand',
    shortName: 'New Zealand',
    slug: 'new-zealand',
    flag: '🇳🇿',
    primaryColor: '#0F172A', // All Black / Midnight Slate
    accentColor: '#38BDF8',
    lightBg: '#F1F5F9',
    borderLight: 'rgba(15, 23, 42, 0.25)',
    tag: 'Auckland & Otago',
  },
  {
    name: 'Poland',
    shortName: 'Poland',
    slug: 'poland',
    flag: '🇵🇱',
    primaryColor: '#E11D48', // Polish Amaranth Rose
    accentColor: '#FB7185',
    lightBg: '#FFF1F2',
    borderLight: 'rgba(225, 29, 72, 0.25)',
    tag: 'High Licensing Rate',
  },
  {
    name: 'Romania',
    shortName: 'Romania',
    slug: 'romania',
    flag: '🇷🇴',
    primaryColor: '#1D4ED8', // Carpathian Cobalt Blue
    accentColor: '#EAB308',
    lightBg: '#DBEAFE',
    borderLight: 'rgba(29, 78, 216, 0.25)',
    tag: 'Cluj-Napoca & Iasi',
  },
  {
    name: 'Slovakia',
    shortName: 'Slovakia',
    slug: 'slovakia',
    flag: '🇸🇰',
    primaryColor: '#0369A1', // High Tatras Mountain Blue
    accentColor: '#EF4444',
    lightBg: '#E0F2FE',
    borderLight: 'rgba(3, 105, 161, 0.25)',
    tag: 'Comenius University',
  },
  {
    name: 'UK',
    shortName: 'UK',
    slug: 'uk',
    flag: '🇬🇧',
    primaryColor: '#1E3A8A', // Royal Navy Blue
    accentColor: '#DC2626',
    lightBg: '#DBEAFE',
    borderLight: 'rgba(30, 58, 138, 0.25)',
    tag: 'Russell Group',
  },
] as const;

export const MBBS_DESTINATION_COUNTRIES: readonly string[] = MBBS_DESTINATIONS_META.map(
  (m) => m.name
);

export function getCountrySlug(country: string): string {
  if (!country) return '';
  const c = country.trim().toLowerCase();
  if (c === 'uk' || c === 'united kingdom') return 'uk';
  if (c === 'czech republic') return 'czech-republic';
  if (c === 'new zealand') return 'new-zealand';
  return c.replace(/\s+/g, '-');
}

export function getCountryFromSlug(slug: string): string {
  if (!slug) return 'UK';
  const clean = slug.toLowerCase().replace(/^study-in-/, '').trim();
  const found = MBBS_DESTINATIONS_META.find(
    (m) => m.slug === clean || m.name.toLowerCase() === clean
  );
  if (found) return found.name;
  if (clean === 'czech') return 'Czech Republic';
  if (clean === 'united-kingdom') return 'UK';
  return 'UK';
}

export function getCountryMeta(countryOrSlug: string): DestinationCountryMeta {
  if (!countryOrSlug) return MBBS_DESTINATIONS_META[MBBS_DESTINATIONS_META.length - 1]; // Default UK
  const clean = countryOrSlug.trim().toLowerCase().replace(/^study-in-/, '');
  const found = MBBS_DESTINATIONS_META.find(
    (m) =>
      m.name.toLowerCase() === clean ||
      m.shortName.toLowerCase() === clean ||
      m.slug === clean
  );
  if (found) return found;
  if (clean === 'united kingdom' || clean === 'united-kingdom') {
    return MBBS_DESTINATIONS_META.find((m) => m.slug === 'uk') || MBBS_DESTINATIONS_META[19];
  }
  if (clean === 'czech') {
    return MBBS_DESTINATIONS_META.find((m) => m.slug === 'czech-republic') || MBBS_DESTINATIONS_META[6];
  }
  return MBBS_DESTINATIONS_META[19]; // Default UK
}
