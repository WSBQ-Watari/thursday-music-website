import albumNocturne from '../assets/artworks/album-nocturne.jpg';
import albumMonolith from '../assets/artworks/album-monolith.jpg';
import albumEclipse from '../assets/artworks/album-eclipse.jpg';
import albumVelvet from '../assets/artworks/album-velvet.jpg';

import homeScreenshot from '../assets/screenshots/Home.jpg';
import searchScreenshot from '../assets/screenshots/Search.jpg';
import nowPlayingScreenshot from '../assets/screenshots/Now playing.jpg';
import lyricsScreenshot from '../assets/screenshots/Lyrics.jpg';
import aboutScreenshot from '../assets/screenshots/About.jpg';
import queueScreenshot from '../assets/screenshots/Queue.jpg';
import settingsScreenshot from '../assets/screenshots/Settings.jpg';

export type FeatureStatus = 'implemented' | 'planned';

export type FeatureCategoryId =
  | 'music-player'
  | 'smart-playback'
  | 'music-discovery'
  | 'customization'
  | 'social-sharing'
  | 'library';

export interface DetailedFeatureItem {
  id: string;
  category: FeatureCategoryId;
  title: string;
  whatItDoes: string;
  listenerBenefit: string;
  technicalNote: string;
  status: FeatureStatus;
}

export interface FeatureCategoryGroup {
  id: FeatureCategoryId;
  code: string;
  title: string;
  accentColor: string;
  summary: string;
}

export type ShowcaseTabId =
  | 'home'
  | 'search'
  | 'now-playing'
  | 'lyrics'
  | 'about'
  | 'queue'
  | 'settings';

export interface ShowcaseScreenConfig {
  id: ShowcaseTabId;
  label: string;
  caption: string;
  /**
   * Supply an actual Thursday Music Android screenshot import or asset URL here.
   * When null, an illustrative UI preview is rendered with a transparent preview notice.
   */
  screenshotUrl: string | null;
}

export interface PreviewTrack {
  id: string;
  title: string;
  artist: string;
  album: string;
  durationLabel: string;
  accentColor: string;
  artwork: string;
  lyrics: string[];
}

export interface HowItWorksStep {
  step: string;
  id: string;
  title: string;
  summary: string;
  details: string[];
  accentColor: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const previewTracks: PreviewTrack[] = [
  {
    id: 'fluted-glass',
    title: 'Fluted Glass',
    artist: 'Kaelen Vance',
    album: 'Nocturne Architecture',
    durationLabel: '3:48',
    accentColor: '#7564FF',
    artwork: albumNocturne,
    lyrics: [
      'Light bends slowly through the dark hall',
      'Silver shadows resting on the wall',
      'Every frequency clear inside the room',
      'Quiet static turning into bloom',
    ],
  },
  {
    id: 'monolith',
    title: 'Monolith in Mist',
    artist: 'Soren & Hale',
    album: 'Quiet Structures',
    durationLabel: '4:14',
    accentColor: '#36D6C3',
    artwork: albumMonolith,
    lyrics: [
      'Stone and fog above the northern line',
      'Sub-bass drifting slow through silver pine',
      'Nothing hurried, nothing left to prove',
      'Only weight and motion in the groove',
    ],
  },
  {
    id: 'mercury-drift',
    title: 'Mercury Drift',
    artist: 'Nadia K.',
    album: 'Liquid Titanium',
    durationLabel: '3:26',
    accentColor: '#FF5C8A',
    artwork: albumEclipse,
    lyrics: [
      'Silver ribbons folding through the night',
      'Weightless pulse suspended in the light',
      'Crossfade seamless from the beat before',
      'Reflections sliding softly cross the floor',
    ],
  },
  {
    id: 'after-rain',
    title: 'After the Rain',
    artist: 'Milo Reyes',
    album: 'Late Street Lights',
    durationLabel: '4:01',
    accentColor: '#FFB347',
    artwork: albumVelvet,
    lyrics: [
      'Headlights scatter silver on the street',
      'Raindrops keeping time beneath our feet',
      'Windows fogged in amber and in grey',
      'Let the final chorus drift away',
    ],
  },
];

export const featureCategories: FeatureCategoryGroup[] = [
  {
    id: 'music-player',
    code: 'A',
    title: 'Music Player',
    accentColor: '#7564FF',
    summary:
      'High-contrast dark Now Playing workspace driven by album artwork, queue state, and responsive transport hardware.',
  },
  {
    id: 'smart-playback',
    code: 'B',
    title: 'Smart Playback',
    accentColor: '#36D6C3',
    summary:
      'Audio transition architecture engineered to eliminate jarring gaps and match your listening flow.',
  },
  {
    id: 'music-discovery',
    code: 'C',
    title: 'Music Discovery',
    accentColor: '#FFB347',
    summary:
      'Direct search, mood taxonomy, and contextual recommendations surfaced without algorithmic noise.',
  },
  {
    id: 'customization',
    code: 'D',
    title: 'Customization',
    accentColor: '#FF5C8A',
    summary:
      'Granular visual and tactile tuning across Liquid Glass depth, animation pacing, and haptic feedback.',
  },
  {
    id: 'social-sharing',
    code: 'E',
    title: 'Social Sharing',
    accentColor: '#7564FF',
    summary:
      'Artwork-first share cards formatted cleanly for messaging apps, stories, and Snapchat.',
  },
  {
    id: 'library',
    code: 'F',
    title: 'Library',
    accentColor: '#36D6C3',
    summary:
      'Structured collections for saved tracks, playlists, listening history, and offline caches.',
  },
];

export const detailedFeatures: DetailedFeatureItem[] = [
  // A. MUSIC PLAYER
  {
    id: 'dynamic-artwork',
    category: 'music-player',
    title: 'Dynamic Album Artwork',
    whatItDoes:
      'Extracts dominant tones from the active album cover to tint ambient layers, border highlights, and player backdrops.',
    listenerBenefit:
      'Every song establishes a distinct atmosphere without altering core navigation legibility.',
    technicalNote: 'Adaptive palette sampling applied to translucent dark container glows.',
    status: 'implemented',
  },
  {
    id: 'now-playing-interface',
    category: 'music-player',
    title: 'Now Playing Interface',
    whatItDoes:
      'Presents cover artwork, scrubber position, active metadata, and one-thumb playback controls in a single view.',
    listenerBenefit:
      'Reduces visual clutter so track progress and primary actions stay effortless during daily use.',
    technicalNote: 'Unified obsidian card canvas with translucent floating transport dock.',
    status: 'implemented',
  },
  {
    id: 'queue-management',
    category: 'music-player',
    title: 'Queue Management',
    whatItDoes:
      'Lists active, queued, and recently played tracks with inline ordering controls and transition previews.',
    listenerBenefit:
      'Lets listeners reshape the upcoming session mid-track without interrupting playback.',
    technicalNote: 'Live queue state synced with Automix transition points.',
    status: 'implemented',
  },
  {
    id: 'playback-controls',
    category: 'music-player',
    title: 'Playback Controls',
    whatItDoes:
      'Provides play/pause, previous/next track stepping, seek scrubbing, shuffle, and repeat controls.',
    listenerBenefit:
      'Predictable, high-contrast transport targets respond reliably with clear pressed-state feedback.',
    technicalNote: 'Hardware-inspired tactile geometry paired with Android media session hooks.',
    status: 'implemented',
  },
  {
    id: 'synchronized-lyrics',
    category: 'music-player',
    title: 'Synchronized Lyrics',
    whatItDoes:
      'Displays time-aligned lyric lines synced to playback position with active-line focus and dim context lines.',
    listenerBenefit:
      'Follow verses effortlessly without losing your place or scrolling manually.',
    technicalNote: 'Supports LRC-style timecode offsets when lyric metadata is present.',
    status: 'implemented',
  },
  {
    id: 'player-layout-options',
    category: 'music-player',
    title: 'Player Customization',
    whatItDoes:
      'Switches between standard framed artwork player and full-bleed Apple-style translucent player presentation.',
    listenerBenefit:
      'Adapts screen density between artwork immersion and compact control clarity.',
    technicalNote: 'Shared playback controller backing interchangeable player surface layouts.',
    status: 'implemented',
  },

  // B. SMART PLAYBACK
  {
    id: 'automix',
    category: 'smart-playback',
    title: 'Automix',
    whatItDoes:
      'Analyses consecutive queued tracks to coordinate smoother tempo-aware and energy-matched song transitions.',
    listenerBenefit:
      'Maintains session momentum so playlists feel curated and continuous.',
    technicalNote: 'Configurable transition toggle inside playback controls and settings.',
    status: 'implemented',
  },
  {
    id: 'crossfade',
    category: 'smart-playback',
    title: 'Adjustable Crossfade',
    whatItDoes:
      'Gradually attenuates the outgoing track while fading in the next song over a configurable overlap window.',
    listenerBenefit:
      'Eliminates awkward silence gaps between studio recordings and ambient tracks.',
    technicalNote: 'Rotary/slider overlap control (0s–12s transition envelope).',
    status: 'implemented',
  },
  {
    id: 'playback-transitions',
    category: 'smart-playback',
    title: 'Playback Transitions',
    whatItDoes:
      'Pairs audio fades with coordinated artwork cross-dissolves and progress reset animations.',
    listenerBenefit:
      'Audio and interface state move in lockstep when advancing or skipping tracks.',
    technicalNote: 'Synchronized state machine across audio engine and UI transition controller.',
    status: 'implemented',
  },
  {
    id: 'audio-settings',
    category: 'smart-playback',
    title: 'Audio Settings & Output Control',
    whatItDoes:
      'Centralizes transition timing, gapless behavior, and headphone/Bluetooth playback preferences.',
    listenerBenefit:
      'Consistent listening behavior across wired headphones, wireless buds, and speakers.',
    technicalNote: 'Dedicated audio configuration group inside the Settings screen.',
    status: 'planned',
  },
  {
    id: 'smooth-interactions',
    category: 'smart-playback',
    title: 'Smooth Scrubbing & Gestures',
    whatItDoes:
      'Translates drag gestures on the seek bar, queue handles, and rotary controls into low-latency updates.',
    listenerBenefit:
      'Scrubbing long mixes or rearranging queue order feels precise rather than jumpy.',
    technicalNote: 'Hardware-accelerated transforms with reduced-motion fallback support.',
    status: 'implemented',
  },

  // C. MUSIC DISCOVERY
  {
    id: 'recommendations',
    category: 'music-discovery',
    title: 'Smart Recommendations',
    whatItDoes:
      'Surfaces relevant tracks and tailored listening picks inside your Home feed based on recent sessions.',
    listenerBenefit:
      'Discover fitting tracks quickly without sifting through crowded promotional banners.',
    technicalNote: 'Contextual suggestion shelf integrated into the Home tab.',
    status: 'implemented',
  },
  {
    id: 'instant-search',
    category: 'music-discovery',
    title: 'Recessed Search',
    whatItDoes:
      'Queries songs, artists, albums, and tags from a dedicated recessed search input field.',
    listenerBenefit:
      'Jump directly to a specific song or artist within seconds from any listening state.',
    technicalNote: 'Grouped result rows displaying artwork thumbnails and track duration.',
    status: 'implemented',
  },
  {
    id: 'explore-feed',
    category: 'music-discovery',
    title: 'Explore View',
    whatItDoes:
      'Organizes fresh selections, themed mixes, and editorial listening prompts outside your saved library.',
    listenerBenefit:
      'Provides a focused destination for finding new artists when you want something unfamiliar.',
    technicalNote: 'Curated multi-card shelves designed for portrait browsing.',
    status: 'planned',
  },
  {
    id: 'music-categories',
    category: 'music-discovery',
    title: 'Music Categories & Moods',
    whatItDoes:
      'Groups tracks and discovery streams by genre and sonic atmosphere such as Ambient, Electronic, Indie, or Late Night.',
    listenerBenefit:
      'Filter immediately by how you want the room to sound right now.',
    technicalNote: 'Tactile pill selectors directly below the search bar.',
    status: 'implemented',
  },
  {
    id: 'personalized-suggestions',
    category: 'music-discovery',
    title: 'Personalized Suggestions',
    whatItDoes:
      'Highlights "Made for You" mixes and continuation tracks ready to append directly to your active queue.',
    listenerBenefit:
      'Keeps listening going once a selected album or short playlist finishes.',
    technicalNote: 'Queue-ready continuation cards on Home and end-of-queue views.',
    status: 'planned',
  },

  // D. CUSTOMIZATION
  {
    id: 'liquid-glass-ui',
    category: 'customization',
    title: 'Liquid Glass Interface',
    whatItDoes:
      'Renders translucent floating control bars and overlays with frosted blur and subtle edge specular highlights.',
    listenerBenefit:
      'Controls stay legible over vivid album covers while keeping visual depth.',
    technicalNote: 'Layered backdrop-blur pipeline with adjustable surface opacity.',
    status: 'implemented',
  },
  {
    id: 'theme-options',
    category: 'customization',
    title: 'Theme & Contrast Options',
    whatItDoes:
      'Provides a unified Obsidian & Void dark canvas engineered for OLED contrast, with optional accent highlighting.',
    listenerBenefit:
      'Reduces eye strain during evening listening while preserving crisp typography.',
    technicalNote: 'Unified dark token architecture (light appearance evaluation planned).',
    status: 'implemented',
  },
  {
    id: 'animation-preferences',
    category: 'customization',
    title: 'Animation Preferences',
    whatItDoes:
      'Lets users choose between Expressive transitions, Balanced motion, or Reduced motion.',
    listenerBenefit:
      'Adapts smoothly to personal comfort, battery goals, and older Android devices.',
    technicalNote: 'Respects Android system Animator/Reduce Motion flags alongside in-app toggle.',
    status: 'implemented',
  },
  {
    id: 'haptic-feedback',
    category: 'customization',
    title: 'Haptic Feedback',
    whatItDoes:
      'Triggers subtle physical vibration ticks when toggling playback switches, adjusting crossfade, or reordering queues.',
    listenerBenefit:
      'Gives tactile confirmation without needing to look closely at every tap.',
    technicalNote: 'Android HapticFeedbackConstants integration with global disable toggle.',
    status: 'implemented',
  },
  {
    id: 'interface-appearance',
    category: 'customization',
    title: 'Interface Appearance Tuning',
    whatItDoes:
      'Configures transparency intensity, album art corner radius, and dynamic backdrop glow strength.',
    listenerBenefit:
      'Personalizes visual density without breaking the core layout grammar.',
    technicalNote: 'Live-preview settings state stored locally on device.',
    status: 'planned',
  },
  {
    id: 'player-style-customization',
    category: 'customization',
    title: 'Player Surface Presets',
    whatItDoes:
      'Selects between Liquid Glass Player, Tactile Deck, and Minimal Artwork Focus inside player preferences.',
    listenerBenefit:
      'Tailors the Now Playing screen to match how much metadata you want visible.',
    technicalNote: 'Preset layout tokens applied dynamically to the Now Playing container.',
    status: 'implemented',
  },

  // E. SOCIAL SHARING
  {
    id: 'music-sharing',
    category: 'social-sharing',
    title: 'Direct Music Sharing',
    whatItDoes:
      'Exposes a fast share action directly inside Now Playing to send the active track or album link.',
    listenerBenefit:
      'Send what you are listening to in two taps without leaving the player.',
    technicalNote: 'Invokes Android native share sheet with structured track metadata.',
    status: 'implemented',
  },
  {
    id: 'custom-share-cards',
    category: 'social-sharing',
    title: 'Custom Share Cards',
    whatItDoes:
      'Generates frosted Liquid Glass track cards pairing high-resolution cover art with artist and title typography.',
    listenerBenefit:
      'Shared posts look intentional and clean rather than raw unformatted text URLs.',
    technicalNote: 'Off-screen card composition rendered cleanly over adaptive background gradient.',
    status: 'implemented',
  },
  {
    id: 'story-style-artwork',
    category: 'social-sharing',
    title: 'Story-Style Artwork Framing',
    whatItDoes:
      'Formats vertical 9:16 artwork cards with optional lyric snippet overlays ready for story feeds.',
    listenerBenefit:
      'No manual cropping or third-party design apps required to share a favorite verse.',
    technicalNote: 'Vertical template aspect framing with automatic color contrast balancing.',
    status: 'planned',
  },
  {
    id: 'snapchat-integration',
    category: 'social-sharing',
    title: 'Snapchat Sharing Integration',
    whatItDoes:
      'Prepares translucent Snap-style sticker/card assets compatible with Snapchat sharing flows.',
    listenerBenefit:
      'Drop clean album cards and track titles directly onto Snaps seamlessly.',
    technicalNote: 'Formatted card export targeting Android intent filters for Snap sharing.',
    status: 'implemented',
  },

  // F. LIBRARY
  {
    id: 'saved-music',
    category: 'library',
    title: 'Saved Music & Favorites',
    whatItDoes:
      'Organizes liked songs, saved albums, and locally cached tracks for reliable offline listening.',
    listenerBenefit:
      'Keep core rotation music immediately accessible even without an active connection.',
    technicalNote: 'Fast local index grouped by Favorites, Offline, Albums, and Artists.',
    status: 'implemented',
  },
  {
    id: 'playlists',
    category: 'library',
    title: 'Playlists',
    whatItDoes:
      'Create, name, reorder, and launch custom track collections right from the Library tab.',
    listenerBenefit:
      'Build purpose-built sessions for deep focus, commuting, or late-night listening.',
    technicalNote: 'Supports bulk queue append and direct shuffle playback.',
    status: 'implemented',
  },
  {
    id: 'listening-history',
    category: 'library',
    title: 'Listening History',
    whatItDoes:
      'Maintains a chronological trail of recently played songs and albums on your device.',
    listenerBenefit:
      'Easily recover a track you heard earlier without hunting through search again.',
    technicalNote: 'Locally stored playback log indexed by timestamp.',
    status: 'planned',
  },
  {
    id: 'library-organization',
    category: 'library',
    title: 'Queue & Library Organization',
    whatItDoes:
      'Connects Library collections directly with smart queue insertion ("Play Next" / "Add to Queue").',
    listenerBenefit:
      'Move effortlessly from browsing saved playlists to staging hours of continuous playback.',
    technicalNote: 'Context action menu shared across Library rows and Queue view.',
    status: 'implemented',
  },
];

export const howItWorksSteps: HowItWorksStep[] = [
  {
    step: '01',
    id: 'finding-music',
    title: 'Finding Music',
    summary:
      'Start in Home for personalized recommendations or open Search with recessed genre & mood pills.',
    details: [
      'Instant keyword matching across tracks, artists, and albums',
      'Mood & genre pills inside Search',
      'Recently played and curated picks on Home',
    ],
    accentColor: '#36D6C3',
  },
  {
    step: '02',
    id: 'playing-music',
    title: 'Playing Music',
    summary:
      'Open Now Playing to enter an adaptive dark canvas lit by the active album cover and Liquid Glass transport bar.',
    details: [
      'Dynamic ambient glow sampled from cover art',
      'Real-time synchronized Lyrics view',
      'Automix & adjustable Crossfade between tracks',
    ],
    accentColor: '#7564FF',
  },
  {
    step: '03',
    id: 'managing-queue',
    title: 'Managing the Queue',
    summary:
      'Inspect Up Next tracks, drag items into a new order, or stage songs from Library with Play Next.',
    details: [
      'See active Automix overlap duration per transition',
      'Reorder upcoming songs without interrupting audio',
      'Save queued sessions directly into Playlists',
    ],
    accentColor: '#FFB347',
  },
  {
    step: '04',
    id: 'customizing-player',
    title: 'Customizing the Player',
    summary:
      'Dial Liquid Glass translucency, animation intensity, haptic ticks, and player preset layouts in Settings.',
    details: [
      'Choose Liquid Glass, Tactile Deck, or Artwork Focus layout',
      'Select Expressive, Balanced, or Reduced motion speed',
      'Toggle tactile haptic confirmation per control',
    ],
    accentColor: '#FF5C8A',
  },
  {
    step: '05',
    id: 'sharing-music',
    title: 'Sharing Music',
    summary:
      'Tap Share in Now Playing to generate a translucent Snap-ready track card or invoke the Android share sheet.',
    details: [
      'Clean square or story framing with album cover',
      'Track title, artist credit, and brand badge',
      'Snapchat and native messaging app integration',
    ],
    accentColor: '#36D6C3',
  },
];

export const siteConfig = {
  brandName: 'Thursday Music',
  parentBrand: 'Thursday AI',
  creatorName: 'Parv Gaur',
  officialSiteUrl: 'https://thursdaymusic.vercel.app',
  heroHeading: 'Your music. Your wave.',
  heroDescription:
    'Ad-free playback. Upgraded clarity. From your pocket to your desktop — a clean Liquid Glass player built so you just vibe to the music.',
  links: {
    contactEmail: 'wsbqwatari@gmail.com',
    instagramUrl: 'https://www.instagram.com/thursday.ai',
    instagramHandle: '@thursday.ai',
    whatsappNumber: '9311371527',
    whatsappDisplay: '+91 9311371527',
    whatsappUrl: 'https://wa.me/919311371527?text=Hi%20Parv%20%2F%20Thursday%20AI%2C%20I%20have%20a%20query%20about%20Thursday%20Music',
    buyMeAChaiUrl: 'https://buymeachai.ezee.li/Parvv',
    buyMeAChaiHandle: 'buymeachai.ezee.li/Parvv',
    githubUrl: 'https://github.com/WSBQ-Watari/THURSDAY-MUSIC-1.3v',
    githubHandle: 'THURSDAY-MUSIC-1.3v',
    desktopSiteUrl: 'https://desktop-thursdaymusic.vercel.app',
    issueTrackerUrl: null as string | null,
  },
  navItems: [
    { label: 'Features', href: '#features' },
    { label: 'Android', href: '#experience' },
    { label: 'Desktop', href: '#desktop' },
    { label: 'Support', href: '#support' },
    { label: 'FAQ', href: '#faq' },
  ],
  showcaseScreens: [
    {
      id: 'home',
      label: 'Home',
      caption: 'Your daily rotation, smart mixes, and quick picks without the clutter.',
      screenshotUrl: homeScreenshot,
    },
    {
      id: 'search',
      label: 'Search',
      caption: 'Instant search across songs, genres, and moods in one clean tap.',
      screenshotUrl: searchScreenshot,
    },
    {
      id: 'now-playing',
      label: 'Now Playing',
      caption: 'Edge-to-edge album artwork with crisp playback and tactile audio controls.',
      screenshotUrl: nowPlayingScreenshot,
    },
    {
      id: 'lyrics',
      label: 'Lyrics',
      caption: 'Real-time synchronized lyrics kept bold and legible right in the center.',
      screenshotUrl: lyricsScreenshot,
    },
    {
      id: 'about',
      label: 'About',
      caption: 'Clean build details, version info, and Thursday AI attribution.',
      screenshotUrl: aboutScreenshot,
    },
    {
      id: 'queue',
      label: 'Queue',
      caption: 'Reorder upcoming tracks cleanly with smooth crossfade transitions.',
      screenshotUrl: queueScreenshot,
    },
    {
      id: 'settings',
      label: 'Settings',
      caption: 'Customize themes, audio quality, glass depth, and tactile feedback.',
      screenshotUrl: settingsScreenshot,
    },
  ] as ShowcaseScreenConfig[],
};

export function getFaqItems(minAndroidVersion: string | null): FAQItem[] {
  return [
    {
      id: 'what-is-thursday',
      question: 'What is Thursday Music?',
      answer:
        'Thursday Music is an independent music app created by Parv Gaur under Thursday AI — built for Android and PC with upgraded audio quality, live synced lyrics, and zero ads.',
    },
    {
      id: 'how-download',
      question: 'Which Android APK should I download (v1.3.3 vs v1.3.1)?',
      answer:
        'For newer phones running Android 10–18 / Latest (arm64), choose Thursday Music v1.3.3 (72.8 MB, Build 177). For older 32-bit phones running Android 7, 8, 9, or older 32-bit Android 10, choose the lighter v1.3.1 build (40.7 MB). Both are available directly in the Download section.',
    },
    {
      id: 'android-versions',
      question: 'Which devices are supported?',
      answer: minAndroidVersion
        ? `Supported Android ranges: ${minAndroidVersion}. Native Desktop builds are also available for Windows, macOS, and Linux.`
        : 'Newer Android 10–18 / Latest (arm64) phones use v1.3.3 (minSdk 26 / Android 8.0+), and older 32-bit Android 7–9/10 phones use v1.3.1, alongside our Desktop release.',
    },
    {
      id: 'account-required',
      question: 'Do I need an account or subscription?',
      answer:
        'No account, login wall, or subscription fee is required to download Thursday Music from this website.',
    },
    {
      id: 'playback-features',
      question: 'What changed in v1.3.3?',
      answer:
        'Version 1.3.3 brings JioSaavn AAC 320 kbps & Monochrome lossless FLAC defaults, DJ Automix crossfade curves, fixed Shazam recognition, 17 synced lyrics providers with romanization, Apple Music Inspired player with Liquid Glass floating bar, real-time music haptics, an in-app updater, and a separate v1.3.1 32-bit build for older phones.',
    },
    {
      id: 'report-bugs',
      question: 'How can I contact the developer or report bugs?',
      answer:
        'Reach developer Parv Gaur directly on WhatsApp (+91 9311371527 — chat only), Instagram (@thursday.ai), or email wsbqwatari@gmail.com.',
    },
  ];
}
