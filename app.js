const REPO_OWNER = 'turbodog111';
const REPO_NAME = 'vp';
const COLLECTIONS = [
  { id: 'secular', label: 'Secular', folder: 'songs' },
  { id: 'christian', label: 'Christian', folder: 'songs/christian' }
];
const COLLECTION_ORDER = new Map(COLLECTIONS.map((collection, index) => [collection.id, index]));
const DEFAULT_PLAYLISTS = {
  'Three Musketeers': [
    'songs/MIMI feat. Kasane Teto SV - Trick Heart.m4a',
    'songs/MIMI feat. Kasane Teto SV - Magic Maid.m4a',
    'songs/MIMI - Encore Dance (Japanese).m4a',
  ],
};
const RETIRED_DEFAULT_PLAYLISTS = ['Secular 12', 'Hybrid 12', 'IN THE ROOM!'];
const DEFAULT_PLAYLISTS_VERSION = 'three-musketeers-v1';
const PLAYLIST_ORDER_STORAGE_KEY = 'vp_playlist_order_v1';
const PLAYLIST_COLLAPSED_STORAGE_KEY = 'vp_playlist_collapsed_v1';
const DELETED_DEFAULTS_STORAGE_KEY = 'vp_deleted_default_playlists_v1';
const PDOOM_AUDIO_PATH = 'songs/Pleometric - Im Upping My Pdoom.m4a';
const PBLOOM_AUDIO_PATH = 'songs/PuppyPriestess - Upping My Pbloom (Extended Edition).m4a';
const HIT_BREAKS_AUDIO_PATH = 'songs/A Flock of Altruists - Hit The Breaks Except For Me.m4a';
const REFERENCE_VIDEO_TRACKS = {
  [PDOOM_AUDIO_PATH]: {
    url: './songs/videos/Pleometric%20-%20Im%20Upping%20My%20Pdoom.mp4',
    title: "I'm Upping My P(doom)"
  },
  [PBLOOM_AUDIO_PATH]: {
    url: './songs/videos/PuppyPriestess%20-%20Upping%20My%20Pbloom%20(Extended%20Edition).mp4',
    title: 'Upping My P(bloom) (Extended Edition)'
  },
  [HIT_BREAKS_AUDIO_PATH]: {
    url: './songs/videos/A%20Flock%20of%20Altruists%20-%20Hit%20The%20Breaks%20Except%20For%20Me.mp4',
    title: 'Hit The Breaks Except For Me'
  },
  'songs/hiroki. feat. Kasane Teto & Hatsune Miku - My Way, So What!.m4a': {
    url: './songs/videos/hiroki.%20-%20My%20Way%2C%20So%20What!.mp4',
    title: 'My Way, So What!'
  },
  'songs/christian/Cory Asbury - Outsing the Angels.m4a': {
    url: 'https://github.com/turbodog111/vp/releases/download/christian-media-20261129/outsing-the-angels.mp4',
    title: 'Outsing the Angels'
  }
};

const SUPPORTED_LYRIC_TRACKS = {
  'songs/mimi feat. hatsune miku & kafu - kuu ni naru': {
    dataUrl: './songs/lyrics/kuu-ni-naru.json', scene: 'parallel-lyrics',
    visualTheme: 'kuu-ni-naru', variant: 'jp', lyricTitle: 'KUU NI NARU', hideSection: true
  },
  'songs/okosama lunch - kuu ni naru': {
    dataUrl: './songs/lyrics/kuu-ni-naru-okosama.json', scene: 'parallel-lyrics',
    visualTheme: 'kuu-ni-naru', variant: 'jp', lyricTitle: 'KUU NI NARU', hideSection: true
  },
  'songs/okosama lunch - magic maid': {
    dataUrl: './songs/lyrics/magic-maid-okosama.json', scene: 'parallel-lyrics',
    visualTheme: 'magic-maid', language: 'ja', lyricTitle: 'MAGIC MAID', hideSection: true,
    timelineOffset: 1.72, timelineScale: 1
  },
  'songs/shirakami fubuki feat. kurokami fubuki - override': {
    dataUrl: './songs/lyrics/override-fubuki.json', scene: 'parallel-lyrics',
    visualTheme: 'override', variant: 'jp', lyricTitle: 'OVERRIDE', hideSection: true
  },
  'songs/yoshida yasei feat. kasane teto sv - override': {
    dataUrl: './songs/lyrics/override.json',
    scene: 'parallel-lyrics',
    visualTheme: 'override',
    variant: 'jp',
    lyricTitle: 'OVERRIDE',
    hideSection: true
  },
  'songs/mimi feat. kasane teto sv - trick heart': {
    dataUrl: './songs/lyrics/trick-heart.json',
    scene: 'trick-heart',
    lyricTitle: 'TRICK HEART'
  },
  'songs/mimi feat. kasane teto sv - magic maid': {
    dataUrl: './songs/lyrics/magic-maid.json',
    scene: 'parallel-lyrics',
    visualTheme: 'magic-maid',
    lyricTitle: 'MAGIC MAID'
  },
  'songs/kasane teto - one more bite': {
    dataUrl: './songs/lyrics/one-more-bite.json',
    scene: 'one-more-bite'
  },
  'songs/mili - hero': {
    dataUrl: './songs/lyrics/hero.json',
    scene: 'hero-story',
    variant: 'mili'
  },
  'songs/himemiya rie - hero (mili cover)': {
    dataUrl: './songs/lyrics/hero.json',
    scene: 'hero-story',
    variant: 'rie'
  },
  'songs/mimi - encore dance (japanese)': {
    dataUrl: './songs/lyrics/encore-dance.json',
    scene: 'parallel-lyrics',
    visualTheme: 'encore-dance',
    variant: 'jp',
    lyricTitle: 'ENCORE DANCE',
    hideSection: true
  },
  'songs/moonlit star - encore dance (english)': {
    dataUrl: './songs/lyrics/encore-dance.json',
    scene: 'parallel-lyrics',
    visualTheme: 'encore-dance',
    variant: 'en',
    languageMode: 'en-only',
    lyricTitle: 'ENCORE DANCE',
    hideSection: true
  },
  'songs/evil (neuro-sama) - encore dance (japanese)': {
    dataUrl: './songs/lyrics/encore-dance-evil.json',
    scene: 'parallel-lyrics',
    visualTheme: 'encore-dance',
    variant: 'jp',
    lyricTitle: 'ENCORE DANCE',
    hideSection: true
  },
  'songs/kasane teto - waiting for tomorrow': {
    dataUrl: './songs/lyrics/waiting-for-tomorrow.json',
    scene: 'story-theater',
    variant: 'waiting'
  },
  'songs/paul owen music - through patches of violet (metal version)': {
    dataUrl: './songs/lyrics/through-patches-of-violet-metal.json',
    scene: 'story-theater',
    variant: 'violet'
  },
  'songs/paul owen music - compass (rock version feat. mili vocals)': {
    dataUrl: './songs/lyrics/compass-rock.json',
    scene: 'story-theater',
    variant: 'compass'
  },
  'songs/christian/forrest frank - celebration': {
    dataUrl: './songs/lyrics/celebration.json',
    scene: 'story-theater',
    variant: 'celebration'
  },
  'songs/christian/phil wickham - psalm 8 (halle)': {
    dataUrl: './songs/lyrics/psalm-8-halle.json',
    scene: 'story-theater',
    variant: 'psalm'
  },
  'songs/christian/josiah queen - dusty bibles': {
    dataUrl: './songs/lyrics/dusty-bibles.json',
    scene: 'story-theater',
    variant: 'dusty'
  },
  'songs/farewell225 - window view': {
    dataUrl: './songs/lyrics/window-view-jp.json',
    scene: 'story-theater',
    variant: 'window-jp'
  },
  'songs/moonlit star - window view (english)': {
    dataUrl: './songs/lyrics/window-view-en.json',
    scene: 'story-theater',
    variant: 'window-en'
  }
};
const SONG_METADATA_OVERRIDES = {
  'songs/HUNTRIX - Golden.m4a': { artist: 'HUNTR/X', title: 'Golden' },
  'songs/Joshua Glass & GPT-5.6 Sol - Trick Heart (Piano & Bright Keys).m4a': {
    artist: 'Joshua Glass & GPT-5.6 Sol',
    title: 'Trick Heart: Piano & Bright Keys'
  },
  'songs/Kasane Teto - One More Bite.m4a': {
    artist: 'MiliSen feat. Kasane Teto',
    title: 'One More Bite'
  },
  [PDOOM_AUDIO_PATH]: {
    artist: 'Pleometric video',
    title: "I'm Upping My P(doom)"
  },
  [PBLOOM_AUDIO_PATH]: {
    artist: 'PuppyPriestess (Opus 5.5 & Suno 6)',
    title: 'Upping My P(bloom) (Extended Edition)'
  },
  [HIT_BREAKS_AUDIO_PATH]: {
    artist: 'A Flock of Altruists',
    title: 'Hit The Breaks Except For Me'
  },
  // The upload's "piano" tag sat in front of the song name.
  'songs/rinboku - piano - Encore Dance (Piano).m4a': {
    artist: 'rinboku',
    title: 'Encore Dance (Piano)'
  }
};

const $ = (id) => document.getElementById(id);
// Mutable: MediaElementSource permanently hijacks an <audio> node; spatial tracks
// recreate the element to restore true native HTMLAudio routing (QuickTime-like).
let audio = $('audio');
const referenceVideo = $('reference-video');
let referenceVideoSource = null;
let referenceVideoStartTime = null;
let referenceVideoSeekLead = 0;
let referenceVideoRunningCorrection = false;
let referenceVideoFailed = false;
let lastReferenceVideoCorrectionAt = 0;
let referenceVideoPlayPending = false;
let referenceVideoGeneration = 0;
const pendingStorageWrites = new Map();
const storageReadFailures = new Set();
let playlistRecoveryRaw = null;
let playlistRecoveryBackupKey = null;
let deletedDefaultPlaylists = loadDeletedDefaults();

let library = [];
let libraryLoadSerial = 0;
const collectionSnapshots = new Map();
let queue = [];
let queueIndex = -1;
let loopMode = 'off';
let shuffled = false;
let unshuffledQueue = null;
let playlists = loadPlaylists();
let playlistOrder = loadPlaylistOrder(playlists);
let collapsedPlaylists = new Set(loadCollapsedPlaylists(playlists));
let currentPlaylist = null;
let activeCollection = readSetting('vp_collection') || 'all';
// Saved library filters choose which songs the Library shows (see libraryFilterShows).
const LIBRARY_FILTERS_KEY = 'vp_library_filters_v1';
const LIBRARY_FILTER_ACTIVE_KEY = 'vp_library_filter_active_v1';
let libraryFilters = parseLibraryFilters(readSetting(LIBRARY_FILTERS_KEY));
let activeLibraryFilterId = readSetting(LIBRARY_FILTER_ACTIVE_KEY) || '';
let libraryFilterEditing = false;
let tetoFxEnabled = readSetting('vp_teto_fx_enabled') !== 'false';
// The FX theme picker was retired on 2026-11-21: Teto 1.1 is the one generic visualizer.
const fxTheme = 'teto11';
// Accessibility options from the quick menu. The <head> script applies the same saved
// choices before first paint; motion is 'on', 'off' or null (follow the system setting).
const SYSTEM_REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)');
const a11yOptions = {
  largeText: readSetting('vp_a11y_large_text') === 'true',
  highContrast: readSetting('vp_a11y_high_contrast') === 'true',
  motion: ['on', 'off'].includes(readSetting('vp_a11y_reduce_motion')) ? readSetting('vp_a11y_reduce_motion') : null,
};
// Appearance (Settings → Appearance). The colours live in styles.css under [data-look];
// the <head> script applies the same saved choices before first paint.
const APPEARANCE_LOOKS = [
  { id: 'iris', name: 'Ink & Iris', scheme: 'dark' },
  { id: 'ocean', name: 'Deep Sea', scheme: 'dark' },
  { id: 'ember', name: 'Ember', scheme: 'dark' },
  { id: 'forest', name: 'Forest', scheme: 'dark' },
  { id: 'rose', name: 'Rose Noir', scheme: 'dark' },
  { id: 'synthwave', name: 'Synthwave', scheme: 'dark' },
  { id: 'graphite', name: 'Graphite', scheme: 'dark' },
  { id: 'paper', name: 'Paper', scheme: 'light' },
  { id: 'sakura', name: 'Sakura', scheme: 'light' },
  { id: 'daylight', name: 'Daylight', scheme: 'light' },
];
const APPEARANCE_FONTS = [
  { id: 'atkinson', name: 'Atkinson Hyperlegible (clearest)', family: null },
  { id: 'rounded', name: 'Rounded (M PLUS Rounded)', family: 'M+PLUS+Rounded+1c:wght@400;500;700;800' },
  { id: 'serif', name: 'Book serif (Literata)', family: 'Literata:opsz,wght@7..72,400..800' },
  { id: 'geometric', name: 'Geometric (Outfit)', family: 'Outfit:wght@400..800' },
  { id: 'system', name: "This device's own font", family: null },
];
const appearance = {
  look: APPEARANCE_LOOKS.some(look => look.id === readSetting('vp_look')) ? readSetting('vp_look') : 'iris',
  font: APPEARANCE_FONTS.some(font => font.id === readSetting('vp_font')) ? readSetting('vp_font') : 'atkinson',
  density: readSetting('vp_density') === 'compact' ? 'compact' : 'comfortable',
  glow: readSetting('vp_glow') !== 'off',
};
let timingDebugEnabled = readSetting('vp_timing_debug_enabled') === 'true';
let addToActionOpenedAt = 0;
let pendingPlaylistSongIdx = null;
let openPlaylistAdder = null;
let playlistAdderQueries = Object.create(null);
let playlistDragState = null;
let playlistCardDragState = null;
let audioCtx = null;
let audioSource = null;
let analyser = null;
let eqPreampNode = null;
let eqFilterNodes = [];
let outputGain = null;
let waveData = null;
let waveTimeData = null;
let waveRaf = 0;
let lastVisualFrameAt = 0;
let progressTimer = 0;
let waveFrame = 0;
let waveSizeKey = '';
let nowLayoutRaf = 0;
let fxSizeKey = '';
let waveBars = [];
let wavePitchFocus = 0.5;
let smoothedLevel = 0;
let waveFloorDb = -48;
let wavePeakDb = -18;
let tetoFxLevel = 0;
let tetoGlowLevel = 0;
let tetoRiseEnergy = 0;
let lastTetoAmplitude = 0;
let waveLevelWindow = [];
let playerVolume = parseVolume(readSetting('vp_volume'), 1);
let calibratedClockSongId = null;
let calibratedBaseTime = 0;
let calibratedBasePerf = 0;
let calibratedClockRunning = false;
let pendingClockSeekTime = null;
let pendingClockSeekStartedAt = 0;
let seekTransaction = null;
let seekSettleTimer = null;
let lastMediaEvent = 'boot';
let lastTimingRepair = 'none';
let timingRepairCount = 0;
let lastWatchdogNativeTime = 0;
let lastWatchdogDisplayTime = 0;
let lastWatchdogPerf = performance.now();
let audioGraphError = '';
let audioGraphActivatedAt = 0;
let playbackAttemptSerial = 0;
let playbackIntentSerial = 0;
let playbackWantsToPlay = false;
let playbackFailed = false;
let playbackRetryCount = 0;
let playbackRetryTimer = 0;
let expectedMediaSongId = null;
let expectedMediaUrl = '';
let mediaTransitionPending = false;
let pendingMediaStartTime = 0;
let supportedLyricsData = null;
let supportedLyricsPromise = null;
let supportedLyricsRequestSerial = 0;
let supportedLyricsAbort = null;
let supportedLyricsSongKey = '';
let supportedLyricsLineIndex = -2;
let supportedLyricsSectionIndex = -2;
let supportedLyricsWordNodes = [];
let storyLyricsWordLanes = [];
let lastDesktopEffectsPublishAt = 0;
let oneMoreBiteSceneActive = false;
let heroStorySceneActive = false;
let encoreSceneActive = false;
let storyTheaterSceneActive = false;
let trickHeartSceneActive = false;
let trickHeartWordLanes = [];
let parallelLyricsActiveKey = '';
let renderedFxTheme = '';
let renderedFxSongId = null;
let renderedFxLevel = -1;
const FX_LEVEL_PROPERTIES = Object.freeze({
  teto: '--teto-level',
  disco: '--disco-level',
  teto11: '--teto11-level',
  ddlc: '--ddlc-level',
  omb: '--omb-level',
  'hero-story': '--hero-story-level',
  'encore-dance': '--encore-level',
  'encore-harp': '--encore-level',
  'story-theater': '--story-level',
  'trick-heart': '--trick-heart-level',
  'magic-maid': '--magic-maid-level',
});
const SONG_EQ_STORAGE_KEY = 'vp_song_eq_v1';
const EQ_BANDS = [
  { frequency: 60, type: 'lowshelf', label: 'Sub', detail: '60 Hz' },
  { frequency: 170, type: 'peaking', q: 0.9, label: 'Bass', detail: '170 Hz' },
  { frequency: 350, type: 'peaking', q: 1, label: 'Low Mid', detail: '350 Hz' },
  { frequency: 1000, type: 'peaking', q: 1, label: 'Mid', detail: '1 kHz' },
  { frequency: 3500, type: 'peaking', q: 0.9, label: 'Presence', detail: '3.5 kHz' },
  { frequency: 10000, type: 'highshelf', label: 'Air', detail: '10 kHz' },
];
const EQ_PRESETS = {
  flat: { preamp: 0, gains: [0, 0, 0, 0, 0, 0] },
  bass: { preamp: -2, gains: [6, 4, 1, 0, 0, 1] },
  warm: { preamp: -1.5, gains: [3, 2.5, 1.5, 0, -1, -1.5] },
  vocal: { preamp: -1.5, gains: [-2, -1, 0, 2.5, 4, 1.5] },
  bright: { preamp: -2, gains: [-1, 0, 0.5, 1.5, 3.5, 5] },
  loudness: { preamp: -3, gains: [5, 3, 0, -1, 2, 4] },
};
let songEqProfiles = loadSongEqProfiles();
let temporaryGlobalEq = createEqProfile();
let eqEditMode = 'song';
const WAVE_BAR_COUNT = 72; // was 124 — main-thread heavy with full FFT path
const VISUAL_FRAME_MS = 1000 / 30;
const WAVE_GAIN = 1.46;
const WAVE_SOFT_LIMIT = 1.08;
const WAVE_LEVEL_WINDOW = 90;
const WAVE_MIN_FREQ = 38;
const WAVE_MAX_FREQ = 14000;
const WAVE_FFT_SIZE = 1024; // was 2048
const PROGRESS_MS = 50; // dedicated lightweight progress clock (~20Hz)
const PROGRESS_HIDDEN_MS = 100; // hidden page: no painting, ~10Hz timing/bridge upkeep
// (progress is NOT driven from the visualizer rAF — that was the lag source)
const AUDIO_FILE_RE = /\.(mp3|m4a)$/i;
const AUDIO_EXTENSION_RE = /\.(mp3|m4a)$/i;
const PENTHOUSE_EFFECT_PROFILE = {
  bpm: 123,
  key: 'F# major',
  constantRings: true,
  beatOffset: 0.122,
  sections: [
    {name: 'Intro', start: 0, end: 51, intensity: 0.24, chorus: false},
    {name: 'First chorus', start: 52.27, end: 84.01, intensity: 1, chorus: true, fade: 0.5},
    {name: 'Altered second chorus', start: 128.89, end: 148.37, intensity: 0.92, chorus: true, fade: 0.5},
    {name: 'Last chorus', start: 179.5, end: 211.38, intensity: 1.08, chorus: true, fade: 0.5},
  ],
};
const MAGIC_MAID_EFFECT_PROFILE = {
  bpm: 176,
  key: 'B-flat major',
  constantRings: true,
  beatOffset: 0.12,
  allowFx: true,
  sections: [
    {name: 'Spell overture', start: 0, end: 5.45, intensity: 0.22, chorus: false, fade: 0.35},
    {name: 'Antique room', start: 5.45, end: 27.45, intensity: 0.38, chorus: false, fade: 0.45},
    {name: 'Magic service I', start: 27.45, end: 49.3, intensity: 1, chorus: true, fade: 0.55},
    {name: 'Tea interlude', start: 49.3, end: 70.35, intensity: 0.56, chorus: false, fade: 0.5},
    {name: 'Empty room', start: 70.35, end: 78.05, intensity: 0.25, chorus: false, fade: 0.5},
    {name: 'Magic service II', start: 78.05, end: 111.25, intensity: 0.96, chorus: true, fade: 0.55},
    {name: 'Midnight vow', start: 111.25, end: 132.2, intensity: 0.66, chorus: false, fade: 0.45},
    {name: 'Curtain lift', start: 132.2, end: 136.15, intensity: 0.48, chorus: false, fade: 0.3},
    {name: 'Final magic stage', start: 136.15, end: 154.1, intensity: 1.08, chorus: true, fade: 0.55},
    {name: 'Curtain call', start: 154.1, end: 159, intensity: 0.3, chorus: false, fade: 0.7},
  ],
};
/** Doki Doki Forever — BPM from OR3O charting (165). Sections track lyric choruses. */
const DDF_EFFECT_PROFILE = {
  bpm: 165,
  key: 'G major',
  constantRings: true,
  beatOffset: 0.08,
  allowFx: true,
  sections: [
    {name: 'Intro', start: 0, end: 11.56, intensity: 0.22, chorus: false},
    {name: 'Verse 1', start: 11.56, end: 34.56, intensity: 0.42, chorus: false, fade: 0.4},
    {name: 'Pre-chorus 1', start: 34.56, end: 46.06, intensity: 0.58, chorus: false, fade: 0.35},
    {name: 'Chorus 1', start: 46.06, end: 81.28, intensity: 1.0, chorus: true, fade: 0.45},
    {name: 'Verse 2', start: 81.28, end: 104.7, intensity: 0.48, chorus: false, fade: 0.4},
    {name: 'Pre-chorus 2', start: 104.7, end: 116.14, intensity: 0.62, chorus: false, fade: 0.3},
    {name: 'Chorus 2', start: 116.14, end: 139.5, intensity: 1.05, chorus: true, fade: 0.4},
    {name: 'Bridge', start: 139.5, end: 158.83, intensity: 0.78, chorus: true, fade: 0.5},
    {name: 'Outro', start: 158.83, end: 182.0, intensity: 0.88, chorus: true, fade: 0.6},
  ],
};
/**
 * Doki Doki Forever (Lofi) — custom stretch of the OR3O timeline.
 * Duration ~268.3s vs OR3O ~180.3s. RMS-fit: t_lofi ≈ 0.60 + t_orig * 1.489.
 * BPM ≈ 111 (165 / 1.489). Softer intensities for chill lofi character.
 */
const DDF_LOFI_EFFECT_PROFILE = {
  bpm: 111,
  key: 'G major',
  constantRings: true,
  beatOffset: 0.72,
  allowFx: true,
  lofi: true,
  sections: [
    {name: 'Intro', start: 0, end: 17.81, intensity: 0.18, chorus: false},
    {name: 'Verse 1', start: 17.81, end: 52.06, intensity: 0.32, chorus: false, fade: 0.45},
    {name: 'Pre-chorus 1', start: 52.06, end: 69.18, intensity: 0.42, chorus: false, fade: 0.4},
    {name: 'Chorus 1', start: 69.18, end: 121.63, intensity: 0.72, chorus: true, fade: 0.5},
    {name: 'Verse 2', start: 121.63, end: 156.5, intensity: 0.36, chorus: false, fade: 0.45},
    {name: 'Pre-chorus 2', start: 156.5, end: 173.53, intensity: 0.44, chorus: false, fade: 0.35},
    {name: 'Chorus 2', start: 173.53, end: 208.32, intensity: 0.76, chorus: true, fade: 0.45},
    {name: 'Bridge', start: 208.32, end: 237.1, intensity: 0.55, chorus: true, fade: 0.55},
    {name: 'Outro', start: 237.1, end: 268.3, intensity: 0.62, chorus: true, fade: 0.65},
  ],
};
const bpmEffectProfile = (bpm, options = {}) => ({
  bpm,
  constantRings: true,
  beatOffset: 0,
  sections: [],
  ...options,
});
function audioProfileEntries(basePath, profile) {
  return [
    [`${basePath}.mp3`, profile],
    [`${basePath}.m4a`, profile],
  ];
}
const SONG_EFFECT_PROFILES = Object.fromEntries([
  ...audioProfileEntries('songs/Penthouse - One, Two, Three (一二三)', PENTHOUSE_EFFECT_PROFILE),
  ...audioProfileEntries('songs/MIMI feat. Kasane Teto SV - Magic Maid', MAGIC_MAID_EFFECT_PROFILE),
  ...audioProfileEntries('songs/Jamie Paige - Machine Love', bpmEffectProfile(175)),
  ...audioProfileEntries('songs/Lambie - Machine Love (Drums)', bpmEffectProfile(175)),
  ...audioProfileEntries('songs/The8BitDrummer - Machine Love (Drums)', bpmEffectProfile(175)),
  ...audioProfileEntries('songs/christian/Forrest Frank - OKAY!', bpmEffectProfile(120, {allowFx: true})),
  ...audioProfileEntries('songs/MIMI - Science', bpmEffectProfile(188)),
  ...audioProfileEntries('songs/Moonlit Star - Science (English)', bpmEffectProfile(188)),
  ...audioProfileEntries('songs/OR3O (Monika) feat. Rachie (Sayori), Kathy-chan (Yuri) & Chi Chi (Natsuki) - Doki Doki Forever', DDF_EFFECT_PROFILE),
  ...audioProfileEntries('songs/Joshua Glass & Grok 4.6 - Doki Doki Forever Spatial Remastered', DDF_EFFECT_PROFILE),
  // Lofi cut — stretched timeline + chill intensity (do NOT share full-speed DDF profile)
  ...audioProfileEntries('songs/Joshua Glass & Grok 4.5 - Doki Doki Forever (Lofi)', DDF_LOFI_EFFECT_PROFILE),
]);
const seededUnit = (seed) => {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
};
const ONE_MORE_BITE_CRUMBS = Array.from({ length: 26 }, (_, i) => ({
  x: 0.03 + seededUnit((i + 1) * 17.31) * 0.94,
  y: 0.08 + seededUnit((i + 1) * 43.73) * 0.82,
  size: 1.5 + seededUnit((i + 1) * 8.91) * 4.5,
  phase: seededUnit((i + 1) * 67.17) * Math.PI * 2,
  color: i % 3
}));
const HERO_STORY_MOTES = Array.from({ length: 32 }, (_, i) => ({
  x: 0.025 + seededUnit((i + 1) * 31.41) * 0.95,
  y: 0.06 + seededUnit((i + 1) * 73.19) * 0.84,
  size: 0.8 + seededUnit((i + 1) * 11.73) * 2.8,
  phase: seededUnit((i + 1) * 47.31) * Math.PI * 2,
  speed: 0.14 + seededUnit((i + 1) * 19.07) * 0.34,
  kind: i % 4
}));
const TETO_FX_OBJECTS = Array.from({ length: 24 }, (_, i) => {
  const a = seededUnit((i + 1) * 24.271);
  const b = seededUnit((i + 1) * 61.733);
  const lane = i % 8;
  const homes = [
    {x: 0.04 + a * 0.2, y: 0.08 + b * 0.28},
    {x: 0.74 + a * 0.22, y: 0.08 + b * 0.28},
    {x: 0.04 + a * 0.24, y: 0.62 + b * 0.3},
    {x: 0.72 + a * 0.24, y: 0.6 + b * 0.32},
    {x: 0.34 + a * 0.32, y: 0.05 + b * 0.18},
    {x: 0.3 + a * 0.4, y: 0.74 + b * 0.2},
    {x: 0.84 + a * 0.13, y: 0.33 + b * 0.3},
    {x: 0.03 + a * 0.16, y: 0.36 + b * 0.32},
  ];
  const home = homes[lane];
  return {
    x: home.x,
    y: home.y,
    phase: a * Math.PI * 2,
    size: 5.8 + (i % 6) * 1.55,
    kind: i % 2,
    threshold: 0.08 + ((i * 7) % 10) * 0.052,
  };
});
const DISCO_BEAMS = Array.from({ length: 8 }, (_, i) => ({
  phase: seededUnit((i + 1) * 9.81) * Math.PI * 2,
  speed: 0.13 + seededUnit((i + 1) * 16.37) * 0.16,
  width: 0.09 + seededUnit((i + 1) * 23.13) * 0.08,
  colorIndex: i % 7,
  origin: i % 4,
}));
const DISCO_SPARKLES = Array.from({ length: 32 }, (_, i) => ({
  x: 0.04 + seededUnit((i + 1) * 13.117) * 0.92,
  y: 0.05 + seededUnit((i + 1) * 41.91) * 0.86,
  phase: seededUnit((i + 1) * 71.37) * Math.PI * 2,
  size: 1.6 + seededUnit((i + 1) * 5.73) * 4.8,
  threshold: 0.08 + seededUnit((i + 1) * 19.43) * 0.5,
}));
const TETO11_SPARKS = Array.from({ length: 58 }, (_, i) => ({
  x: 0.035 + seededUnit((i + 1) * 17.217) * 0.93,
  y: 0.05 + seededUnit((i + 1) * 29.913) * 0.86,
  phase: seededUnit((i + 1) * 83.11) * Math.PI * 2,
  size: 1.2 + seededUnit((i + 1) * 7.37) * 3.8,
  warm: seededUnit((i + 1) * 43.91),
  threshold: 0.04 + seededUnit((i + 1) * 31.13) * 0.44,
}));
const TETO11_HEARTS = Array.from({ length: 10 }, (_, i) => {
  const a = seededUnit((i + 1) * 37.31);
  const b = seededUnit((i + 1) * 53.17);
  const zones = [
    {x: 0.08 + a * 0.18, y: 0.12 + b * 0.22},
    {x: 0.68 + a * 0.22, y: 0.13 + b * 0.2},
    {x: 0.06 + a * 0.2, y: 0.58 + b * 0.28},
    {x: 0.72 + a * 0.2, y: 0.56 + b * 0.28},
    {x: 0.34 + a * 0.28, y: 0.72 + b * 0.13},
    {x: 0.3 + a * 0.36, y: 0.07 + b * 0.12},
  ];
  return {
    ...zones[i % zones.length],
    phase: a * Math.PI * 2,
    size: 4.4 + (i % 5) * 0.85 + b * 1.1,
    threshold: 0.12 + (i % 6) * 0.075,
  };
});
const TETO11_BEAMS = Array.from({ length: 8 }, (_, i) => ({
  phase: seededUnit((i + 1) * 21.49) * Math.PI * 2,
  speed: 0.12 + seededUnit((i + 1) * 36.7) * 0.12,
  width: 0.065 + seededUnit((i + 1) * 18.23) * 0.055,
  colorIndex: i % 7,
  origin: i % 4,
}));
const TETO11_ROBOTS = [
  {x: 0.8, y: 0.22, size: 46, phase: 0.2},
];
let fxRingPulses = [];
let lastFxRingBeatKey = '';
let lastFxRingFallbackAt = 0;

let toastTimeout = null;
function showToast(icon, text) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.innerHTML = '<span class="toast-icon"></span><span class="toast-text"></span>';
    document.body.appendChild(toast);
  }
  toast.querySelector('.toast-icon').textContent = icon;
  toast.querySelector('.toast-text').textContent = text;
  toast.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove('show');
  }, 1400);
}

function readSetting(key) {
  try { return localStorage.getItem(key); }
  catch {
    storageReadFailures.add(key);
    return null;
  }
}

function writeSetting(key, value) {
  try {
    if (storageReadFailures.has(key)) throw new Error('Reload before replacing unread saved data');
    if (key === 'vp_playlists' && playlistRecoveryBackupKey && pendingStorageWrites.has(playlistRecoveryBackupKey)) {
      throw new Error('Recovery backup must be saved first');
    }
    if (key === 'vp_default_playlists_version' && pendingStorageWrites.has('vp_playlists')) {
      throw new Error('Playlist migration must be saved first');
    }
    localStorage.setItem(key, value);
    pendingStorageWrites.delete(key);
    renderStorageStatus();
    return true;
  } catch {
    pendingStorageWrites.set(key, value);
    renderStorageStatus();
    return false;
  }
}

function renderStorageStatus() {
  const status = $('storage-status');
  if (!status) return;
  status.hidden = !pendingStorageWrites.size && !storageReadFailures.size && !playlistRecoveryRaw;
  $('storage-message').textContent = storageReadFailures.size
    ? 'Saved settings could not be read. Download recovery, then reload when storage is available.'
    : pendingStorageWrites.size
      ? 'Changes are not saved to this browser. Retry saving or download recovery before closing.'
      : 'Damaged playlist data was recovered. An unchanged backup is available in the recovery download.';
  $('storage-retry').disabled = storageReadFailures.size > 0;
}

function retryPendingStorageWrites() {
  // Backups precede replacement writes, including on a retry after quota failure.
  if (playlistRecoveryBackupKey && pendingStorageWrites.has(playlistRecoveryBackupKey)) {
    writeSetting(playlistRecoveryBackupKey, playlistRecoveryRaw);
  }
  for (const [key, value] of [...pendingStorageWrites]) writeSetting(key, value);
  renderEqualizerUi();
  renderStorageStatus();
}

function downloadStorageRecovery() {
  const payload = { playlists, playlistOrder, collapsed: [...collapsedPlaylists],
    deletedDefaults: [...deletedDefaultPlaylists], songEqProfiles,
    originalPlaylistData: playlistRecoveryRaw, pendingWrites: Object.fromEntries(pendingStorageWrites) };
  const url = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'vp-settings-recovery.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function loadDeletedDefaults() {
  try {
    const saved = JSON.parse(readSetting(DELETED_DEFAULTS_STORAGE_KEY) || '[]');
    return new Set(Array.isArray(saved) ? saved.filter(name => typeof name === 'string') : []);
  } catch { return new Set(); }
}

function validatePlaylists(source) {
  const result = Object.create(null);
  let invalid = !source || typeof source !== 'object' || Array.isArray(source);
  if (!invalid) Object.entries(source).forEach(([name, refs]) => {
    if (!name.trim() || !Array.isArray(refs)) { invalid = true; return; }
    result[name] = [...new Set(refs.filter(ref => typeof ref === 'string' && ref.trim()))];
    if (result[name].length !== refs.length) invalid = true;
  });
  return { playlists: result, invalid };
}

function loadPlaylists() {
  const raw = readSetting('vp_playlists');
  let parsed;
  try { parsed = JSON.parse(raw || '{}'); } catch { parsed = null; }
  const validated = validatePlaylists(parsed);
  const stored = validated.playlists;
  let changed = validated.invalid;
  if (validated.invalid && raw !== null) {
    playlistRecoveryRaw = raw;
    playlistRecoveryBackupKey = 'vp_playlist_recovery_' + Date.now();
    writeSetting(playlistRecoveryBackupKey, raw);
  }
  const defaultsVersion = readSetting('vp_default_playlists_version');
  if (defaultsVersion !== DEFAULT_PLAYLISTS_VERSION) {
    RETIRED_DEFAULT_PLAYLISTS.forEach(name => {
      if (Object.hasOwn(stored, name)) delete stored[name];
    });
    changed = true;
  }
  Object.entries(DEFAULT_PLAYLISTS).forEach(([name, songIds]) => {
    if (deletedDefaultPlaylists.has(name)) {
      if (Object.hasOwn(stored, name)) { delete stored[name]; changed = true; }
    } else if (!Object.hasOwn(stored, name)) {
      stored[name] = songIds.slice();
      changed = true;
    }
  });
  if (changed) {
    writeSetting('vp_playlists', JSON.stringify(stored));
    writeSetting('vp_default_playlists_version', DEFAULT_PLAYLISTS_VERSION);
  }
  return stored;
}

function loadPlaylistOrder(source) {
  let saved = [];
  try { saved = JSON.parse(readSetting(PLAYLIST_ORDER_STORAGE_KEY) || '[]'); }
  catch { saved = []; }
  const names = Object.keys(source || {});
  const available = new Set(names);
  const ordered = Array.isArray(saved) ? saved.filter((name, index) =>
    available.has(name) && saved.indexOf(name) === index
  ) : [];
  names.forEach(name => {
    if (!ordered.includes(name)) ordered.push(name);
  });
  return ordered;
}

function loadCollapsedPlaylists(source) {
  let saved = [];
  try { saved = JSON.parse(readSetting(PLAYLIST_COLLAPSED_STORAGE_KEY) || '[]'); }
  catch { saved = []; }
  const available = new Set(Object.keys(source || {}));
  return Array.isArray(saved) ? saved.filter(name => available.has(name)) : [];
}

function orderedPlaylistNames() {
  const available = new Set(Object.keys(playlists));
  playlistOrder = playlistOrder.filter(name => available.has(name));
  Object.keys(playlists).forEach(name => {
    if (!playlistOrder.includes(name)) playlistOrder.push(name);
  });
  return playlistOrder.slice();
}

function savePlaylistLayout() {
  const orderSaved = writeSetting(PLAYLIST_ORDER_STORAGE_KEY, JSON.stringify(orderedPlaylistNames()));
  const collapsedSaved = writeSetting(PLAYLIST_COLLAPSED_STORAGE_KEY, JSON.stringify(
    [...collapsedPlaylists].filter(name => Object.hasOwn(playlists, name))
  ));
  return orderSaved && collapsedSaved;
}

function savePlaylists() {
  const deletedSaved = writeSetting(DELETED_DEFAULTS_STORAGE_KEY, JSON.stringify([...deletedDefaultPlaylists]));
  const songsSaved = writeSetting('vp_playlists', JSON.stringify(playlists));
  const layoutSaved = savePlaylistLayout();
  return deletedSaved && songsSaved && layoutSaved;
}

window.addEventListener('pagehide', savePlaylists);
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') savePlaylists();
});

function parseVolume(value, fallback = 1) {
  const parsed = parseFloat(value);
  if (!Number.isFinite(parsed)) return fallback;
  return Math.min(1, Math.max(0, parsed));
}

function clampEqDb(value, min = -12, max = 12) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? Math.min(max, Math.max(min, parsed)) : 0;
}

function createEqProfile(source = {}) {
  if (!source || typeof source !== 'object') source = {};
  return {
    enabled: source.enabled === true,
    preamp: clampEqDb(source.preamp),
    gains: EQ_BANDS.map((_, index) => clampEqDb(source.gains?.[index])),
  };
}

function loadSongEqProfiles() {
  try {
    const stored = JSON.parse(readSetting(SONG_EQ_STORAGE_KEY) || '{}');
    if (!stored || typeof stored !== 'object' || Array.isArray(stored)) return {};
    return Object.fromEntries(Object.entries(stored).map(([key, profile]) => [key, createEqProfile(profile)]));
  } catch {
    return {};
  }
}

function saveSongEqProfiles() {
  return writeSetting(SONG_EQ_STORAGE_KEY, JSON.stringify(songEqProfiles));
}

function songEqKey(song = currentSong()) {
  return song ? (song.id || song.path || song.name || '') : '';
}

function savedEqForSong(song = currentSong()) {
  const key = songEqKey(song);
  if (!key) return createEqProfile();
  if (songEqProfiles[key]) return createEqProfile(songEqProfiles[key]);
  // A recording renamed only in capitalization (e.g. "demons") keeps its saved EQ.
  const normalized = normalizeSongRef(key);
  const legacyKey = Object.keys(songEqProfiles).find(saved => normalizeSongRef(saved) === normalized);
  return legacyKey ? createEqProfile(songEqProfiles[legacyKey]) : createEqProfile();
}

function effectiveEqProfile(song = currentSong()) {
  return temporaryGlobalEq.enabled ? createEqProfile(temporaryGlobalEq) : savedEqForSong(song);
}

function isEqAudiblyActive(song = currentSong()) {
  const profile = effectiveEqProfile(song);
  return profile.enabled && (
    Math.abs(profile.preamp) > 0.01 || profile.gains.some(gain => Math.abs(gain) > 0.01)
  );
}

function usesNativeAudioPath(song = currentSong()) {
  return prefersNativeAudio(song) && !isEqAudiblyActive(song);
}

function dbToGain(db) {
  return Math.pow(10, clampEqDb(db) / 20);
}

function editableEqProfile() {
  return eqEditMode === 'global' ? createEqProfile(temporaryGlobalEq) : savedEqForSong();
}

function persistEditableEqProfile(profile) {
  const normalized = createEqProfile(profile);
  if (eqEditMode === 'global') {
    temporaryGlobalEq = normalized;
  } else {
    const key = songEqKey();
    if (!key) return;
    songEqProfiles[key] = normalized;
    saveSongEqProfiles();
  }
}

function formatEqDb(value) {
  const db = clampEqDb(value);
  return `${db > 0 ? '+' : ''}${db.toFixed(1)} dB`;
}

function applyEqualizerToGraph(song = currentSong()) {
  if (!audioCtx || !eqPreampNode || eqFilterNodes.length !== EQ_BANDS.length) return;
  const profile = effectiveEqProfile(song);
  const active = profile.enabled;
  const now = audioCtx.currentTime;
  eqPreampNode.gain.cancelScheduledValues(now);
  eqPreampNode.gain.setTargetAtTime(active ? dbToGain(profile.preamp) : 1, now, 0.012);
  eqFilterNodes.forEach((filter, index) => {
    filter.gain.cancelScheduledValues(now);
    filter.gain.setTargetAtTime(active ? profile.gains[index] : 0, now, 0.012);
  });
}

function audioBaseName(filename) {
  return filename.replace(AUDIO_EXTENSION_RE, '').trim();
}

function audioFormatRank(filename) {
  if (/\.m4a$/i.test(filename)) return 2;
  if (/\.mp3$/i.test(filename)) return 1;
  return 0;
}

function preferredAudioFiles(items) {
  const selected = new Map();
  items
    .filter(i => i.type === 'file' && AUDIO_FILE_RE.test(i.name))
    .forEach(item => {
      const key = audioBaseName(item.name).toLowerCase();
      const existing = selected.get(key);
      if (!existing || audioFormatRank(item.name) > audioFormatRank(existing.name)) {
        selected.set(key, item);
      }
    });
  return [...selected.values()].sort((a, b) => audioBaseName(a.name).localeCompare(audioBaseName(b.name)));
}

function prettyName(filename) {
  const base = audioBaseName(filename).replace(/_/g, ' ').trim();
  const m = base.match(/^(.+?)\s+-\s+(.+)$/);
  if (m) {
    let artist = m[1].trim();
    let title = m[2].trim();
    // A featured singer named after the title belongs with the artists; a "feat."
    // inside a version note, as in "Compass (Rock Version feat. Mili Vocals)", stays.
    const feat = title.match(/^(.+?)\s+((?:feat\.|ft\.|featuring)\s+[^()]+)$/i);
    if (feat) {
      title = feat[1].trim();
      artist = `${artist} ${feat[2].trim()}`;
    }
    return { artist, title, display: `${artist} — ${title}` };
  }
  return { artist: '', title: base, display: base };
}

// What people see: the song title first, the artist second (displayName keeps the
// file's "Artist — Title" order for matching and recording identity).
function songTitleText(song) {
  return song?.title || song?.displayName || '';
}

function songArtistText(song) {
  return song?.artist || '';
}

function songLabel(song) {
  const artist = songArtistText(song);
  return artist ? `${songTitleText(song)} · ${artist}` : songTitleText(song);
}

// Two-line name: title above, artist below.
function fillSongName(container, song) {
  container.textContent = '';
  const title = document.createElement('span');
  title.className = 'song-name-title';
  title.textContent = songTitleText(song);
  container.appendChild(title);
  const artist = songArtistText(song);
  if (artist) {
    const by = document.createElement('span');
    by.className = 'song-name-artist';
    by.textContent = artist;
    container.appendChild(by);
  }
}

// Cover art: one drawn cover per song in songs/covers/, shared by every version of it.
// A song finds its cover by its title with version notes removed (see covers.json).
let songCovers = new Map();

function coverKeyForTitle(title) {
  let key = String(title || '').normalize('NFKC').toLowerCase();
  key = key.replace(/\s+-\s+in the room!?$/, '');
  key = key.replace(/\s+\([^)]*\)/g, '');
  key = key.replace(/\s+feat\..*$/, '');
  key = key.replace(/:.*$/, '');
  const dash = key.lastIndexOf(' - ');
  if (dash >= 0) key = key.slice(dash + 3);
  return key.replace(/\s+/g, ' ').trim();
}

function coverUrlForSong(song) {
  if (!song) return null;
  const slug = songCovers.get(coverKeyForTitle(song.title || song.displayName))
    || songCovers.get(coverKeyForTitle(prettyName(song.name || '').title));
  return slug ? `./songs/covers/${encodeURIComponent(slug)}.svg` : null;
}

async function loadSongCovers() {
  try {
    const response = await fetch('./songs/covers/covers.json', { cache: 'no-cache' });
    if (!response.ok) return;
    const data = await response.json();
    const map = new Map();
    Object.entries(data.covers || {}).forEach(([slug, keys]) => keys.forEach(key => map.set(key, slug)));
    songCovers = map;
  } catch {
    return; // Covers are decoration: the lettered tiles stay if the file can't load.
  }
  if (library.length) {
    renderLibrary($('search').value);
    if ($('view-playlists')?.classList.contains('active')) renderPlaylists();
  }
  paintSongArt($('np-art'), currentSong());
}

// The song's cover; until covers load (or for a song without one) a tile with the
// title's first letter on a colour picked from the title.
function paintSongArt(element, song) {
  if (!element) return;
  if (!song) {
    element.hidden = true;
    return;
  }
  const key = `${songTitleText(song)}|${songArtistText(song)}`;
  let hash = 2166136261;
  for (let i = 0; i < key.length; i++) hash = Math.imul(hash ^ key.charCodeAt(i), 16777619);
  element.hidden = false;
  element.style.setProperty('--art-hue', String((hash >>> 0) % 360));
  element.dataset.initial = (songTitleText(song).match(/[\p{L}\p{N}]/u)?.[0] || '♪').toUpperCase();
  const cover = coverUrlForSong(song);
  let image = element.querySelector('img');
  if (!cover) {
    image?.remove();
    element.classList.remove('has-cover');
    return;
  }
  if (!image) {
    image = document.createElement('img');
    image.alt = '';
    image.decoding = 'async';
    image.loading = 'lazy';
    image.draggable = false;
    image.addEventListener('error', () => {
      image.remove();
      element.classList.remove('has-cover');
    });
    element.appendChild(image);
  }
  if (image.getAttribute('src') !== cover) image.src = cover;
  element.classList.add('has-cover');
}

function encodePath(path) {
  return path.split('/').map(encodeURIComponent).join('/');
}

function collectionLabel(collectionId) {
  return COLLECTIONS.find(collection => collection.id === collectionId)?.label || collectionId;
}

function songRef(song) {
  return song?.id || song?.name;
}

function normalizeSongRef(ref) {
  let value = String(ref || '').trim();
  try { value = decodeURIComponent(value); } catch {}
  return value
    .normalize('NFC')
    .replace(/^\.\//, '')
    .replace(AUDIO_EXTENSION_RE, '')
    .replace(/\\/g, '/')
    .toLowerCase();
}

function normalizedMediaUrl(value) {
  if (!value) return '';
  try {
    const url = new URL(value, window.location.href);
    // Retries address the same media, but two edits can share a playlist path.
    const edit = url.searchParams.get('vp_edit');
    return `${url.origin}${url.pathname}${edit ? '?vp_edit=' + encodeURIComponent(edit) : ''}`;
  } catch {
    return String(value).split('?')[0];
  }
}

function sameMediaUrl(a, b) {
  return !!a && !!b && normalizedMediaUrl(a) === normalizedMediaUrl(b);
}

function audioElementMatchesCurrentSong(el) {
  const song = currentSong();
  if (el !== audio || !song) return false;
  const songId = songClockId(song);
  if (expectedMediaSongId !== songId) return false;
  if (mediaTransitionPending) return false;
  return mediaElementHasExpectedSource(el) && sameMediaUrl(expectedMediaUrl, song.url);
}

function mediaElementHasExpectedSource(el) {
  if (el !== audio || !expectedMediaUrl) return false;
  return sameMediaUrl(el.currentSrc, expectedMediaUrl) || sameMediaUrl(el.src, expectedMediaUrl);
}

function mediaEventMatchesExpectedSong(el) {
  const song = currentSong();
  return el === audio
    && !!song
    && expectedMediaSongId === songClockId(song)
    && sameMediaUrl(expectedMediaUrl, song.url)
    && mediaElementHasExpectedSource(el);
}

function expectMediaForSong(song, url = song?.url, options = {}) {
  expectedMediaSongId = songClockId(song);
  expectedMediaUrl = url ? new URL(url, window.location.href).href : '';
  mediaTransitionPending = !!options.pending;
  pendingMediaStartTime = Math.max(0, Number(options.startTime) || 0);
}

function commitExpectedMedia(el) {
  if (!mediaTransitionPending || !mediaEventMatchesExpectedSong(el)) return false;
  const song = currentSong();
  const targetTime = pendingMediaStartTime;
  mediaTransitionPending = false;
  resetCalibratedClock(targetTime, song);
  const nativeTarget = nativeFromCalibratedTime(targetTime, song);
  if (Math.abs(nativePlaybackTime() - nativeTarget) > 0.001) {
    pendingClockSeekTime = targetTime;
    try { el.currentTime = nativeTarget; } catch (_) {}
  } else {
    pendingClockSeekTime = null;
  }
  return true;
}

function refMatchesSong(ref, song) {
  if (ref === song.id || ref === song.name) return true;
  const normalized = normalizeSongRef(ref);
  return normalizeSongRef(song.id) === normalized || normalizeSongRef(song.name) === normalized;
}

function findSongIndex(ref) {
  let idx = library.findIndex(song => song.id === ref);
  if (idx < 0) idx = library.findIndex(song => song.name === ref);
  if (idx < 0) {
    const normalized = normalizeSongRef(ref);
    idx = library.findIndex(song => (
      normalizeSongRef(song.id) === normalized ||
      normalizeSongRef(song.path) === normalized ||
      normalizeSongRef(song.name) === normalized
    ));
  }
  return idx;
}

function currentSong() {
  return library[queue[queueIndex]] || null;
}

function supportedLyricTrackForSong(song = currentSong()) {
  if (!song) return null;
  const keys = [song.path, song.id, song.name].map(normalizeSongRef);
  for (const key of keys) {
    if (SUPPORTED_LYRIC_TRACKS[key]) return { key, ...SUPPORTED_LYRIC_TRACKS[key] };
  }
  return null;
}

function isOneMoreBiteSong(song = currentSong()) {
  return supportedLyricTrackForSong(song)?.scene === 'one-more-bite';
}

function isTrickHeartSong(song = currentSong()) {
  return supportedLyricTrackForSong(song)?.scene === 'trick-heart';
}

function usesParallelLyrics(song = currentSong()) {
  const scene = supportedLyricTrackForSong(song)?.scene;
  return scene === 'trick-heart' || scene === 'parallel-lyrics';
}

function isMagicMaidSong(song = currentSong()) {
  return supportedLyricTrackForSong(song)?.visualTheme === 'magic-maid';
}

function isHeroStorySong(song = currentSong()) {
  return supportedLyricTrackForSong(song)?.scene === 'hero-story';
}

function heroStoryVariant(song = currentSong()) {
  return supportedLyricTrackForSong(song)?.variant || 'mili';
}

function isEncoreDanceSong(song = currentSong()) {
  return supportedLyricTrackForSong(song)?.visualTheme === 'encore-dance';
}

function isEncoreHarpSong(song = currentSong()) {
  return supportedLyricTrackForSong(song)?.visualTheme === 'encore-harp';
}

function encoreDanceVariant(song = currentSong()) {
  return supportedLyricTrackForSong(song)?.variant || 'jp';
}

function isStoryTheaterSong(song = currentSong()) {
  return supportedLyricTrackForSong(song)?.scene === 'story-theater';
}

function storyTheaterVariant(song = currentSong()) {
  return supportedLyricTrackForSong(song)?.variant || 'waiting';
}

async function loadSupportedLyrics(config) {
  if (!config) return null;
  if (supportedLyricsData && supportedLyricsSongKey === config.key) return supportedLyricsData;
  if (supportedLyricsPromise && supportedLyricsSongKey === config.key) return supportedLyricsPromise;
  const requestSerial = ++supportedLyricsRequestSerial;
  supportedLyricsAbort?.abort();
  supportedLyricsAbort = new AbortController();
  supportedLyricsSongKey = config.key;
  supportedLyricsData = null;
  supportedLyricsPromise = fetch(config.dataUrl, { cache: 'no-store', signal: supportedLyricsAbort.signal })
    .then(response => {
      if (!response.ok) throw new Error(`lyrics HTTP ${response.status}`);
      return response.json();
    })
    .then(data => {
      if (requestSerial !== supportedLyricsRequestSerial || supportedLyricsSongKey !== config.key) return null;
      const hasLines = Array.isArray(data.lines) || Object.values(data.variants || {}).some(variant => Array.isArray(variant?.lines));
      if (!hasLines || !Array.isArray(data.sections)) {
        throw new Error('lyrics file is missing lines or sections');
      }
      supportedLyricsData = data;
      supportedLyricsPromise = null;
      supportedLyricsLineIndex = -2;
      supportedLyricsSectionIndex = -2;
      if (config.scene === 'trick-heart' || config.scene === 'parallel-lyrics') {
        updateTrickHeartLyrics(currentCalibratedTime(), true);
      } else if (config.scene === 'story-theater') {
        updateStoryTheaterLyrics(currentCalibratedTime(), true);
      } else if (config.scene === 'encore-dance') {
        updateEncoreDanceLyrics(currentCalibratedTime(), true);
      } else if (config.scene === 'hero-story') {
        updateHeroStoryLyrics(currentCalibratedTime(), true);
      } else if (config.scene === 'encore-harp') {
        // Instrumental harp theater reads sections from supportedLyricsData.
      } else {
        updateOneMoreBiteLyrics(currentCalibratedTime(), true);
      }
      if (config.visualTheme === 'encore-dance' && audio.paused && isNowViewActive()) drawWaveform(true);
      return data;
    })
    .catch(error => {
      if (requestSerial !== supportedLyricsRequestSerial || supportedLyricsSongKey !== config.key) return null;
      supportedLyricsPromise = null;
      if (error.name === 'AbortError') return null;
      console.warn('Could not load supported lyrics:', error);
      const current = config.scene === 'trick-heart' || config.scene === 'parallel-lyrics'
        ? $('trick-heart-en')
        : config.scene === 'story-theater'
          ? $('story-current')
        : config.scene === 'encore-dance'
          ? $('encore-current')
          : config.scene === 'hero-story'
            ? $('hero-story-current')
            : config.scene === 'encore-harp'
              ? null
            : $('omb-lyric-current');
      if (current) current.textContent = 'Lyrics could not be loaded.';
      return null;
    });
  return supportedLyricsPromise;
}

function oneMoreBiteInterludeText(time, data) {
  const first = data?.lines?.[0]?.start ?? 6.92;
  if (time < first) return 'A little room before the first bite.';
  if (time >= 123.2 && time < 139.76) return 'Piano takes the plate.';
  if (time >= 180.9) return 'The last taste lingers.';
  return 'A breath between bites.';
}

function weightedWordTimings(line) {
  const words = line.text.trim().split(/\s+/).filter(Boolean);
  const duration = Math.max(0.1, line.end - line.start);
  const weights = words.map(word => Math.max(1, word.replace(/[^A-Za-z0-9']/g, '').length ** 0.62));
  const total = weights.reduce((sum, weight) => sum + weight, 0) || 1;
  let cursor = line.start;
  return words.map((word, index) => {
    const end = index === words.length - 1 ? line.end : cursor + duration * weights[index] / total;
    const timing = { word, start: cursor, end };
    cursor = end;
    return timing;
  });
}

function measuredWordTimings(line) {
  if (!Array.isArray(line.words) || !line.words.length) return weightedWordTimings(line);
  return line.words
    .filter(word => word && word.word && Number.isFinite(word.start) && Number.isFinite(word.end))
    .map(word => ({
      word: word.word,
      start: clamp(line.start, line.end, word.start),
      end: clamp(line.start, line.end, Math.max(word.start + 0.02, word.end))
    }));
}

function updateTimedWordStates(words, time) {
  let currentIndex = -1;
  words.forEach((word, index) => {
    if (time >= word.start && time < word.end) currentIndex = index;
  });
  words.forEach((word, index) => {
    const isCurrent = index === currentIndex;
    const isSung = !isCurrent && (time >= word.end || (currentIndex >= 0 && index < currentIndex));
    word.element.classList.toggle('is-current', isCurrent);
    word.element.classList.toggle('is-sung', isSung);
    word.element.classList.toggle('is-pending', !isCurrent && !isSung);
  });
}

function trickHeartLaneTokens(tokens, language) {
  const values = Array.isArray(tokens) ? tokens.filter(Boolean) : [];
  const separator = language === 'ja' ? '' : ' ';
  const text = values.join(separator).trim();
  if (!text) return [];
  if (language === 'ja' && typeof Intl?.Segmenter === 'function') {
    const segmenter = new Intl.Segmenter('ja', { granularity: 'word' });
    return [...segmenter.segment(text)]
      .filter(item => item.isWordLike || item.segment.trim())
      .map(item => item.segment);
  }
  return text.split(/\s+/).filter(Boolean);
}

function trickHeartTokenTimings(tokens, line, language) {
  const values = trickHeartLaneTokens(tokens, language);
  const duration = Math.max(0.1, line.end - line.start);
  const weights = values.map(value => Math.max(1, String(value).replace(/\s+/g, '').length ** 0.64));
  const total = weights.reduce((sum, value) => sum + value, 0) || 1;
  let cursor = line.start;
  return values.map((word, index) => {
    const end = index === values.length - 1 ? line.end : cursor + duration * weights[index] / total;
    const timing = { word, start: cursor, end };
    cursor = end;
    return timing;
  });
}

function renderTrickHeartLane(id, tokens, line, language) {
  const element = $(id);
  if (!element) return [];
  element.replaceChildren();
  const companion = language === 'romaji' ? line?.romajiWords : language === 'en' ? line?.enWords : null;
  const timings = Array.isArray(companion) && companion.length
    ? companion
    : language === 'ja' && Array.isArray(line?.words)
    ? measuredWordTimings(line)
    : trickHeartTokenTimings(tokens, line, language);
  return timings.map(timing => {
    const span = document.createElement('span');
    span.className = 'trick-heart-word is-pending';
    span.textContent = timing.word;
    element.appendChild(span);
    return { ...timing, element: span };
  });
}

function renderTrickHeartLine(index, data) {
  const lyrics = $('trick-heart-lyrics');
  const config = supportedLyricTrackForSong();
  const variantLines = config?.variant ? data?.variants?.[config.variant]?.lines : null;
  const lines = Array.isArray(variantLines) ? variantLines : data?.lines;
  const sourceLine = index >= 0 ? lines?.[index] : null;
  const line = sourceLine && config?.languageMode === 'en-only'
    ? { ...sourceLine, jp: [], romaji: [], en: [sourceLine.text] }
    : sourceLine && config?.variant === 'jp'
      ? { ...sourceLine, jp: sourceLine.jp || [sourceLine.text] }
      : sourceLine;
  trickHeartWordLanes = [];
  if (!lyrics) return;
  lyrics.classList.toggle('is-single-language', config?.languageMode === 'en-only');
  lyrics.classList.toggle('is-silent', !line);
  if (!line) {
    ['trick-heart-jp', 'trick-heart-en', 'trick-heart-romaji'].forEach(id => {
      const element = $(id);
      if (element) element.replaceChildren();
    });
    return;
  }
  trickHeartWordLanes = [
    renderTrickHeartLane('trick-heart-jp', line.jp, line, 'ja'),
    renderTrickHeartLane('trick-heart-en', line.en, line, 'en'),
    renderTrickHeartLane('trick-heart-romaji', line.romaji, line, 'romaji')
  ];
}

function updateTrickHeartLyrics(time = currentCalibratedTime(), force = false) {
  if (!trickHeartSceneActive) return;
  const data = supportedLyricsData;
  if (!data) return;
  const config = supportedLyricTrackForSong();
  const lines = config?.variant ? data?.variants?.[config.variant]?.lines : data.lines;
  const sectionIndex = data.sections.findIndex(section => time >= section.start && time < section.end);
  if (force || sectionIndex !== supportedLyricsSectionIndex) {
    supportedLyricsSectionIndex = sectionIndex;
    const section = data.sections[sectionIndex] || data.sections[data.sections.length - 1];
    const sectionLabel = $('trick-heart-section');
    if (sectionLabel) sectionLabel.textContent = section?.short || 'TRICK HEART';
  }
  const lineIndex = (lines || []).findIndex(line => time >= line.start && time < line.end);
  if (force || lineIndex !== supportedLyricsLineIndex) {
    supportedLyricsLineIndex = lineIndex;
    renderTrickHeartLine(lineIndex, data);
  }
  trickHeartWordLanes.forEach(words => updateTimedWordStates(words, time));
}

function setTrickHeartOverlayActive(active, song = currentSong()) {
  const nextActive = !!active && usesParallelLyrics(song);
  const config = nextActive ? supportedLyricTrackForSong(song) : null;
  const nextKey = config?.key || '';
  const overlay = $('trick-heart-overlay');
  if (overlay) overlay.classList.toggle('hidden', !nextActive);
  if (trickHeartSceneActive === nextActive && parallelLyricsActiveKey === nextKey) return;
  trickHeartSceneActive = nextActive;
  parallelLyricsActiveKey = nextKey;
  supportedLyricsLineIndex = -2;
  supportedLyricsSectionIndex = -2;
  trickHeartWordLanes = [];
  if (nextActive) {
    if ($('trick-heart-title')) $('trick-heart-title').textContent = config?.lyricTitle || 'LYRICS';
    if (overlay) {
      overlay.dataset.theme = config?.visualTheme || config?.scene || 'trick-heart';
      overlay.dataset.languageMode = config?.languageMode || 'parallel';
      overlay.classList.toggle('hide-section', !!config?.hideSection);
    }
    loadSupportedLyrics(config);
    updateTrickHeartLyrics(currentCalibratedTime(), true);
    scheduleNowLayoutSync();
  } else {
    renderTrickHeartLine(-1, null);
  }
}

function decodedOneMoreBiteEnvelope(analysis, name) {
  if (!analysis) return [];
  const cacheKey = `_${name}Values`;
  if (analysis[cacheKey]) return analysis[cacheKey];
  if (Array.isArray(analysis[name])) return analysis[name];
  const encoded = analysis[`${name}Base64`];
  if (!encoded) return [];
  try {
    const binary = atob(encoded);
    const values = Uint8Array.from(binary, char => char.charCodeAt(0));
    Object.defineProperty(analysis, cacheKey, { value: values, enumerable: false });
    return values;
  } catch (error) {
    console.warn(`Could not decode One More Bite ${name} envelope:`, error);
    return [];
  }
}

function oneMoreBiteAnalysisAt(time) {
  const analysis = supportedLyricsData?.analysis;
  const energyValues = decodedOneMoreBiteEnvelope(analysis, 'energy');
  const onsetValues = decodedOneMoreBiteEnvelope(analysis, 'onsets');
  if (!analysis?.step || !energyValues.length) {
    return { energy: 0, onset: 0 };
  }
  const position = clamp(0, energyValues.length - 1, time / analysis.step);
  const lower = Math.floor(position);
  const upper = Math.min(energyValues.length - 1, lower + 1);
  const mix = position - lower;
  const sample = values => {
    if (!values?.length) return 0;
    return ((values[lower] || 0) * (1 - mix) + (values[upper] || 0) * mix) / 100;
  };
  const onset = Math.max(
    sample(onsetValues),
    (onsetValues[Math.max(0, lower - 1)] || 0) / 125,
    (onsetValues[Math.max(0, lower - 2)] || 0) / 165
  );
  return { energy: sample(energyValues), onset: clamp(0, 1, onset) };
}

function oneMoreBiteBeatPeaks(analysis) {
  if (!analysis?.step) return [];
  if (analysis._beatPeaks) return analysis._beatPeaks;
  const values = decodedOneMoreBiteEnvelope(analysis, 'onsets');
  if (!values.length) return [];
  const minGap = Math.max(2, Math.round(0.28 / analysis.step));
  const peaks = [];
  for (let index = 2; index < values.length - 2; index++) {
    const strength = values[index] / 100;
    if (strength < 0.48) continue;
    if (values[index] < values[index - 1] || values[index] < values[index + 1]) continue;
    if (values[index] < values[index - 2] || values[index] < values[index + 2]) continue;
    const previous = peaks[peaks.length - 1];
    if (previous && index - previous.index < minGap) {
      if (strength > previous.strength) peaks[peaks.length - 1] = { index, strength };
      continue;
    }
    peaks.push({ index, strength });
  }
  const timedPeaks = peaks.map((peak, ordinal) => ({
    ...peak,
    ordinal,
    time: peak.index * analysis.step
  }));
  Object.defineProperty(analysis, '_beatPeaks', { value: timedPeaks, enumerable: false });
  return timedPeaks;
}

function oneMoreBiteBeatsAt(time, chorus) {
  const analysis = supportedLyricsData?.analysis;
  const peaks = oneMoreBiteBeatPeaks(analysis);
  const threshold = chorus ? 0.58 : 0.84;
  const duration = chorus ? 1.25 : 0.68;
  const active = [];
  for (let index = peaks.length - 1; index >= 0; index--) {
    const peak = peaks[index];
    const age = time - peak.time;
    if (age < -0.04) continue;
    if (age > duration) break;
    if (peak.strength < threshold) continue;
    const directionIndex = Math.floor(peak.ordinal / 4) % 4;
    const directions = [
      { x: 1, y: 0 },
      { x: 0, y: -1 },
      { x: -1, y: 0 },
      { x: 0, y: 1 }
    ];
    const progress = clamp(0, 1, Math.max(0, age) / duration);
    const strengthScale = 0.42 + smoothStep(threshold, 1, peak.strength) * 0.58;
    const entrance = smoothStep(0, 0.07, progress);
    const exit = 1 - smoothStep(0.62, 1, progress);
    active.push({
      ...peak,
      age: Math.max(0, age),
      duration,
      direction: directions[directionIndex],
      progress,
      life: entrance * exit,
      impact: strengthScale * entrance * exit
    });
  }
  return active.reverse();
}

function renderOneMoreBiteLine(index, data) {
  const current = $('omb-lyric-current');
  const previous = $('omb-lyric-previous');
  const next = $('omb-lyric-next');
  if (!current || !previous || !next) return;
  supportedLyricsWordNodes = [];
  current.replaceChildren();
  const line = index >= 0 ? data.lines[index] : null;
  if (!line) {
    const note = document.createElement('span');
    note.className = 'omb-instrumental';
    note.textContent = oneMoreBiteInterludeText(currentCalibratedTime(), data);
    current.appendChild(note);
    current.classList.remove('is-aside');
    const nextIndex = data.lines.findIndex(item => item.start > currentCalibratedTime());
    previous.textContent = '';
    next.textContent = nextIndex >= 0 ? data.lines[nextIndex].text : '';
    return;
  }
  current.classList.toggle('is-aside', !!line.aside);
  measuredWordTimings(line).forEach((timing, wordIndex) => {
    if (wordIndex) current.appendChild(document.createTextNode(' '));
    const span = document.createElement('span');
    span.className = 'omb-word';
    span.textContent = timing.word;
    current.appendChild(span);
    supportedLyricsWordNodes.push({ ...timing, element: span });
  });
  previous.textContent = data.lines[index - 1]?.text || '';
  next.textContent = data.lines[index + 1]?.text || '';
}

function updateOneMoreBiteLyrics(time = currentCalibratedTime(), force = false) {
  if (!oneMoreBiteSceneActive) return;
  const theater = $('omb-theater');
  if (!theater) return;
  const duration = supportedLyricsData?.duration || effectiveDuration() || 194.049;
  const pct = clamp(0, 1, time / duration);
  theater.style.setProperty('--omb-progress', `${(pct * 100).toFixed(3)}%`);
  const progress = $('omb-progress-fill');
  if (progress) progress.style.width = `${(pct * 100).toFixed(3)}%`;
  const cur = $('omb-time-current');
  const total = $('omb-time-total');
  if (cur) cur.textContent = fmtTime(time);
  if (total) total.textContent = fmtTime(duration);
  if (!supportedLyricsData) return;

  const data = supportedLyricsData;
  const sectionIndex = data.sections.findIndex(section => time >= section.start && time < section.end);
  if (force || sectionIndex !== supportedLyricsSectionIndex) {
    supportedLyricsSectionIndex = sectionIndex;
    const section = data.sections[sectionIndex] || data.sections[data.sections.length - 1];
    if ($('omb-section')) $('omb-section').textContent = section?.name || 'One More Bite';
    if ($('omb-status')) $('omb-status').textContent = section?.short || 'ONE MORE BITE';
    if ($('omb-course-number')) $('omb-course-number').textContent = String(Math.max(1, sectionIndex + 1)).padStart(2, '0');
    theater.classList.toggle('is-chorus', !!section?.short?.includes('CHORUS'));
  }

  const lineIndex = activeLyricLineIndex(data.lines, time);
  if (force || lineIndex !== supportedLyricsLineIndex) {
    supportedLyricsLineIndex = lineIndex;
    renderOneMoreBiteLine(lineIndex, data);
  }
  updateTimedWordStates(supportedLyricsWordNodes, time);
}

function setOneMoreBiteTheaterActive(active, song = currentSong()) {
  const nextActive = !!active && isOneMoreBiteSong(song);
  const theater = $('omb-theater');
  document.body.classList.toggle('omb-theater-active', nextActive);
  if (theater) theater.classList.toggle('hidden', !nextActive);
  if (oneMoreBiteSceneActive === nextActive) return;
  oneMoreBiteSceneActive = nextActive;
  supportedLyricsLineIndex = -2;
  supportedLyricsSectionIndex = -2;
  supportedLyricsWordNodes = [];
  if (nextActive) {
    const config = supportedLyricTrackForSong(song);
    loadSupportedLyrics(config);
    updateOneMoreBiteLyrics(currentCalibratedTime(), true);
    drawOneMoreBiteFx({ glow: 0, motion: 0, rise: 0 }, currentCalibratedTime());
    scheduleNowLayoutSync();
  }
}

function heroStoryTimelineTime(audioTime, variant = heroStoryVariant()) {
  if (variant !== 'rie') return Math.max(0, audioTime);
  const points = supportedLyricsData?.timing?.rieOffset;
  if (!Array.isArray(points) || !points.length) return Math.max(0, audioTime - 0.25);
  let left = points[0];
  let right = points[points.length - 1];
  for (let index = 1; index < points.length; index++) {
    if (audioTime <= points[index].at) {
      right = points[index];
      left = points[index - 1];
      break;
    }
  }
  const span = Math.max(0.001, right.at - left.at);
  const mix = clamp(0, 1, (audioTime - left.at) / span);
  const offset = left.seconds + (right.seconds - left.seconds) * mix;
  return Math.max(0, audioTime - offset);
}

function heroStoryAnalysisProfile(variant = heroStoryVariant()) {
  return supportedLyricsData?.analysis?.[variant] || supportedLyricsData?.analysis?.mili || null;
}

function heroStoryAnalysisAt(audioTime, variant = heroStoryVariant()) {
  const analysis = heroStoryAnalysisProfile(variant);
  const energyValues = decodedOneMoreBiteEnvelope(analysis, 'energy');
  const onsetValues = decodedOneMoreBiteEnvelope(analysis, 'onsets');
  if (!analysis?.step || !energyValues.length) return { energy: 0, onset: 0 };
  const position = clamp(0, energyValues.length - 1, audioTime / analysis.step);
  const lower = Math.floor(position);
  const upper = Math.min(energyValues.length - 1, lower + 1);
  const mix = position - lower;
  const sample = values => {
    if (!values?.length) return 0;
    return ((values[lower] || 0) * (1 - mix) + (values[upper] || 0) * mix) / 100;
  };
  return {
    energy: clamp(0, 1, sample(energyValues)),
    onset: clamp(0, 1, Math.max(sample(onsetValues), (onsetValues[Math.max(0, lower - 1)] || 0) / 130))
  };
}

function heroStoryInterludeText(time, data) {
  const section = data?.sections?.find(item => time >= item.start && time < item.end);
  const notes = [
    'Count the steps into the story.',
    'The hills still believe in heroes.',
    'Devotion becomes a script.',
    'Rain finds the painted surface.',
    'A name echoes inside the void.',
    'The same scene turns again.',
    'The system assigns its parts.',
    'Stand without the borrowed title.',
    'Choose what justice means.',
    'The stage remembers the choice.'
  ];
  return notes[section?.phase ?? 0] || 'The story waits for its next line.';
}

function renderHeroStoryLine(index, data, timelineTime) {
  const current = $('hero-story-current');
  const previous = $('hero-story-previous');
  const next = $('hero-story-next');
  if (!current || !previous || !next) return;
  supportedLyricsWordNodes = [];
  current.replaceChildren();
  const line = index >= 0 ? data.lines[index] : null;
  if (!line) {
    const note = document.createElement('span');
    note.className = 'hero-story-instrumental';
    note.textContent = heroStoryInterludeText(timelineTime, data);
    current.appendChild(note);
    current.classList.remove('is-aside');
    const nextIndex = data.lines.findIndex(item => item.start > timelineTime);
    previous.textContent = '';
    next.textContent = nextIndex >= 0 ? data.lines[nextIndex].text : '';
    return;
  }
  current.classList.toggle('is-aside', !!line.aside);
  measuredWordTimings(line).forEach((timing, wordIndex) => {
    if (wordIndex) current.appendChild(document.createTextNode(' '));
    const span = document.createElement('span');
    span.className = 'hero-story-word';
    span.textContent = timing.word;
    current.appendChild(span);
    supportedLyricsWordNodes.push({ ...timing, element: span });
  });
  previous.textContent = data.lines[index - 1]?.text || '';
  next.textContent = data.lines[index + 1]?.text || '';
}

function updateHeroStoryLyrics(audioTime = currentCalibratedTime(), force = false) {
  if (!heroStorySceneActive) return;
  const theater = $('hero-story-theater');
  if (!theater) return;
  const variant = heroStoryVariant();
  const timelineTime = heroStoryTimelineTime(audioTime, variant);
  const duration = effectiveDuration() || supportedLyricsData?.duration || 214.9;
  const pct = clamp(0, 1, audioTime / duration);
  theater.style.setProperty('--hero-story-progress', `${(pct * 100).toFixed(3)}%`);
  const progress = $('hero-story-progress-fill');
  if (progress) progress.style.width = `${(pct * 100).toFixed(3)}%`;
  if ($('hero-story-time-current')) $('hero-story-time-current').textContent = fmtTime(audioTime);
  if ($('hero-story-time-total')) $('hero-story-time-total').textContent = fmtTime(duration);
  if ($('hero-story-artist')) {
    $('hero-story-artist').textContent = variant === 'rie' ? 'HIMEMIYA RIE / MILI COVER' : 'MILI / ORIGINAL';
  }
  if (!supportedLyricsData) return;

  const data = supportedLyricsData;
  const sectionIndex = data.sections.findIndex(section => timelineTime >= section.start && timelineTime < section.end);
  const section = data.sections[sectionIndex] || data.sections[data.sections.length - 1];
  if (force || sectionIndex !== supportedLyricsSectionIndex) {
    supportedLyricsSectionIndex = sectionIndex;
    if ($('hero-story-section')) $('hero-story-section').textContent = section?.name || 'Hero';
    if ($('hero-story-status')) $('hero-story-status').textContent = section?.short || 'HERO';
    if ($('hero-story-act-number')) $('hero-story-act-number').textContent = String(Math.max(1, sectionIndex + 1)).padStart(2, '0');
    theater.dataset.phase = String(section?.phase ?? 0);
    theater.classList.toggle('is-void', section?.phase === 4);
    theater.classList.toggle('is-resolve', (section?.phase ?? 0) >= 7 && (section?.phase ?? 0) <= 8);
  }

  const lineIndex = activeLyricLineIndex(data.lines, timelineTime);
  if (force || lineIndex !== supportedLyricsLineIndex) {
    supportedLyricsLineIndex = lineIndex;
    renderHeroStoryLine(lineIndex, data, timelineTime);
  }
  updateTimedWordStates(supportedLyricsWordNodes, timelineTime);
}

function setHeroStoryTheaterActive(active, song = currentSong()) {
  const nextActive = !!active && isHeroStorySong(song);
  const config = nextActive ? supportedLyricTrackForSong(song) : null;
  const theater = $('hero-story-theater');
  document.body.classList.toggle('hero-story-active', nextActive);
  if (theater) theater.classList.toggle('hidden', !nextActive);
  if (heroStorySceneActive === nextActive && (!nextActive || supportedLyricsSongKey === config?.key)) return;
  heroStorySceneActive = nextActive;
  supportedLyricsLineIndex = -2;
  supportedLyricsSectionIndex = -2;
  supportedLyricsWordNodes = [];
  if (nextActive) {
    loadSupportedLyrics(config);
    updateHeroStoryLyrics(currentCalibratedTime(), true);
    drawHeroStoryFx({ glow: 0, motion: 0, rise: 0 }, currentCalibratedTime());
    scheduleNowLayoutSync();
  }
}

function encoreCanonicalTime(audioTime, variant = encoreDanceVariant()) {
  const offset = variant === 'en' ? (supportedLyricsData?.timing?.enOffset ?? 0.05) : 0;
  return Math.max(0, audioTime - offset);
}

function encoreVariantData(variant = encoreDanceVariant()) {
  return supportedLyricsData?.variants?.[variant] || null;
}

function encoreAnalysisProfile(variant = encoreDanceVariant()) {
  return supportedLyricsData?.analysis?.[variant] || supportedLyricsData?.analysis?.jp || null;
}

function encoreAnalysisAt(audioTime, variant = encoreDanceVariant()) {
  const analysis = encoreAnalysisProfile(variant);
  const energyValues = decodedOneMoreBiteEnvelope(analysis, 'energy');
  const onsetValues = decodedOneMoreBiteEnvelope(analysis, 'onsets');
  if (!analysis?.step || !energyValues.length) return { energy: 0, onset: 0 };
  const position = clamp(0, energyValues.length - 1, audioTime / analysis.step);
  const lower = Math.floor(position);
  const upper = Math.min(energyValues.length - 1, lower + 1);
  const mix = position - lower;
  const sample = values => {
    if (!values?.length) return 0;
    return ((values[lower] || 0) * (1 - mix) + (values[upper] || 0) * mix) / 100;
  };
  return {
    energy: clamp(0, 1, sample(energyValues)),
    onset: clamp(0, 1, Math.max(sample(onsetValues), (onsetValues[Math.max(0, lower - 1)] || 0) / 126))
  };
}

function encoreInterludeText(time, data) {
  const section = data?.sections?.find(item => time >= item.start && time < item.end);
  const notes = [
    'Signal warming. Curtain still closed.',
    'Streetlights skip in quarter notes.',
    'The first encore tears open the night.',
    'Moonlight holds the frame.',
    'A quieter signal crosses the water.',
    'Love loops until the pixels give way.',
    'No lyrics. Just redline motion.',
    'Open the final chorus at full voltage.',
    'Carry the chorus through every amends.',
    'Send the final request through the crowd.',
    'Let the chorus leave a bright afterimage.'
  ];
  return notes[section?.phase ?? 0] || 'Waiting for the next signal.';
}

function renderEncoreLine(index, variantData, audioTime) {
  const current = $('encore-current');
  const previous = $('encore-previous');
  const next = $('encore-next');
  if (!current || !previous || !next) return;
  supportedLyricsWordNodes = [];
  current.replaceChildren();
  const lines = variantData?.lines || [];
  const line = index >= 0 ? lines[index] : null;
  if (!line) {
    const note = document.createElement('span');
    note.className = 'encore-instrumental';
    note.textContent = encoreInterludeText(encoreCanonicalTime(audioTime), supportedLyricsData);
    current.appendChild(note);
    current.classList.remove('is-aside');
    const nextIndex = lines.findIndex(item => item.start > audioTime);
    previous.textContent = '';
    next.textContent = nextIndex >= 0 ? lines[nextIndex].text : '';
    return;
  }
  current.classList.toggle('is-aside', !!line.aside);
  const timings = measuredWordTimings(line);
  timings.forEach((timing, wordIndex) => {
    if (wordIndex && variantData.language !== 'ja') current.appendChild(document.createTextNode(' '));
    const span = document.createElement('span');
    span.className = 'encore-word';
    span.textContent = timing.word;
    current.appendChild(span);
    supportedLyricsWordNodes.push({ ...timing, element: span });
  });
  previous.textContent = lines[index - 1]?.text || '';
  next.textContent = lines[index + 1]?.text || '';
}

function updateEncoreDanceLyrics(audioTime = currentCalibratedTime(), force = false) {
  if (!encoreSceneActive) return;
  if (supportedLyricTrackForSong()?.scene !== 'encore-dance') return;
  const theater = $('encore-theater');
  if (!theater) return;
  const variant = encoreDanceVariant();
  const canonicalTime = encoreCanonicalTime(audioTime, variant);
  const duration = effectiveDuration() || supportedLyricsData?.duration || 137.23;
  const pct = clamp(0, 1, audioTime / duration);
  theater.style.setProperty('--encore-progress', `${(pct * 100).toFixed(3)}%`);
  if ($('encore-progress-fill')) $('encore-progress-fill').style.width = `${(pct * 100).toFixed(3)}%`;
  if ($('encore-time-current')) $('encore-time-current').textContent = fmtTime(audioTime);
  if ($('encore-time-total')) $('encore-time-total').textContent = fmtTime(duration);
  const variantData = encoreVariantData(variant);
  if ($('encore-artist')) $('encore-artist').textContent = variantData?.label || 'MIMI / KASANE TETO SV';
  if ($('encore-language')) $('encore-language').textContent = variant === 'en' ? 'ENGLISH SIGNAL' : 'JAPANESE SIGNAL';
  theater.dataset.variant = variant;
  theater.dataset.language = variantData?.language || (variant === 'en' ? 'en' : 'ja');
  if (!supportedLyricsData || !variantData) return;

  const data = supportedLyricsData;
  const sectionIndex = data.sections.findIndex(section => canonicalTime >= section.start && canonicalTime < section.end);
  const section = data.sections[sectionIndex] || data.sections[data.sections.length - 1];
  if (force || sectionIndex !== supportedLyricsSectionIndex) {
    supportedLyricsSectionIndex = sectionIndex;
    if ($('encore-section')) $('encore-section').textContent = section?.name || 'Encore Dance';
    if ($('encore-status')) $('encore-status').textContent = section?.short || 'ENCORE';
    if ($('encore-scene-number')) $('encore-scene-number').textContent = String(Math.max(1, sectionIndex + 1)).padStart(2, '0');
    theater.dataset.phase = String(section?.phase ?? 0);
    theater.classList.toggle('is-chorus', !!section?.chorus || [2, 5, 7, 8, 9, 10].includes(section?.phase));
    theater.classList.toggle('is-break', section?.phase === 6);
  }

  const lines = variantData.lines || [];
  const lineIndex = activeLyricLineIndex(lines, audioTime);
  if (force || lineIndex !== supportedLyricsLineIndex) {
    supportedLyricsLineIndex = lineIndex;
    renderEncoreLine(lineIndex, variantData, audioTime);
  }
  updateTimedWordStates(supportedLyricsWordNodes, audioTime);
}

function setEncoreTheaterActive(active, song = currentSong()) {
  const nextActive = !!active && isEncoreDanceSong(song);
  const config = nextActive ? supportedLyricTrackForSong(song) : null;
  const theater = $('encore-theater');
  document.body.classList.toggle('encore-theater-active', nextActive);
  if (theater) theater.classList.toggle('hidden', !nextActive);
  if (encoreSceneActive === nextActive && (!nextActive || supportedLyricsSongKey === config?.key)) return;
  encoreSceneActive = nextActive;
  if (nextActive) {
    loadSupportedLyrics(config);
    supportedLyricsLineIndex = -2;
    supportedLyricsSectionIndex = -2;
    supportedLyricsWordNodes = [];
    drawEncoreDanceFx({ glow: 0, motion: 0, rise: 0 }, currentCalibratedTime());
    scheduleNowLayoutSync();
  }
}

const STORY_INTERLUDES = {
  waiting: ['The room holds its breath.', 'Clouds pass the window.', 'Tomorrow turns another tooth.', 'Petals find the current.', 'The clock keeps faith.', 'Morning reaches the desk.', 'The curtain is all light.'],
  violet: ['Two futures share one frame.', 'The mirror remembers first.', 'Pain acquires an orbit.', 'The thread pulls taut.', 'Nothing deletes cleanly.', 'A white interval.', 'The orbit reverses.', 'Two answers remain.', 'Violet outlives the message.'],
  compass: ['One star, no bearing.', 'A gold cord crosses the mirror sea.', 'The needle disappears below.', 'Certainty divides the water.', 'Curiosity becomes north.', 'The cord pulls against the current.', 'Gold outruns the storm.', 'The tide answers four times.', 'One light remains.'],
  celebration: ['Creation enters the room.', 'The sphere finds the count.', 'Clap. Stomp. Let the room open.', 'Every voice becomes a facet.', 'Three names orbit one light.', 'Today refuses to wait.', 'Freedom throws back the doors.', 'Every witness joins the floor.', 'One last starburst.'],
  psalm: ['Praise breaks the horizon.', 'The heavens begin in wonder.', 'Known beneath an enormous sky.', 'The horizon learns the Name.', 'Praise becomes constellation.', 'A stronghold made of voices.', 'Yahweh across the firmament.', 'The whole sky opens.', 'Majesty fills the earth.', 'Every star joins the answer.', 'The desert keeps the light.'],
  dusty: ['Orange type above the canyon.', 'A message waits between stone walls.', 'Every screen asks for another minute.', 'The canyon opens like a book.', 'Glass goes dark between the cliffs.', 'One life finds the narrow way.', 'Pages outrun the idols.', 'The mountain holds one long breath.', 'An old friend returns to the path.', 'The whole Word catches fire.', 'Dust settles behind the light.'],
  'window-jp': ['Doors closing.', 'Old voices fall behind.', 'Somewhere is enough.', 'A warm stop between stations.', 'The glass updates the present.', 'Forward is a direction.', 'City lights become reflections.', 'The last signal passes.'],
  'window-en': ['Doors closing.', 'Old voices fall behind.', 'Somewhere is enough.', 'A warm stop between stations.', 'The glass updates the present.', 'Forward is a direction.', 'City lights become reflections.', 'The last signal passes.']
};

const STORY_PEAK_PHASES = {
  waiting: [2, 5],
  violet: [2, 4, 7],
  compass: [2, 4, 5, 6],
  celebration: [2, 3, 6, 7, 8],
  psalm: [2, 3, 5, 6, 7, 8],
  dusty: [3, 6, 9],
  'window-jp': [2, 5],
  'window-en': [2, 5]
};

function storyTheaterAnalysisAt(time) {
  const analysis = supportedLyricsData?.analysis;
  const energyValues = decodedOneMoreBiteEnvelope(analysis, 'energy');
  const onsetValues = decodedOneMoreBiteEnvelope(analysis, 'onsets');
  if (!analysis?.step || !energyValues.length) return { energy: 0, onset: 0 };
  const position = clamp(0, energyValues.length - 1, time / analysis.step);
  const lower = Math.floor(position);
  const upper = Math.min(energyValues.length - 1, lower + 1);
  const mix = position - lower;
  const sample = values => ((values[lower] || 0) * (1 - mix) + (values[upper] || 0) * mix) / 100;
  return {
    energy: clamp(0, 1, sample(energyValues)),
    onset: clamp(0, 1, Math.max(sample(onsetValues), (onsetValues[Math.max(0, lower - 1)] || 0) / 118))
  };
}

function storyTheaterBeatAt(time) {
  const bpm = supportedLyricsData?.bpm || 120;
  const period = 60 / bpm;
  const position = Math.max(0, (time - (supportedLyricsData?.beatOffset || 0)) / period);
  const phase = position - Math.floor(position);
  return { index: Math.floor(position), phase, pulse: Math.pow(1 - phase, 5.2) };
}

function storyInterludeText(time, data) {
  const sectionIndex = data?.sections?.findIndex(section => time >= section.start && time < section.end) ?? -1;
  const notes = STORY_INTERLUDES[storyTheaterVariant()] || STORY_INTERLUDES.waiting;
  return notes[Math.max(0, sectionIndex)] || notes[notes.length - 1];
}

function renderStoryTheaterLine(index, data, time) {
  const current = $('story-current');
  const previous = $('story-previous');
  const next = $('story-next');
  if (!current || !previous || !next) return;
  supportedLyricsWordNodes = [];
  storyLyricsWordLanes = [];
  current.replaceChildren();
  current.classList.remove('is-duet');
  const line = index >= 0 ? data.lines[index] : null;
  const translation = line && data.language === 'ja' ? data.translations?.[index] : null;
  const multilingual = !!(translation?.romaji && translation?.en);
  current.classList.toggle('is-multilingual', multilingual);
  previous.hidden = multilingual;
  next.hidden = multilingual;
  if (!line) {
    if (storyTheaterVariant().startsWith('window-')) {
      previous.textContent = '';
      next.textContent = '';
      previous.hidden = next.hidden = true;
      return;
    }
    const note = document.createElement('span');
    note.className = 'story-instrumental';
    note.textContent = storyInterludeText(time, data);
    current.appendChild(note);
    const nextIndex = data.lines.findIndex(item => item.start > time);
    previous.textContent = '';
    next.textContent = nextIndex >= 0 ? data.lines[nextIndex].text : '';
    return;
  }
  const explicitVoices = Array.isArray(line.voices) ? line.voices.filter(voice => voice?.text?.trim()) : [];
  const autoSplitVoices = storyTheaterVariant() === 'violet';
  const slashVoices = autoSplitVoices
    ? line.text.split(/\s+\/\s+/).map(text => text.trim()).filter(Boolean)
    : [line.text];
  const parenthetical = autoSplitVoices ? line.text.match(/^(.+?)\s*\(([^()]+)\)\s*$/) : null;
  const voices = explicitVoices.length
    ? explicitVoices
    : slashVoices.length > 1
      ? slashVoices.map(text => ({ text, start: line.start, end: line.end }))
      : parenthetical
        ? [
            { text: parenthetical[1].trim(), start: line.start, end: line.end },
            { text: parenthetical[2].trim(), start: line.start, end: line.end }
          ]
        : [{ ...line, text: line.text }];
  current.classList.toggle('is-duet', voices.length > 1);
  voices.forEach((voice, voiceIndex) => {
    const vocalLine = document.createElement('span');
    vocalLine.className = 'story-vocal-line';
    vocalLine.dataset.voice = String(voiceIndex);
    const voiceTiming = {
      text: voice.text,
      start: Number.isFinite(voice.start) ? voice.start : line.start,
      end: Number.isFinite(voice.end) ? voice.end : line.end,
      words: voice.words
    };
    const laneNodes = [];
    measuredWordTimings(voiceTiming).forEach((timing, wordIndex) => {
      if (wordIndex && data.language !== 'ja') vocalLine.appendChild(document.createTextNode(' '));
      const span = document.createElement('span');
      span.className = 'story-word';
      span.textContent = timing.word;
      vocalLine.appendChild(span);
      const node = { ...timing, element: span };
      laneNodes.push(node);
      supportedLyricsWordNodes.push(node);
    });
    storyLyricsWordLanes.push(laneNodes);
    current.appendChild(vocalLine);
  });
  if (multilingual) {
    for (const [language, text] of [['romaji', translation.romaji], ['en', translation.en]]) {
      const companion = document.createElement('span');
      companion.className = `story-translation story-translation-${language}`;
      companion.lang = language === 'romaji' ? 'ja-Latn' : 'en';
      if (language === 'romaji' && translation.words?.length) {
        const laneNodes = [];
        measuredWordTimings({ start: line.start, end: line.end, words: translation.words }).forEach((timing, wordIndex) => {
          if (wordIndex) companion.appendChild(document.createTextNode(' '));
          const span = document.createElement('span');
          span.className = 'story-word';
          span.textContent = timing.word;
          companion.appendChild(span);
          laneNodes.push({ ...timing, element: span });
        });
        storyLyricsWordLanes.push(laneNodes);
      } else {
        // A meaning translation has no separately sung word onsets.
        companion.textContent = text;
      }
      current.appendChild(companion);
    }
  }
  previous.textContent = data.lines[index - 1]?.text || '';
  next.textContent = data.lines[index + 1]?.text || '';
}

function activeLyricLineIndex(lines, time) {
  // Prefer the newest started line; fades must not extend its timing interval.
  for (let index = lines.length - 1; index >= 0; index--) {
    if (time >= lines[index].start && time < lines[index].end) return index;
  }
  return -1;
}

function updateStoryTheaterLyrics(time = currentCalibratedTime(), force = false) {
  if (!storyTheaterSceneActive) return;
  const theater = $('story-theater');
  if (!theater) return;
  const data = supportedLyricsData;
  const duration = effectiveDuration() || data?.duration || 180;
  const pct = clamp(0, 1, time / duration);
  theater.style.setProperty('--story-progress', `${(pct * 100).toFixed(3)}%`);
  if ($('story-progress-fill')) $('story-progress-fill').style.width = `${(pct * 100).toFixed(3)}%`;
  if ($('story-time-current')) $('story-time-current').textContent = fmtTime(time);
  if ($('story-time-total')) $('story-time-total').textContent = fmtTime(duration);
  if (!data) return;

  const variant = storyTheaterVariant();
  theater.dataset.story = variant;
  if ($('story-artist')) $('story-artist').textContent = data.artist || '';
  if ($('story-title')) $('story-title').textContent = data.song || '';
  if ($('story-footer-left')) $('story-footer-left').textContent = `${Math.round(data.bpm || 0)} BPM / ${(data.key || '').toUpperCase()}`;
  if ($('story-footer-right')) $('story-footer-right').textContent = data.footer || '';

  const sectionIndex = data.sections.findIndex(section => time >= section.start && time < section.end);
  const section = data.sections[sectionIndex] || data.sections[data.sections.length - 1];
  if (force || sectionIndex !== supportedLyricsSectionIndex) {
    supportedLyricsSectionIndex = sectionIndex;
    if ($('story-section')) $('story-section').textContent = section?.name || data.song;
    if ($('story-status')) $('story-status').textContent = section?.short || 'STORY';
    if ($('story-act-number')) $('story-act-number').textContent = String(Math.max(1, sectionIndex + 1)).padStart(2, '0');
    theater.dataset.phase = String(section?.phase ?? 0);
    theater.classList.toggle('is-peak', !!STORY_PEAK_PHASES[variant]?.includes(section?.phase ?? 0));
  }

  const lineIndex = activeLyricLineIndex(data.lines, time);
  if (force || lineIndex !== supportedLyricsLineIndex) {
    supportedLyricsLineIndex = lineIndex;
    renderStoryTheaterLine(lineIndex, data, time);
  }
  if (storyLyricsWordLanes.length) {
    storyLyricsWordLanes.forEach(lane => updateTimedWordStates(lane, time));
  } else {
    updateTimedWordStates(supportedLyricsWordNodes, time);
  }
}

function setStoryTheaterActive(active, song = currentSong()) {
  const nextActive = !!active && isStoryTheaterSong(song);
  const theater = $('story-theater');
  const config = nextActive ? supportedLyricTrackForSong(song) : null;
  document.body.classList.toggle('story-theater-active', nextActive);
  if (theater) theater.classList.toggle('hidden', !nextActive);
  if (storyTheaterSceneActive === nextActive && (!nextActive || supportedLyricsSongKey === config?.key)) return;
  storyTheaterSceneActive = nextActive;
  supportedLyricsLineIndex = -2;
  supportedLyricsSectionIndex = -2;
  supportedLyricsWordNodes = [];
  storyLyricsWordLanes = [];
  if (nextActive) {
    theater.dataset.story = storyTheaterVariant(song);
    loadSupportedLyrics(config);
    updateStoryTheaterLyrics(currentCalibratedTime(), true);
    drawStoryTheaterFx({ glow: 0, motion: 0, rise: 0 }, currentCalibratedTime());
    scheduleNowLayoutSync();
  }
}

function effectProfileForSong(song = currentSong()) {
  if (!song) return null;
  const direct = SONG_EFFECT_PROFILES[song.path] || SONG_EFFECT_PROFILES[song.id] || SONG_EFFECT_PROFILES[song.name];
  if (direct) return direct;
  // Lofi has its own stretched BPM / section map — never the full-speed 165 profile
  if (isDdfLofiSong(song)) return DDF_LOFI_EFFECT_PROFILE;
  // Any DDF / Traveling Voices cut gets the DDLC BPM profile even if path casing differs
  if (songLooksLikeTravelingVoices(song) || isDdfFamilySong(song)) return DDF_EFFECT_PROFILE;
  return null;
}

function songClockId(song = currentSong()) {
  return song ? (song.id || song.path || song.url || song.name) : null;
}

function nativeAudioDuration() {
  if (mediaTransitionPending) return 0;
  return Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 0;
}

function nativePlaybackTime() {
  return Number.isFinite(audio.currentTime) ? Math.max(0, audio.currentTime) : 0;
}

function effectiveDuration(song = currentSong()) {
  if (!audioElementMatchesCurrentSong(audio)) return 0;
  return Math.max(nativeAudioDuration(), nativePlaybackTime());
}

function calibratedFromNativeTime(nativeTime, song = currentSong()) {
  const time = Number.isFinite(nativeTime) ? nativeTime : 0;
  return Math.max(0, time);
}

function nativeFromCalibratedTime(time, song = currentSong()) {
  const calibratedTime = Number.isFinite(time) ? time : 0;
  return Math.max(0, calibratedTime);
}

function resetCalibratedClock(time = 0, song = currentSong()) {
  calibratedClockSongId = songClockId(song);
  calibratedBaseTime = Math.max(0, time);
  calibratedBasePerf = performance.now() / 1000;
  calibratedClockRunning = false;
}

function ensureCalibratedClock(song = currentSong()) {
  if (calibratedClockSongId !== songClockId(song)) {
    resetCalibratedClock(calibratedFromNativeTime(nativePlaybackTime(), song), song);
  }
}

function currentCalibratedTime(song = currentSong()) {
  ensureCalibratedClock(song);
  if (seekTransaction && !playbackOperationIsCurrent(seekTransaction)) cancelSeekTransaction();
  let time;
  if (seekTransaction) {
    time = seekTransaction.targetTime;
  } else if (audioElementMatchesCurrentSong(audio)) {
    time = nativePlaybackTime();
    calibratedBaseTime = time;
    calibratedBasePerf = performance.now() / 1000;
    calibratedClockRunning = !audio.paused && !audio.seeking && audio.readyState >= 3;
  } else {
    time = calibratedBaseTime;
  }
  const duration = effectiveDuration(song);
  if (duration) time = Math.min(time, duration);
  return Math.max(0, time);
}

function setNativeTimeFromCalibratedClock(time, song = currentSong(), options = {}) {
  const duration = effectiveDuration(song);
  const targetTime = duration ? clamp(0, duration, time) : Math.max(0, time);
  const nativeTarget = nativeFromCalibratedTime(targetTime, song);
  if (!Number.isFinite(nativeTarget)) return false;
  const tolerance = Number.isFinite(options.tolerance) ? options.tolerance : 0.012;
  const diff = Math.abs(nativePlaybackTime() - nativeTarget);
  const shouldSeek = options.force ? diff > 0.001 : diff > tolerance;
  if (shouldSeek) {
    pendingClockSeekTime = targetTime;
    pendingClockSeekStartedAt = performance.now();
    audio.currentTime = nativeTarget;
  } else if (options.force) {
    pendingClockSeekTime = null;
  }
  return true;
}

function syncCalibratedClockToNative(song = currentSong(), options = {}) {
  const wasRunning = calibratedClockRunning;
  let nextTime;
  if (pendingClockSeekTime !== null) {
    nextTime = pendingClockSeekTime;
    if (options.consumePending) pendingClockSeekTime = null;
  } else if (seekTransaction) {
    nextTime = seekTransaction.targetTime;
  } else {
    nextTime = calibratedFromNativeTime(nativePlaybackTime(), song);
    if (options.allowBackward === false && calibratedClockSongId === songClockId(song)) {
      nextTime = Math.max(currentCalibratedTime(song), nextTime);
    }
  }
  resetCalibratedClock(nextTime, song);
  if (wasRunning && !audio.paused && !audio.seeking && audio.readyState >= 3 && options.keepRunning !== false) {
    startCalibratedClock(song);
  }
}

function startCalibratedClock(song = currentSong()) {
  ensureCalibratedClock(song);
  if (pendingClockSeekTime !== null) {
    calibratedBaseTime = pendingClockSeekTime;
  } else if (mediaTransitionPending) {
    calibratedBaseTime = pendingMediaStartTime;
  } else if (!seekTransaction) {
    calibratedBaseTime = nativePlaybackTime();
  }
  calibratedBasePerf = performance.now() / 1000;
  calibratedClockRunning = true;
}

function pauseCalibratedClock(song = currentSong()) {
  ensureCalibratedClock(song);
  calibratedBaseTime = currentCalibratedTime(song);
  calibratedBasePerf = performance.now() / 1000;
  calibratedClockRunning = false;
}

function primeAudioContextForGesture() {
  const ctx = ensureAudioContext();
  if (!ctx || ctx.state !== 'suspended') return Promise.resolve();
  return ctx.resume().catch(err => {
    rememberAudioGraphError(err);
  });
}

function cancelSeekTransaction(resetPointer = true) {
  clearSeekSettleTimer();
  seekTransaction = null;
  if (resetPointer) seekPointerActive = false;
  pendingClockSeekTime = null;
}

function setPlaybackIntent(playing) {
  playbackIntentSerial++;
  playbackWantsToPlay = playing;
  clearTimeout(playbackRetryTimer);
  playbackRetryTimer = 0;
  cancelSeekTransaction();
}

function pausePlayback() {
  setPlaybackIntent(false);
  audio.pause();
  pauseCalibratedClock();
  updatePlaybackVisuals();
}

function playbackOperationIsCurrent(operation) {
  return operation.element === audio
    && operation.attempt === playbackAttemptSerial
    && operation.intent === playbackIntentSerial
    && operation.songId === songClockId();
}

function capturePlaybackOperation() {
  return { element: audio, attempt: playbackAttemptSerial, intent: playbackIntentSerial, songId: songClockId() };
}

function resumeAudioFromCalibratedClock(song = currentSong(), { preserveIntent = false } = {}) {
  if (!song || songClockId(song) !== songClockId()) return Promise.resolve(false);
  if (playbackFailed) {
    playCurrent();
    return Promise.resolve(false);
  }
  if (!preserveIntent) setPlaybackIntent(true);
  if (!playbackWantsToPlay) return Promise.resolve(false);
  ensureCalibratedClock(song);
  calibratedBaseTime = mediaTransitionPending ? pendingMediaStartTime : currentCalibratedTime(song);
  calibratedBasePerf = performance.now() / 1000;
  calibratedClockRunning = false;

  // MUST run before play(): recreating <audio> after play() drops the stream.
  // Also re-apply song URL if element was swapped for native spatial fidelity.
  if (usesNativeAudioPath(song) && (audioSource || analyser)) {
    recreateAudioElementForNativePath();
  }

  // Spatial track: never hang volume on Web Audio graph
  if (usesNativeAudioPath(song) && !audioSource) {
    audio.volume = playerVolume;
  } else {
    audio.volume = analyser && audioCtx?.state === 'running' ? 1 : playerVolume;
  }
  const contextReady = usesNativeAudioPath(song) && !audioSource
    ? Promise.resolve()
    : primeAudioContextForGesture();
  const operation = capturePlaybackOperation();
  const stillCurrent = () => playbackOperationIsCurrent(operation) && playbackWantsToPlay;
  return Promise.resolve(operation.element.play()).then(async result => {
    if (!stillCurrent()) return false;
    await contextReady;
    if (!stillCurrent()) return false;
    await activateAudioGraphIfPossible(stillCurrent);
    if (!stillCurrent()) return false;
    // Re-apply volume after graph decision
    if (usesNativeAudioPath(song) && !audioSource) audio.volume = playerVolume;
    setSpatialSong(song);
    updateTimingDebug();
    return result;
  }).catch(err => {
    if (!stillCurrent()) return false;
    if (err?.name === 'AbortError') {
      playbackWantsToPlay = false;
      updatePlaybackVisuals();
      return false;
    }
    if (!operation.element.error || playbackRetryCount >= 2) playbackWantsToPlay = false;
    updateTimingDebug();
    console.warn('Playback failed:', err);
    showToast('!', 'Playback failed. Press Play to retry.');
    return false;
  });
}

function clearSeekSettleTimer() {
  if (!seekSettleTimer) return;
  clearTimeout(seekSettleTimer);
  seekSettleTimer = null;
}

function noteMediaEvent(name) {
  lastMediaEvent = `${name} @ ${nativePlaybackTime().toFixed(3)}s`;
}

function timingDebugValue(value, digits = 3) {
  return Number.isFinite(value) ? value.toFixed(digits) : String(value);
}

function beginSeekTransaction() {
  if (seekTransaction && playbackOperationIsCurrent(seekTransaction)) return seekTransaction;
  cancelSeekTransaction(false);
  const resumeAfterSeek = !!(audio.src && (playbackWantsToPlay || !audio.paused));
  playbackIntentSerial++;
  playbackWantsToPlay = resumeAfterSeek;
  clearTimeout(playbackRetryTimer);
  seekTransaction = {
    ...capturePlaybackOperation(),
    resumeAfterSeek,
    targetTime: currentCalibratedTime(),
    finishOnSeeked: false,
    startedAt: performance.now(),
  };
  pauseCalibratedClock();
  if (resumeAfterSeek) audio.pause();
  return seekTransaction;
}

function seekTargetFromControl() {
  const duration = effectiveDuration();
  if (!duration) return null;
  return (parseFloat($('seek').value) / 100) * duration;
}

function previewSeekTarget(time) {
  const tx = beginSeekTransaction();
  const duration = effectiveDuration();
  tx.targetTime = duration ? clamp(0, duration, time) : Math.max(0, time);
  pendingClockSeekTime = null;
  resetCalibratedClock(tx.targetTime);
  updatePlaybackVisuals();
}

function commitSeekTransaction(finishOnSeeked = true) {
  if (!seekTransaction) return;
  const tx = seekTransaction;
  if (!playbackOperationIsCurrent(tx)) { cancelSeekTransaction(); return; }
  tx.finishOnSeeked = tx.finishOnSeeked || finishOnSeeked;
  clearSeekSettleTimer();
  resetCalibratedClock(tx.targetTime);
  const nativeTarget = nativeFromCalibratedTime(tx.targetTime);
  const needsSeek = Math.abs(nativePlaybackTime() - nativeTarget) > 0.001;
  if (!setNativeTimeFromCalibratedClock(tx.targetTime, currentSong(), {force: true})) {
    audio.currentTime = nativeTarget;
  }
  if (tx.finishOnSeeked) {
    seekSettleTimer = setTimeout(() => {
      if (seekTransaction !== tx || !playbackOperationIsCurrent(tx)) return;
      if (audio.seeking || Math.abs(nativePlaybackTime() - tx.targetTime) > 0.25) {
        pausePlayback();
        showToast('!', 'Seek did not finish. Try seeking again.');
        return;
      }
      finishSeekTransaction(tx);
    }, needsSeek ? 1200 : 0);
  }
  updatePlaybackVisuals();
}

function finishSeekTransaction(tx = seekTransaction) {
  if (!tx || tx !== seekTransaction) return;
  if (!playbackOperationIsCurrent(tx)) { cancelSeekTransaction(); return; }
  cancelSeekTransaction();
  resetCalibratedClock(tx.targetTime);
  updatePlaybackVisuals();
  if (tx.resumeAfterSeek && playbackWantsToPlay && audio.src) {
    resumeAudioFromCalibratedClock(currentSong(), { preserveIntent: true });
  }
}

function repairTimingState(displayTime) {
  const now = performance.now();
  const nativeTime = nativePlaybackTime();
  let repairedTime = displayTime;
  const nativeAdvanced = nativeTime - lastWatchdogNativeTime;
  const displayAdvanced = displayTime - lastWatchdogDisplayTime;
  const nativeIsPlaying = !!(audio.src && !audio.paused && !audio.seeking && audio.readyState >= 2);

  if (nativeIsPlaying && nativeAdvanced > 0.08 && displayAdvanced < 0.015 && Math.abs(nativeTime - displayTime) > 0.18) {
    clearSeekSettleTimer();
    seekTransaction = null;
    pendingClockSeekTime = null;
    resetCalibratedClock(nativeTime);
    calibratedClockRunning = true;
    repairedTime = nativeTime;
    timingRepairCount++;
    lastTimingRepair = `${new Date().toLocaleTimeString()} snapped ${timingDebugValue(displayTime)} -> ${timingDebugValue(nativeTime)}`;
  }

  if (now - lastWatchdogPerf > 180) {
    lastWatchdogNativeTime = nativeTime;
    lastWatchdogDisplayTime = repairedTime;
    lastWatchdogPerf = now;
  }
  return repairedTime;
}

function updateTimingDebug(displayTime = currentCalibratedTime()) {
  const el = $('timing-debug');
  if (!el) return;
  el.classList.toggle('hidden', !timingDebugEnabled);
  if (!timingDebugEnabled) return;
  const nativeTime = nativePlaybackTime();
  const duration = nativeAudioDuration();
  const txAge = seekTransaction ? `${Math.round(performance.now() - seekTransaction.startedAt)}ms` : 'none';
  const graphMode = analyser ? 'web-audio' : 'native';
  const gainValue = outputGain ? timingDebugValue(outputGain.gain.value, 3) : '-';
  const graphAge = audioGraphActivatedAt ? `${Math.round(performance.now() - audioGraphActivatedAt)}ms` : '-';
  el.textContent = [
    `display: ${timingDebugValue(displayTime)}s`,
    `native:  ${timingDebugValue(nativeTime)}s / ${timingDebugValue(duration)}s`,
    `delta:   ${timingDebugValue(displayTime - nativeTime)}s`,
    `paused:${audio.paused} seeking:${audio.seeking} ended:${audio.ended}`,
    `ready:${audio.readyState} network:${audio.networkState}`,
    `audio:${graphMode} ctx:${audioCtx?.state || 'none'} player:${timingDebugValue(playerVolume, 2)} elem:${timingDebugValue(audio.volume, 2)} muted:${audio.muted} gain:${gainValue}`,
    `graph age:${graphAge} error:${audioGraphError || '-'}`,
    `tx:${seekTransaction ? 'yes' : 'no'} target:${seekTransaction ? timingDebugValue(seekTransaction.targetTime) : '-'} age:${txAge}`,
    `pending:${pendingClockSeekTime === null ? '-' : timingDebugValue(pendingClockSeekTime)} running:${calibratedClockRunning}`,
    `event:${lastMediaEvent}`,
    `repairs:${timingRepairCount} ${lastTimingRepair}`,
  ].join('\n');
}

function effectSectionAt(profile, time) {
  if (!profile || !Number.isFinite(time)) return null;
  const section = (profile.sections || []).find(item => time >= item.start && time <= item.end);
  if (!section) return null;
  const fade = section.fade || 0;
  if (!fade) return {...section, fadeLevel: 1};
  const fadeIn = clamp(0, 1, (time - section.start) / fade);
  const fadeOut = clamp(0, 1, (section.end - time) / fade);
  return {...section, fadeLevel: Math.min(fadeIn, fadeOut)};
}

function beatPulseForProfile(profile, time) {
  if (!profile?.bpm || !Number.isFinite(time)) return 0;
  const beats = Math.max(0, (time - (profile.beatOffset || 0)) * profile.bpm / 60);
  const phase = beats - Math.floor(beats);
  return Math.pow(1 - phase, 4.2);
}

// A failed film temporarily uses its theatre without overwriting the saved choice.
let songVisualModes = loadSongVisualModes();
let unavailableFilmPath = null;

function loadSongVisualModes() {
  try {
    const parsed = JSON.parse(readSetting('vp_song_visual_modes') || '{}');
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch (_) {
    return {};
  }
}

function hasTheatreAndVideo(song = currentSong(), motion = window.SongMotionFx?.track(song)) {
  return !!(song && motion && (motion.sourceFilm || REFERENCE_VIDEO_TRACKS[song.path]));
}

function songVisualMode(song = currentSong(), motion = window.SongMotionFx?.track(song)) {
  if (!hasTheatreAndVideo(song, motion)) return null;
  if (unavailableFilmPath === song.path) return 'theatre';
  const saved = songVisualModes[song.path];
  return saved === 'video' || saved === 'theatre' ? saved : motion.sourceFilm ? 'video' : 'theatre';
}

function setSongVisualMode(mode) {
  const song = currentSong();
  if (!hasTheatreAndVideo(song) || (mode !== 'video' && mode !== 'theatre')) return;
  if (unavailableFilmPath === song.path) unavailableFilmPath = null;
  songVisualModes = { ...songVisualModes, [song.path]: mode };
  writeSetting('vp_song_visual_modes', JSON.stringify(songVisualModes));
  renderedFxTheme = null;
  updateFxState();
  syncReferenceVideo(true);
  scheduleNowLayoutSync();
  if (audio.paused && isNowViewActive()) drawWaveform(true);
}

function syncVisualModeSwitch() {
  const control = $('visual-mode-switch');
  if (!control) return;
  const song = currentSong(), motion = window.SongMotionFx?.track(song);
  const mode = tetoFxEnabled ? songVisualMode(song, motion) : null;
  const link = $('visual-source-upload');
  if (link) {
    link.hidden = !(mode && motion?.sourceFilm);
    if (link.hidden) link.removeAttribute('href');
    else link.href = motion.source;
  }
  control.hidden = !mode;
  if (!mode) return;
  control.querySelectorAll('[data-visual-mode]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.visualMode === mode));
  });
}

function referenceVideoTrack(song = currentSong()) {
  const motion = window.SongMotionFx?.track(song);
  const track = motion?.sourceFilm || REFERENCE_VIDEO_TRACKS[song?.path] || null;
  if (track && songVisualMode(song, motion) === 'theatre') return null;
  return track;
}

function syncReferenceVideo(forceSeek = false) {
  if (!referenceVideo) return;
  const song = currentSong();
  const track = referenceVideoTrack(song);
  const shouldLoad = tetoFxEnabled && !!track;
  const shouldShow = shouldLoad && !document.hidden && isNowViewActive() && audioElementMatchesCurrentSong(audio);
  // Don't fetch large films just because a playlist advanced in the background.
  if (!shouldLoad || (!shouldShow && referenceVideo.dataset.songPath !== song?.path)) {
    referenceVideo.pause();
    if (referenceVideoSource) {
      referenceVideoSource = null;
      referenceVideo.replaceChildren();
      delete referenceVideo.dataset.songPath;
      referenceVideoGeneration++;
      referenceVideoPlayPending = false;
      referenceVideo.load();
    }
    referenceVideoFailed = false;
    document.body.classList.remove('reference-video-active');
    return;
  }
  if (!referenceVideoSource || referenceVideo.dataset.songPath !== song.path) {
    referenceVideo.pause();
    referenceVideoGeneration++;
    referenceVideoFailed = false;
    referenceVideoPlayPending = false;
    lastReferenceVideoCorrectionAt = 0;
    referenceVideoSeekLead = 0;
    referenceVideoRunningCorrection = false;
    referenceVideoStartTime = Number.isFinite(audio.currentTime) ? audio.currentTime : 0;
    referenceVideo.dataset.songPath = song.path;
    referenceVideo.muted = true;
    referenceVideo.toggleAttribute('data-source-film', !!window.SongMotionFx?.track(song)?.sourceFilm);
    referenceVideo.setAttribute('aria-label', `${track.title} music video`);
    // GitHub release downloads are served as octet-stream. WebKit needs the
    // MP4 type on a source element to select its decoder across the redirect.
    const source = document.createElement('source');
    source.type = 'video/mp4';
    source.src = track.url;
    source.addEventListener('error', () => {
      if (referenceVideoSource === source) onReferenceVideoError(true);
    }, { once: true });
    referenceVideoSource = source;
    referenceVideo.replaceChildren(source);
    referenceVideo.load();
    forceSeek = true;
  }
  document.body.classList.toggle('reference-video-active', shouldShow && !referenceVideoFailed);
  if (!shouldShow || referenceVideoFailed) {
    referenceVideo.pause();
    referenceVideoStartTime = audio.currentTime;
    return;
  }
  if (referenceVideo.readyState < 1) return;
  const time = Number.isFinite(audio.currentTime) ? audio.currentTime : 0;
  const target = Number.isFinite(referenceVideo.duration) ? Math.min(time, referenceVideo.duration) : time;
  const offset = target - referenceVideo.currentTime;
  const drift = Math.abs(offset);
  const now = performance.now();
  const running = !audio.paused && !audio.seeking && audio.readyState >= 3;
  const runningCorrection = running && !forceSeek && !referenceVideo.paused && referenceVideo.readyState >= 3 &&
    drift > .065 && now - lastReferenceVideoCorrectionAt > 730;
  const jump = !referenceVideo.seeking && drift > .018 && (forceSeek || (!running && drift > .04) || runningCorrection);
  if (jump) {
    try {
      // A WebKit seek can itself consume a few video frames. Measure the
      // remaining error from a settled correction, rather than guessing a fixed offset.
      if (runningCorrection && referenceVideoRunningCorrection)
        referenceVideoSeekLead = Math.max(-.45, Math.min(.45, referenceVideoSeekLead + offset));
      referenceVideoRunningCorrection = runningCorrection;
      const corrected = target + (runningCorrection ? referenceVideoSeekLead : 0);
      referenceVideo.currentTime = Math.max(0, Math.min(corrected, referenceVideo.duration || target));
      lastReferenceVideoCorrectionAt = now;
    } catch (error) {
      console.warn('Reference video seek failed:', error);
    }
  }
  if (referenceVideo.playbackRate !== audio.playbackRate) referenceVideo.playbackRate = audio.playbackRate;
  if (!running || (referenceVideo.ended && target >= referenceVideo.duration - 0.018)) {
    referenceVideo.pause();
    referenceVideoStartTime = time;
    referenceVideoRunningCorrection = false;
  } else if (referenceVideo.paused && !referenceVideoPlayPending) {
    // Unpaused is not necessarily advancing yet, especially after a remote seek.
    if (referenceVideoStartTime !== null && Math.abs(time - referenceVideoStartTime) < .012) return;
    referenceVideoStartTime = null;
    lastReferenceVideoCorrectionAt = now;
    referenceVideoPlayPending = true;
    const generation = referenceVideoGeneration;
    referenceVideo.play()
      .catch(error => {
        if (generation === referenceVideoGeneration && error.name !== 'AbortError') {
          console.warn('Reference video play failed:', error);
        }
      })
      .finally(() => {
        if (generation === referenceVideoGeneration) referenceVideoPlayPending = false;
      });
  }
}

referenceVideo?.addEventListener('loadedmetadata', () => {
  const tracks = referenceVideo.audioTracks;
  for (let i = 0; i < (tracks?.length || 0); i++) tracks[i].enabled = false;
  syncReferenceVideo(true);
});
referenceVideo?.addEventListener('seeked', () => syncReferenceVideo());
function onReferenceVideoError(sourceFailed = false) {
  if (!referenceVideoSource || (!sourceFailed && !referenceVideo.error)) return;
  const song = currentSong();
  if (referenceVideo.dataset.songPath !== song?.path) return;
  referenceVideoFailed = true;
  referenceVideo.pause();
  document.body.classList.remove('reference-video-active');
  if (hasTheatreAndVideo(song)) {
    unavailableFilmPath = song.path;
    renderedFxTheme = null;
    updateFxState();
    if (audio.paused && isNowViewActive()) drawWaveform(true);
    showToast('!', 'Video unavailable; showing the theatre. Choose Video to retry.');
    return;
  }
  showToast('!', 'Video unavailable; audio still works');
}
referenceVideo?.addEventListener('error', () => onReferenceVideoError());
referenceVideo?.addEventListener('click', () => togglePlay());
document.addEventListener('visibilitychange', () => syncReferenceVideo(true));
$('visual-mode-switch')?.addEventListener('click', event => {
  const mode = event.target.closest?.('[data-visual-mode]')?.dataset.visualMode;
  if (mode) setSongVisualMode(mode);
});

function activeFxTheme(song = currentSong()) {
  // A song in video mode plays its official video even when it also has a theatre.
  if (referenceVideoTrack(song)) return tetoFxEnabled ? 'reference-video' : 'off';
  const motionTrack = window.SongMotionFx?.track(song);
  if (motionTrack) return tetoFxEnabled ? motionTrack.theme : 'off';
  if (isMagicMaidSong(song)) {
    return tetoFxEnabled ? 'magic-maid' : 'off';
  }
  if (isTrickHeartSong(song)) {
    return tetoFxEnabled ? 'trick-heart' : 'off';
  }
  if (isStoryTheaterSong(song)) {
    return tetoFxEnabled ? 'story-theater' : 'off';
  }
  if (isOneMoreBiteSong(song)) {
    return tetoFxEnabled ? 'omb' : 'off';
  }
  if (isHeroStorySong(song)) {
    return tetoFxEnabled ? 'hero-story' : 'off';
  }
  if (isEncoreHarpSong(song)) {
    return tetoFxEnabled ? 'encore-harp' : 'off';
  }
  if (isEncoreDanceSong(song)) {
    return tetoFxEnabled ? 'encore-dance' : 'off';
  }
  // Traveling Voices / DDF: dedicated DDLC story FX (visual only — audio stays native)
  if (songLooksLikeTravelingVoices(song) || isDdfFamilySong(song)) {
    return tetoFxEnabled ? 'ddlc' : 'off';
  }
  const profile = effectProfileForSong(song);
  if (!tetoFxEnabled || !song) return 'off';
  const theme = ['teto', 'disco', 'teto11'].includes(fxTheme) ? fxTheme : 'teto11';
  if (theme === 'teto11') return 'teto11';
  if (song.collection === 'secular' || profile?.allowFx) return theme;
  return 'off';
}

function isAnyFxActive(song = currentSong()) {
  return activeFxTheme(song) !== 'off';
}

function isTetoFxActive(song = currentSong()) {
  return activeFxTheme(song) === 'teto';
}

function isDiscoFxActive(song = currentSong()) {
  return activeFxTheme(song) === 'disco';
}

function isTeto11FxActive(song = currentSong()) {
  return activeFxTheme(song) === 'teto11';
}

function isDdlcFxActive(song = currentSong()) {
  return activeFxTheme(song) === 'ddlc';
}

function setTetoFxEnabled(enabled) {
  tetoFxEnabled = !!enabled;
  writeSetting('vp_teto_fx_enabled', tetoFxEnabled ? 'true' : 'false');
  const checkbox = $('teto-fx-enabled');
  if (checkbox) checkbox.checked = tetoFxEnabled;
  updateFxState();
  updateOneMoreBiteLyrics(currentCalibratedTime(), true);
  updateHeroStoryLyrics(currentCalibratedTime(), true);
  updateEncoreDanceLyrics(currentCalibratedTime(), true);
  updateStoryTheaterLyrics(currentCalibratedTime(), true);
  updateTrickHeartLyrics(currentCalibratedTime(), true);
  window.LyricWorkbench?.tick(currentCalibratedTime());
}

function prefersReducedMotion() {
  if (a11yOptions.motion === 'on') return true;
  if (a11yOptions.motion === 'off') return false;
  return SYSTEM_REDUCED_MOTION.matches;
}

function applyAccessibilityOptions() {
  const root = document.documentElement;
  const reduced = prefersReducedMotion();
  root.classList.toggle('large-text', a11yOptions.largeText);
  root.classList.toggle('high-contrast', a11yOptions.highContrast);
  root.classList.toggle('reduce-motion', reduced);
  // Read by song-motion-fx.js so the music videos follow this choice, not only the system's.
  window.vpReducedMotion = reduced;
  const sync = (id, value) => { const box = $(id); if (box) box.checked = value; };
  sync('a11y-large-text', a11yOptions.largeText);
  sync('a11y-high-contrast', a11yOptions.highContrast);
  sync('a11y-reduce-motion', reduced);
}

function setAccessibilityOption(option, value) {
  if (option === 'motion') {
    a11yOptions.motion = value ? 'on' : 'off';
    writeSetting('vp_a11y_reduce_motion', a11yOptions.motion);
  } else {
    a11yOptions[option] = !!value;
    writeSetting(option === 'largeText' ? 'vp_a11y_large_text' : 'vp_a11y_high_contrast', value ? 'true' : 'false');
  }
  applyAccessibilityOptions();
  scheduleNowLayoutSync();
  updateFxState();
  if (audio.paused) drawWaveform(true);
}

function appearanceLook(id = appearance.look) {
  return APPEARANCE_LOOKS.find(look => look.id === id) || APPEARANCE_LOOKS[0];
}

// Puts the saved appearance on <html> and keeps the Settings controls in step. A font
// other than Atkinson (always loaded) is fetched only once it's chosen.
function applyAppearance() {
  const root = document.documentElement;
  const look = appearanceLook();
  if (look.id === 'iris') root.removeAttribute('data-look');
  else root.setAttribute('data-look', look.id);
  const scheme = document.querySelector('meta[name="color-scheme"]');
  if (scheme) scheme.content = look.scheme;
  const font = APPEARANCE_FONTS.find(item => item.id === appearance.font) || APPEARANCE_FONTS[0];
  if (font.id === 'atkinson') root.removeAttribute('data-font');
  else root.setAttribute('data-font', font.id);
  if (font.family) {
    let link = document.getElementById('appearance-font-css');
    const href = `https://fonts.googleapis.com/css2?family=${font.family}&display=swap`;
    if (!link) {
      link = document.createElement('link');
      link.id = 'appearance-font-css';
      link.rel = 'stylesheet';
      document.head.appendChild(link);
    }
    if (link.getAttribute('href') !== href) link.href = href;
  }
  if (appearance.density === 'compact') root.setAttribute('data-density', 'compact');
  else root.removeAttribute('data-density');
  if (appearance.glow) root.removeAttribute('data-glow');
  else root.setAttribute('data-glow', 'off');

  const summary = $('appearance-summary');
  if (summary) summary.textContent = look.name;
  document.querySelectorAll('input[name="appearance-look"]').forEach(input => { input.checked = input.value === look.id; });
  const fontSelect = $('appearance-font');
  if (fontSelect) fontSelect.value = font.id;
  document.querySelectorAll('input[name="appearance-density"]').forEach(input => { input.checked = input.value === appearance.density; });
  const glow = $('appearance-glow');
  if (glow) glow.checked = appearance.glow;
}

function setAppearance(option, value) {
  appearance[option] = value;
  const stored = { look: ['vp_look', value], font: ['vp_font', value], density: ['vp_density', value], glow: ['vp_glow', value ? 'on' : 'off'] }[option];
  if (stored) writeSetting(stored[0], stored[1]);
  applyAppearance();
  scheduleNowLayoutSync();
  if (audio.paused) drawWaveform(true);
}

// Each theme preview is drawn by the theme's own colours: the swatch carries data-look,
// so styles.css paints it exactly as that theme would paint the app.
function buildAppearanceControls() {
  const grid = $('theme-options');
  if (grid && !grid.querySelector('.theme-option')) {
    ['dark', 'light'].forEach(scheme => {
      const label = document.createElement('div');
      label.className = 'theme-group-label';
      label.textContent = scheme === 'dark' ? 'Dark' : 'Light';
      label.setAttribute('aria-hidden', 'true');
      grid.appendChild(label);
      APPEARANCE_LOOKS.filter(look => look.scheme === scheme).forEach(look => {
        const option = document.createElement('label');
        option.className = 'theme-option';
        option.innerHTML = `
          <input type="radio" name="appearance-look">
          <span class="theme-swatch" aria-hidden="true"><span class="theme-swatch-row"></span><span class="theme-swatch-row"></span></span>
          <span class="theme-name"></span>
        `;
        const input = option.querySelector('input');
        input.value = look.id;
        option.querySelector('.theme-swatch').dataset.look = look.id;
        option.querySelector('.theme-name').textContent = look.name;
        input.addEventListener('change', () => { if (input.checked) setAppearance('look', look.id); });
        grid.appendChild(option);
      });
    });
  }
  const fontSelect = $('appearance-font');
  if (fontSelect && !fontSelect.options.length) {
    APPEARANCE_FONTS.forEach(font => fontSelect.add(new Option(font.name, font.id)));
    fontSelect.addEventListener('change', () => setAppearance('font', fontSelect.value));
  }
  document.querySelectorAll('input[name="appearance-density"]').forEach(input => {
    input.addEventListener('change', () => { if (input.checked) setAppearance('density', input.value); });
  });
  $('appearance-glow')?.addEventListener('change', (event) => setAppearance('glow', event.target.checked));
  applyAppearance();
}

function setSongMotionFxActive(theme) {
  const track = theme !== 'off' ? window.SongMotionFx?.track(currentSong()) : null;
  const config = track?.theme === theme ? track : null;
  document.body.classList.toggle('song-motion-fx-active', !!config);
  document.body.classList.toggle('mimi-petal-active', config?.key === 'petal-lament');
  document.body.classList.toggle('mimi-marshmary-active', config?.key === 'marshmary');
  document.body.classList.toggle('bts-dynamite-active', config?.key === 'dynamite');
  document.body.classList.toggle('bts-butter-active', config?.key === 'butter');
  document.body.classList.toggle('reality-letter-active', config?.theme === 'your-reality');
  document.body.classList.toggle('reality-metal-active', config?.theme === 'your-reality-metal');
  document.body.classList.toggle('hunters-golden-active', config?.theme === 'hunters-golden');
  document.body.classList.toggle('hunters-free-active', config?.theme === 'hunters-free');
  document.body.classList.toggle('mesmerizer-active', config?.theme === 'mesmerizer');
  document.body.classList.toggle('override-active', config?.theme === 'override');
  document.body.classList.toggle('kuu-active', config?.theme === 'kuu-ni-naru');
  document.body.classList.toggle('demons-active', config?.theme === 'demons');
  document.body.classList.toggle('joy-active', config?.theme === 'joy');
  document.body.classList.toggle('my-way-active', config?.theme === 'my-way');
  syncVisualModeSwitch();
  const artwork = $('song-motion-art');
  if (artwork) {
    artwork.hidden = !config?.art;
    if (config?.art) {
      artwork.href = config.source;
      artwork.title = `${config.title} - source video`;
      const image = artwork.querySelector('img');
      image.src = config.art;
      image.alt = `${config.title} source video artwork`;
    }
  }
  window.SongMotionFx?.activate(config, () => {
    if (isNowViewActive()) drawWaveform(audio.paused);
  });
  if (config) scheduleNowLayoutSync();
}

function updateFxState(levelOverride = tetoGlowLevel) {
  const theme = activeFxTheme();
  const songId = songClockId();
  const active = theme !== 'off';
  const level = active && !audio.paused ? levelOverride : 0;
  const levelValue = Math.round(level * 100) / 100;
  const levelProperty = FX_LEVEL_PROPERTIES[theme];
  if (levelValue !== renderedFxLevel || theme !== renderedFxTheme) {
    document.body.style.setProperty('--fx-level', levelValue.toFixed(2));
    if (levelProperty) document.body.style.setProperty(levelProperty, levelValue.toFixed(2));
    renderedFxLevel = levelValue;
  }
  syncReferenceVideo();
  if (theme === renderedFxTheme && songId === renderedFxSongId) return;
  renderedFxTheme = theme;
  renderedFxSongId = songId;
  setSongMotionFxActive(theme);
  document.body.classList.toggle('fx-active', active);
  document.body.classList.toggle('disco-fx-active', theme === 'disco');
  document.body.classList.toggle('teto-fx-active', theme === 'teto');
  document.body.classList.toggle('teto11-fx-active', theme === 'teto11');
  document.body.classList.toggle('ddlc-fx-active', theme === 'ddlc');
  document.body.classList.toggle('omb-fx-active', theme === 'omb');
  document.body.classList.toggle('hero-story-fx-active', theme === 'hero-story');
  document.body.classList.toggle('encore-fx-active', theme === 'encore-dance' || theme === 'encore-harp');
  document.body.classList.toggle('encore-harp-fx-active', theme === 'encore-harp');
  document.body.classList.toggle('story-theater-fx-active', theme === 'story-theater');
  document.body.classList.toggle('trick-heart-fx-active', theme === 'trick-heart');
  if (theme !== 'trick-heart') document.body.classList.remove('trick-heart-3d-active');
  document.body.classList.toggle('magic-maid-fx-active', theme === 'magic-maid');
  if (theme === 'story-theater') {
    setTrickHeartOverlayActive(false);
    setOneMoreBiteTheaterActive(false);
    setHeroStoryTheaterActive(false);
    setEncoreTheaterActive(false);
    setStoryTheaterActive(true);
  } else if (theme === 'omb') {
    setTrickHeartOverlayActive(false);
    setStoryTheaterActive(false);
    setHeroStoryTheaterActive(false);
    setEncoreTheaterActive(false);
    setOneMoreBiteTheaterActive(true);
  } else if (theme === 'hero-story') {
    setTrickHeartOverlayActive(false);
    setStoryTheaterActive(false);
    setOneMoreBiteTheaterActive(false);
    setEncoreTheaterActive(false);
    setHeroStoryTheaterActive(true);
  } else if (theme === 'encore-dance') {
    setTrickHeartOverlayActive(false);
    setStoryTheaterActive(false);
    setOneMoreBiteTheaterActive(false);
    setHeroStoryTheaterActive(false);
    setEncoreTheaterActive(true);
  } else if (theme === 'encore-harp') {
    setTrickHeartOverlayActive(false);
    setStoryTheaterActive(false);
    setOneMoreBiteTheaterActive(false);
    setHeroStoryTheaterActive(false);
    setEncoreTheaterActive(false);
    window.EncoreHarpFx?.reset();
    loadSupportedLyrics(supportedLyricTrackForSong());
  } else if (theme === 'trick-heart') {
    setStoryTheaterActive(false);
    setOneMoreBiteTheaterActive(false);
    setHeroStoryTheaterActive(false);
    setEncoreTheaterActive(false);
    setTrickHeartOverlayActive(true);
  } else {
    setTrickHeartOverlayActive(false);
    setStoryTheaterActive(false);
    setOneMoreBiteTheaterActive(false);
    setHeroStoryTheaterActive(false);
    setEncoreTheaterActive(false);
  }
  setTrickHeartOverlayActive(active && usesParallelLyrics());
}

function desktopEffectsVariant(song = currentSong()) {
  // These scenes are currently scoped to VP's in-app canvas.
  if (window.SongMotionFx?.track(song)) return 'off';
  if (isMagicMaidSong(song)) return 'magic-maid';
  const config = supportedLyricTrackForSong(song);
  if (config?.scene === 'trick-heart') return 'trick-heart';
  if (config?.scene === 'story-theater') return config.variant || 'waiting';
  if (config?.scene === 'hero-story') return `hero-${config.variant || 'mili'}`;
  if (config?.visualTheme === 'encore-dance') return `encore-${config.variant || 'jp'}`;
  if (config?.visualTheme === 'encore-harp') return 'encore-harp';
  if (config?.scene === 'one-more-bite') return 'one-more-bite';
  const theme = activeFxTheme(song);
  if (theme === 'ddlc') {
    const cast = ['monika', 'sayori', 'natsuki', 'yuri'].find(name =>
      document.body.classList.contains(`theme-${name}`)
    );
    return cast ? `ddlc-${cast}` : 'ddlc';
  }
  return theme;
}

function publishDesktopEffectsState(force = false, timeOverride = null) {
  const now = performance.now();
  if (!force && now - lastDesktopEffectsPublishAt < 90) return;
  lastDesktopEffectsPublishAt = now;

  const song = currentSong();
  const theme = activeFxTheme(song);
  const variant = desktopEffectsVariant(song);
  const active = !!song && theme !== 'off' && variant !== 'off' && tetoFxEnabled;
  const playing = !!(active && audio.src && !audio.paused && !audio.seeking && !audio.ended);
  const time = Number.isFinite(timeOverride) ? timeOverride : currentCalibratedTime(song);
  const config = supportedLyricTrackForSong(song);
  const lyricsData = config && supportedLyricsSongKey === config.key ? supportedLyricsData : null;
  const profile = effectProfileForSong(song);
  const section = lyricsData?.sections?.find(item => time >= item.start && time < item.end)
    || effectSectionAt(profile, time);
  const sectionIndex = lyricsData?.sections?.indexOf(section) ?? -1;
  const phase = Number.isFinite(section?.phase) ? section.phase : Math.max(0, sectionIndex);
  const storyPeak = config?.scene === 'story-theater'
    ? (STORY_PEAK_PHASES[config.variant || 'waiting'] || []).includes(phase)
    : false;
  const encorePeak = config?.scene === 'encore-dance'
    ? (!!section?.chorus || [2, 5, 6, 7, 8, 9, 10].includes(phase))
    : false;
  const chorus = !!(
    storyPeak
    || encorePeak
    || section?.chorus
    || /chorus|drop|halle|celebration|refrain|finale/i.test(`${section?.name || ''} ${section?.short || ''}`)
  );
  const encoreProfile = config?.scene === 'encore-dance'
    ? encoreAnalysisProfile(config.variant || encoreDanceVariant(song))
    : null;
  const bpm = Number(lyricsData?.bpm || encoreProfile?.bpm || profile?.bpm || 0);
  const beatOffset = Number(lyricsData?.beatOffset || encoreProfile?.beatOffset || profile?.beatOffset || 0);
  const beatPulse = bpm > 0 ? beatPulseForProfile({ bpm, beatOffset }, time) : 0;
  const storyAnalysis = config?.scene === 'story-theater'
    ? storyTheaterAnalysisAt(time)
    : config?.scene === 'encore-dance'
      ? encoreAnalysisAt(time, config.variant || encoreDanceVariant(song))
      : { energy: smoothedLevel, onset: tetoRiseEnergy };
  const sectionPower = clamp(
    0,
    1,
    Number(section?.intensity || (chorus ? 1 : section ? 0.38 : 0.24)) * Number(section?.fadeLevel ?? 1)
  );
  const payload = {
    version: 1,
    active,
    playing,
    theme,
    variant,
    scene: config?.scene || theme,
    songId: song?.path || song?.id || '',
    title: song?.title || song?.displayName || '',
    artist: song?.artist || '',
    time: Number.isFinite(time) ? time : 0,
    duration: effectiveDuration(song) || 0,
    bpm: Number.isFinite(bpm) ? bpm : 0,
    beatOffset: Number.isFinite(beatOffset) ? beatOffset : 0,
    beatPulse: clamp(0, 1, beatPulse),
    energy: clamp(0, 1, Number(storyAnalysis.energy || smoothedLevel || 0)),
    onset: clamp(0, 1, Number(storyAnalysis.onset || tetoRiseEnergy || 0)),
    glow: clamp(0, 1, Number(tetoGlowLevel || storyAnalysis.energy || 0)),
    motion: clamp(0, 1, Number(tetoFxLevel || storyAnalysis.onset || 0)),
    sectionPower,
    chorus,
    phase,
    section: section?.short || section?.name || '',
    sentAt: now / 1000
  };

  window.__vpDesktopEffectsState = payload;
  window.dispatchEvent(new CustomEvent('vp-desktop-effects-state', { detail: payload }));
  try {
    window.webkit?.messageHandlers?.vpEffects?.postMessage(payload);
  } catch (error) {
    console.warn('Desktop effects bridge failed:', error);
  }
}

function switchView(view) {
  document.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t.dataset.view === view));
  document.querySelectorAll('.view').forEach(v => v.classList.toggle('active', v.id === `view-${view}`));
  if (view === 'playlists') renderPlaylists();
  if (view === 'now') {
    // Layout must settle before measuring wave-panel (was sizing against stale boxes)
    scheduleNowLayoutSync();
    spatialForcePaint = true;
    syncSpatialLoop();
    if (!audio.paused) startWaveform();
    startDdfFxLoop();
  } else {
    stopSpatialLoop();
    stopDdfFxLoop();
  }
  syncReferenceVideo(true);
  window.LyricWorkbench?.tick(currentCalibratedTime());
}

// The songs the Library lists: the collection tab, the active saved filter (except while
// its songs are being chosen, when every song is listed with a tick box) and the search.
function filteredLibraryEntries(filter = '', { ignoreSavedFilter = libraryFilterEditing } = {}) {
  const q = filter.toLowerCase().trim();
  const saved = ignoreSavedFilter ? null : activeLibraryFilter();
  return library
    .map((song, idx) => ({ song, idx }))
    .filter(({ song }) => activeCollection === 'all' || song.collection === activeCollection)
    .filter(({ song }) => libraryFilterShows(saved, song.path))
    .filter(({ song }) => !q || song.displayName.toLowerCase().includes(q));
}

// ---- Saved library filters --------------------------------------------------------
// A filter remembers every song it has been shown ("seen") and which of those are
// hidden. Songs added to VP afterwards follow its rule for new songs, so a filter built
// as "only these songs" stays that way when the library grows.
function makeLibraryFilter(name, paths = [], id = `f${Date.now().toString(36)}`) {
  return { id, name, newSongs: 'show', hidden: new Set(), seen: new Set(paths) };
}

function parseLibraryFilters(text) {
  let data = null;
  try { data = JSON.parse(text || 'null'); } catch { return []; }
  const rows = Array.isArray(data?.filters) ? data.filters : [];
  const ids = new Set();
  const paths = value => new Set(Array.isArray(value) ? value.filter(item => typeof item === 'string') : []);
  return rows.flatMap(row => {
    const id = typeof row?.id === 'string' ? row.id : '';
    if (!id || ids.has(id)) return [];
    ids.add(id);
    return [{
      id,
      name: String(row.name || '').trim().slice(0, 40) || 'Filter',
      newSongs: row.newSongs === 'hide' ? 'hide' : 'show',
      hidden: paths(row.hidden),
      seen: paths(row.seen),
    }];
  });
}

function serializeLibraryFilters(filters) {
  return JSON.stringify({
    version: 1,
    filters: filters.map(({ id, name, newSongs, hidden, seen }) => ({ id, name, newSongs, hidden: [...hidden], seen: [...seen] })),
  });
}

function libraryFilterShows(filter, path) {
  if (!filter) return true;
  if (filter.seen.has(path)) return !filter.hidden.has(path);
  return filter.newSongs !== 'hide';
}

function setLibraryFilterSongs(filter, paths, shown) {
  paths.forEach(path => {
    filter.seen.add(path);
    if (shown) filter.hidden.delete(path);
    else filter.hidden.add(path);
  });
}

// Changing the rule only affects songs added from now on: every song in the library
// keeps what the filter shows today.
function setLibraryFilterNewSongs(filter, rule, paths) {
  paths.filter(path => !filter.seen.has(path))
    .forEach(path => setLibraryFilterSongs(filter, [path], libraryFilterShows(filter, path)));
  filter.newSongs = rule === 'hide' ? 'hide' : 'show';
}

// Songs the filter hasn't been shown yet that it is keeping hidden.
function newSongsHiddenByFilter(filter, paths) {
  return filter && filter.newSongs === 'hide' ? paths.filter(path => !filter.seen.has(path)) : [];
}

function nextLibraryFilterName(filters) {
  const names = new Set(filters.map(filter => filter.name.toLowerCase()));
  for (let n = 1; ; n++) {
    const name = n === 1 ? 'My songs' : `My songs ${n}`;
    if (!names.has(name.toLowerCase())) return name;
  }
}

function activeLibraryFilter() {
  return libraryFilters.find(filter => filter.id === activeLibraryFilterId) || null;
}

function saveLibraryFilters() {
  writeSetting(LIBRARY_FILTERS_KEY, serializeLibraryFilters(libraryFilters));
  writeSetting(LIBRARY_FILTER_ACTIVE_KEY, activeLibraryFilterId);
}

function librarySongPaths() {
  return library.map(song => song.path);
}

function setActiveLibraryFilter(id) {
  activeLibraryFilterId = libraryFilters.some(filter => filter.id === id) ? id : '';
  if (!activeLibraryFilterId) libraryFilterEditing = false;
  saveLibraryFilters();
  renderCollectionFilters();
  renderLibrary($('search').value);
}

function createLibraryFilter() {
  const filter = makeLibraryFilter(nextLibraryFilterName(libraryFilters), librarySongPaths());
  libraryFilters.push(filter);
  activeLibraryFilterId = filter.id;
  saveLibraryFilters();
  setLibraryFilterEditing(true, { focusName: true });
}

function setLibraryFilterEditing(editing, { focusName = false } = {}) {
  if (editing && !activeLibraryFilter()) {
    createLibraryFilter();
    return;
  }
  libraryFilterEditing = !!editing;
  resetLibraryFilterDelete();
  renderCollectionFilters();
  renderLibrary($('search').value);
  if (editing && focusName) {
    const name = $('library-filter-name');
    name?.focus();
    name?.select();
  } else if (!editing) {
    $('library-filter-edit')?.focus();
  }
}

// Show or hide one song (a tick box in the list) without redrawing the list, so the
// list keeps its scroll position and the tick box keeps keyboard focus.
function toggleLibraryFilterSong(row, song, shown) {
  const filter = activeLibraryFilter();
  if (!filter) return;
  setLibraryFilterSongs(filter, [song.path], shown);
  saveLibraryFilters();
  row.classList.toggle('song-hidden', !shown);
  const box = row.querySelector('.library-filter-toggle');
  if (box) box.checked = shown;
  renderCollectionFilters();
  renderLibraryFilterControls();
}

function setListedSongsShown(shown) {
  const filter = activeLibraryFilter();
  if (!filter) return;
  setLibraryFilterSongs(filter, filteredLibraryEntries($('search').value).map(entry => entry.song.path), shown);
  saveLibraryFilters();
  renderCollectionFilters();
  renderLibrary($('search').value);
}

let libraryFilterDeleteTimer = 0;
function resetLibraryFilterDelete() {
  clearTimeout(libraryFilterDeleteTimer);
  const button = $('library-filter-delete');
  if (!button) return;
  button.classList.remove('confirming');
  button.textContent = 'Delete filter';
}

// Deleting asks once more on the same button (no pop-up), and changes its mind after a few seconds.
function deleteActiveLibraryFilter() {
  const button = $('library-filter-delete');
  const filter = activeLibraryFilter();
  if (!button || !filter) return;
  if (!button.classList.contains('confirming')) {
    button.classList.add('confirming');
    button.textContent = `Delete “${filter.name}”?`;
    clearTimeout(libraryFilterDeleteTimer);
    libraryFilterDeleteTimer = setTimeout(resetLibraryFilterDelete, 4000);
    return;
  }
  libraryFilters = libraryFilters.filter(item => item.id !== filter.id);
  activeLibraryFilterId = '';
  libraryFilterEditing = false;
  resetLibraryFilterDelete();
  saveLibraryFilters();
  renderCollectionFilters();
  renderLibrary($('search').value);
  showToast('✓', `Deleted “${filter.name}”`);
  $('library-filter-select')?.focus();
}

function renderLibraryFilterControls() {
  const select = $('library-filter-select');
  if (!select) return;
  const filter = activeLibraryFilter();
  const options = [['', 'All songs'], ...libraryFilters.map(item => [item.id, item.name]), ['__new', 'New filter…']];
  if (select.options.length !== options.length || options.some(([value, label], i) => select.options[i].value !== value || select.options[i].textContent !== label)) {
    select.textContent = '';
    options.forEach(([value, label]) => select.add(new Option(label, value)));
  }
  select.value = filter ? filter.id : '';
  select.disabled = libraryFilterEditing;

  const edit = $('library-filter-edit');
  if (edit) {
    edit.textContent = libraryFilterEditing ? 'Done' : 'Choose songs';
    edit.setAttribute('aria-pressed', libraryFilterEditing ? 'true' : 'false');
  }
  document.body.classList.toggle('library-choosing', libraryFilterEditing);

  const paths = librarySongPaths();
  const editor = $('library-filter-editor');
  if (editor) editor.hidden = !libraryFilterEditing || !filter;
  if (libraryFilterEditing && filter) {
    const name = $('library-filter-name');
    if (name && document.activeElement !== name) name.value = filter.name;
    const shown = paths.filter(path => libraryFilterShows(filter, path)).length;
    $('library-filter-count').textContent = `${shown} of ${paths.length} songs shown`;
    const listed = filteredLibraryEntries($('search').value).length;
    const narrowed = listed !== library.length;
    $('library-filter-show-all').textContent = narrowed ? `Show these ${listed}` : 'Show all';
    $('library-filter-hide-all').textContent = narrowed ? `Hide these ${listed}` : 'Hide all';
    $('library-filter-show-all').disabled = listed === 0;
    $('library-filter-hide-all').disabled = listed === 0;
    $('library-filter-new').value = filter.newSongs;
  }

  const notice = $('library-filter-notice');
  if (notice) {
    const fresh = libraryFilterEditing ? [] : newSongsHiddenByFilter(filter, paths);
    notice.hidden = fresh.length === 0;
    if (fresh.length) {
      const titles = fresh.map(path => songTitleText(library.find(song => song.path === path))).slice(0, 3);
      const more = fresh.length > 3 ? ` and ${fresh.length - 3} more` : '';
      $('library-filter-notice-text').textContent = fresh.length === 1
        ? `A new song isn't shown in “${filter.name}”: ${titles[0]}.`
        : `${fresh.length} new songs aren't shown in “${filter.name}”: ${titles.join(', ')}${more}.`;
      $('library-filter-notice-show').textContent = fresh.length === 1 ? 'Show it' : 'Show them';
    }
  }
}

function isLocalHost() {
  const h = location.hostname;
  return h === 'localhost' || h === '127.0.0.1' || h === '0.0.0.0' || h === '[::1]' || h === '';
}

function mapCollectionItems(collection, items) {
  return preferredAudioFiles(items).map(i => {
    const path = `${collection.folder}/${i.name}`;
    const p = prettyName(i.name);
    const metadata = SONG_METADATA_OVERRIDES[path] || p;
    // An immutable media revision keeps large recordings off Pages without
    // changing the path used for playlists, playback history or per-song EQ.
    const url = /^[0-9a-f]{40}$/.test(i.audioRevision || '')
      ? `https://raw.githubusercontent.com/${REPO_OWNER}/${REPO_NAME}/${i.audioRevision}/${encodePath(path)}`
      : `./${encodePath(path)}${i.sha ? '?vp_edit=' + encodeURIComponent(i.sha) : ''}`;
    return {
      id: path,
      name: i.name,
      path,
      url,
      collection: collection.id,
      collectionLabel: collection.label,
      displayName: metadata.display || `${metadata.artist} — ${metadata.title}`,
      artist: metadata.artist,
      title: metadata.title,
      size: i.size
    };
  });
}

async function fetchCollectionLocal(collection) {
  const url = `./${encodePath(collection.folder)}/manifest.json`;
  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) {
    const error = new Error(`local manifest HTTP ${res.status}`);
    error.status = res.status;
    throw error;
  }
  const items = await res.json();
  return mapCollectionItems(collection, items);
}

async function fetchCollectionGitHub(collection) {
  const apiPath = encodePath(collection.folder);
  // A directory listing alone cannot see recordings kept on a media tag.
  const base = `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/contents/${apiPath}`;
  let res = await fetch(base + '/manifest.json?ref=main', { headers: { 'Accept': 'application/vnd.github.raw+json' } });
  if (res.status === 404) {
    res = await fetch(base + '?ref=main', { headers: { 'Accept': 'application/vnd.github+json' } });
  }
  if (!res.ok) {
    const error = new Error(`HTTP ${res.status}`);
    error.status = res.status;
    throw error;
  }
  const items = await res.json();
  return mapCollectionItems(collection, items);
}

async function fetchCollection(collection) {
  // Prefer local manifest (works on localhost + includes unpushed tracks).
  try {
    return await fetchCollectionLocal(collection);
  } catch (localErr) {
    if (isLocalHost()) throw localErr;
    return fetchCollectionGitHub(collection);
  }
}

async function loadLibrary() {
  const serial = ++libraryLoadSerial;
  const errBox = $('library-error');
  errBox.classList.add('hidden');
  const loaded = [];
  const errors = [];
  const snapshots = new Map(collectionSnapshots);
  for (const collection of COLLECTIONS) {
    try {
      const songs = await fetchCollection(collection);
      if (serial !== libraryLoadSerial) return;
      snapshots.set(collection.id, songs);
      loaded.push(...songs);
    } catch (error) {
      if (serial !== libraryLoadSerial) return;
      loaded.push(...(snapshots.get(collection.id) || library.filter(song => song.collection === collection.id)));
      if (error.status !== 404 || collection.id === 'secular') {
        errors.push({ collection, error });
      }
    }
  }
  if (serial !== libraryLoadSerial) return;
  const queuedRefs = queue.map(index => songRef(library[index])).filter(Boolean);
  const unshuffledRefs = unshuffledQueue?.map(index => songRef(library[index])).filter(Boolean);
  const activeSong = currentSong();
  const activeRef = songRef(activeSong);
  // Preserve an in-flight recording's identity even if it was removed remotely.
  // It disappears on a later refresh after selection moves to another song.
  if (activeSong && !loaded.some(song => songRef(song) === activeRef)) loaded.push(activeSong);
  snapshots.forEach((songs, id) => collectionSnapshots.set(id, songs));
  library = loaded.sort((a, b) => {
    const collectionSort = COLLECTION_ORDER.get(a.collection) - COLLECTION_ORDER.get(b.collection);
    // Alphabetical by title (artist breaks ties), matching how songs are now shown.
    const order = { sensitivity: 'base', numeric: true };
    return collectionSort
      || (a.title || a.displayName || '').localeCompare(b.title || b.displayName || '', undefined, order)
      || (a.artist || '').localeCompare(b.artist || '', undefined, order);
  });
  if (queuedRefs.length) {
    queue = queuedRefs.map(findSongIndex).filter(index => index >= 0);
    const activeLibraryIndex = findSongIndex(activeRef);
    const remappedQueueIndex = queue.indexOf(activeLibraryIndex);
    queueIndex = remappedQueueIndex >= 0 ? remappedQueueIndex : Math.min(queueIndex, queue.length - 1);
  }
  if (unshuffledRefs) unshuffledQueue = unshuffledRefs.map(findSongIndex).filter(index => index >= 0);
  if (errors.length > 0) {
    if (errors.some(({ error }) => error.status === 403)) {
      errBox.textContent = 'GitHub API rate limit hit. Try again in a few minutes.';
    } else {
      const failed = errors
        .map(({ collection, error }) => collection ? `${collection.label} (${error.message})` : error.message)
        .join(', ');
      errBox.textContent = `Could not load part of the library: ${failed}.`;
    }
    errBox.classList.remove('hidden');
  }
  if (activeCollection !== 'all' && !COLLECTIONS.some(collection => collection.id === activeCollection)) {
    activeCollection = 'all';
  }
  renderCollectionFilters();
  renderLibrary($('search').value);
  if ($('view-playlists')?.classList.contains('active')) renderPlaylists();
  // Auto-focus new traveling mix when available on first load of this session
  maybeHighlightTravelingSong();
}

function renderCollectionFilters() {
  const filter = $('collection-filter');
  if (!filter) return;
  // Counts follow the saved filter, except while choosing songs (every song is listed then).
  const saved = libraryFilterEditing ? null : activeLibraryFilter();
  const counts = Object.fromEntries(COLLECTIONS.map(collection => [collection.id, 0]));
  let total = 0;
  library.forEach(song => {
    if (!libraryFilterShows(saved, song.path)) return;
    total++;
    if (counts[song.collection] !== undefined) counts[song.collection]++;
  });
  filter.querySelectorAll('.collection-tab').forEach(button => {
    const collection = button.dataset.collection;
    button.classList.toggle('active', collection === activeCollection);
    const count = collection === 'all' ? total : counts[collection] || 0;
    button.querySelector('.collection-count').textContent = count;
  });
}

function setActiveCollection(collection) {
  activeCollection = collection;
  writeSetting('vp_collection', activeCollection);
  renderCollectionFilters();
  renderLibrary($('search').value);
}

function emptyLibraryText(filter) {
  if (library.length === 0) {
    return 'No songs found. Drop .mp3 or .m4a files into songs/ or songs/christian/, commit, and push.';
  }
  if (filter.trim()) {
    return `No ${activeCollection === 'all' ? '' : `${collectionLabel(activeCollection).toLowerCase()} `}songs match that search.`;
  }
  const saved = libraryFilterEditing ? null : activeLibraryFilter();
  if (saved) {
    const where = activeCollection === 'all' ? '' : ` ${collectionLabel(activeCollection).toLowerCase()}`;
    return `“${saved.name}” doesn't show any${where} songs yet. Use Choose songs to pick some.`;
  }
  if (activeCollection !== 'all') {
    return `No ${collectionLabel(activeCollection).toLowerCase()} songs found.`;
  }
  return 'No songs found.';
}

function stopInteractiveEvent(e) {
  e.preventDefault();
  e.stopPropagation();
  if (typeof e.stopImmediatePropagation === 'function') e.stopImmediatePropagation();
}

function eventClientX(e) {
  if (Number.isFinite(e.clientX)) return e.clientX;
  const touch = e.touches?.[0] || e.changedTouches?.[0];
  return Number.isFinite(touch?.clientX) ? touch.clientX : null;
}

function eventHitsRowActionZone(e, row) {
  if (!row) return false;
  const x = eventClientX(e);
  if (x === null) return false;
  const rect = row.getBoundingClientRect();
  const actionZone = Math.max(58, Math.min(110, rect.width * 0.22));
  return x >= rect.right - actionZone && x <= rect.right + 8;
}

function openAddToMenuFromEvent(e) {
  // While choosing songs for a filter, the right edge of a row is its tick box.
  if (libraryFilterEditing) return false;
  const target = e.target.closest?.('.add-to, .col-actions');
  const row = target?.closest('.song-row') || e.target.closest?.('.song-row');
  const hitAction = !!target || eventHitsRowActionZone(e, row);
  if (!hitAction) return false;
  const libIdx = parseInt(row?.dataset.libIdx, 10);
  if (!Number.isFinite(libIdx)) return false;
  stopInteractiveEvent(e);
  const now = performance.now();
  if (now - addToActionOpenedAt < 350) return true;
  addToActionOpenedAt = now;
  startAddToPlaylistFlow(libIdx);
  return true;
}

function bindLibraryActionGuards() {
  const list = $('library-list');
  ['pointerdown', 'mousedown', 'touchstart', 'click'].forEach(type => {
    list.addEventListener(type, openAddToMenuFromEvent, {capture: true});
  });
}

function renderLibrary(filter = '') {
  const list = $('library-list');
  const empty = $('library-empty');
  const filtered = filteredLibraryEntries(filter);
  const choosing = libraryFilterEditing ? activeLibraryFilter() : null;
  renderLibraryFilterControls();
  list.innerHTML = '';
  list.classList.toggle('choosing', !!choosing);
  if (filtered.length === 0) {
    empty.textContent = emptyLibraryText(filter);
    empty.classList.remove('hidden');
    return;
  }
  empty.classList.add('hidden');
  filtered.forEach(({ song, idx }, displayIdx) => {
    const li = document.createElement('li');
    li.className = 'song-row';
    li.dataset.libIdx = idx;
    if (queue[queueIndex] === idx) li.classList.add('playing');
    if (choosing) {
      const shown = libraryFilterShows(choosing, song.path);
      li.classList.add('choosing');
      li.classList.toggle('song-hidden', !shown);
      li.innerHTML = `
        <span class="song-art" aria-hidden="true"></span>
        <span class="col-title song-title-wrap"><span class="song-name"></span></span>
        <span class="col-actions"><input class="library-filter-toggle" type="checkbox"></span>
      `;
      paintSongArt(li.querySelector('.song-art'), song);
      fillSongName(li.querySelector('.song-name'), song);
      const box = li.querySelector('.library-filter-toggle');
      box.checked = shown;
      box.setAttribute('aria-label', `Show ${songLabel(song)}`);
      box.addEventListener('change', () => toggleLibraryFilterSong(li, song, box.checked));
      li.addEventListener('click', (e) => {
        if (e.target === box) return;
        toggleLibraryFilterSong(li, song, !box.checked);
      });
      list.appendChild(li);
      return;
    }
    li.innerHTML = `
      <span class="song-art" aria-hidden="true"></span>
      <span class="col-title song-title-wrap">
        <span class="song-name"></span>
        <span class="song-badge"></span>
      </span>
      <span class="col-actions">
        <button class="icon-btn add-to" title="Add to playlist" aria-label="Add to playlist">+</button>
      </span>
    `;
    paintSongArt(li.querySelector('.song-art'), song);
    fillSongName(li.querySelector('.song-name'), song);
    const badge = li.querySelector('.song-badge');
    // The collection filter above the list already says Secular/Christian, so rows
    // only carry a badge when it adds something (the spatial guide tracks).
    if (!songLooksLikeTravelingVoices(song)) badge.remove();
    else {
      const slug = spatialSlugForSong(song);
      // e.g. "01 · Spatial" or short path label for batch variants
      const short = slug
        ? slug.replace(/^\d+_/, '').replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase())
        : 'Spatial';
      const num = slug && slug.match(/^(\d+)/)?.[1];
      badge.textContent = num ? `${num} · ${short.length > 18 ? short.slice(0, 16) + '…' : short}` : 'Spatial';
      badge.classList.add('spatial-track');
      badge.title = short;
    }
    li.addEventListener('click', (e) => {
      if (e.defaultPrevented || openAddToMenuFromEvent(e)) return;
      if (e.target.closest('.col-actions')) return;
      if (queue[queueIndex] === idx && audio.src) {
        switchView('now');
        return;
      }
      queue = filtered.map(entry => entry.idx);
      shuffled = false;
      $('shuffle').classList.remove('on');
      queueIndex = queue.indexOf(idx);
      currentPlaylist = null;
      playCurrent();
    });
    const addButton = li.querySelector('.add-to');
    addButton.type = 'button';
    addButton.addEventListener('pointerdown', (e) => {
      openAddToMenuFromEvent(e);
    });
    addButton.addEventListener('click', (e) => {
      openAddToMenuFromEvent(e);
    });
    list.appendChild(li);
  });
}

function highlightCurrent() {
  const currentIdx = queue[queueIndex];
  document.querySelectorAll('.song-row').forEach(row => {
    row.classList.toggle('playing', parseInt(row.dataset.libIdx) === currentIdx);
  });
  document.querySelectorAll('.playlist-song').forEach(row => {
    const libIdx = parseInt(row.dataset.libIdx);
    const inCurrentPlaylist = row.dataset.playlist === currentPlaylist;
    row.classList.toggle('playing', inCurrentPlaylist && libIdx === currentIdx);
  });
}

function playCurrent() {
  if (queueIndex < 0 || queueIndex >= queue.length) {
    showToast('!', 'Queue position is no longer available.');
    return;
  }
  const libIdx = queue[queueIndex];
  const song = library[libIdx];
  if (!song) {
    showToast('!', 'This queued song is missing from the library.');
    return;
  }
  setPlaybackIntent(true);
  playbackAttemptSerial++;
  playbackRetryCount = 0;
  playbackFailed = false;
  // Spatial HQ: if a prior song attached Web Audio, rebuild <audio> for true native stereo
  const recreatedNative = ensureNativeRoutingForSpatialSong(song);
  const targetSrc = new URL(song.url, window.location.href).href;
  const sameSource = !recreatedNative
    && !mediaTransitionPending
    && (sameMediaUrl(audio.currentSrc, targetSrc) || sameMediaUrl(audio.src, targetSrc));
  audio.playbackRate = 1;
  audio.preservesPitch = true;
  audio.webkitPreservesPitch = true;
  if (!sameSource) {
    expectMediaForSong(song, targetSrc, { pending: true, startTime: 0 });
    resetWaveEnvelope();
    pendingClockSeekTime = null;
    audio.pause();
    audio.src = song.url;
    audio.load();
    resetCalibratedClock(0, song);
  } else {
    expectMediaForSong(song, targetSrc);
  }
  resumeAudioFromCalibratedClock(song, { preserveIntent: true });
  $('np-title').textContent = song.title || song.displayName;
  paintSongArt($('np-art'), song);
  const parts = [];
  if (song.artist) parts.push(song.artist);
  if (songLooksLikeTravelingVoices(song)) parts.push('Spatial 3D guide on Now Playing');
  else if (song.collectionLabel) parts.push(song.collectionLabel);
  if (currentPlaylist) parts.push(`Playlist: ${currentPlaylist}`);
  $('np-sub').textContent = parts.join(' · ');
  $('play').textContent = '⏸';
  highlightCurrent();
  updateNowPlaying(song);
  switchView('now');
  updateMediaSession(song);
  renderEqualizerUi(song);
  document.title = `${song.title || song.displayName} — vp`;
}

function updateNowPlaying(song = currentSong()) {
  const title = song ? (song.title || song.displayName) : 'Nothing playing';
  const parts = [];
  if (song?.artist) parts.push(song.artist);
  if (song?.collectionLabel) parts.push(song.collectionLabel);
  if (currentPlaylist) parts.push(`Playlist: ${currentPlaylist}`);

  $('now-title').textContent = title;
  $('now-subtitle').textContent = song ? parts.join(' · ') : 'Pick a song from the library.';
  $('now-kicker').textContent = currentPlaylist || song?.collectionLabel || 'vp';
  window.LyricWorkbench?.setSong(song);
  updateUpNext();
  updatePlaybackVisuals();
  updateFxState();
  // setSpatialSong applies DDF/girl themes and toggles spatial-song-active layout class
  setSpatialSong(song);
  // Non-spatial DDF/remasters still need themes when spatial path is inactive
  if (!songLooksLikeTravelingVoices(song)) applySongTheme(song);
  renderEqualizerUi(song);
}

function matchingEqPreset(profile) {
  const entries = Object.entries(EQ_PRESETS);
  const match = entries.find(([, preset]) => (
    Math.abs(profile.preamp - preset.preamp) < 0.01 &&
    profile.gains.every((gain, index) => Math.abs(gain - preset.gains[index]) < 0.01)
  ));
  return match?.[0] || 'custom';
}

function buildEqualizerBands() {
  const container = $('eq-bands');
  if (!container || container.children.length) return;
  const controls = [{ label: 'Preamp', detail: 'Output headroom', key: 'preamp' }]
    .concat(EQ_BANDS.map((band, index) => ({ ...band, key: String(index) })));
  controls.forEach(control => {
    const row = document.createElement('label');
    row.className = 'eq-band';
    row.innerHTML = `
      <span class="eq-band-label"><strong></strong><small></small></span>
      <input type="range" min="-12" max="12" step="0.5" value="0">
      <output>0.0 dB</output>
    `;
    row.dataset.eqKey = control.key;
    row.querySelector('strong').textContent = control.label;
    row.querySelector('small').textContent = control.detail;
    row.querySelector('input').addEventListener('input', event => {
      updateEditableEqProfile(profile => {
        const value = clampEqDb(event.target.value);
        profile.enabled = true;
        if (control.key === 'preamp') profile.preamp = value;
        else profile.gains[Number(control.key)] = value;
      });
    });
    container.appendChild(row);
  });
}

function renderEqualizerUi(song = currentSong()) {
  buildEqualizerBands();
  const panel = $('equalizer-panel');
  if (!panel) return;
  const unavailable = eqEditMode === 'song' && !song;
  const profile = editableEqProfile();
  panel.classList.toggle('eq-unavailable', unavailable);
  panel.querySelectorAll('[data-eq-mode]').forEach(button => {
    button.classList.toggle('active', button.dataset.eqMode === eqEditMode);
  });
  $('equalizer-context').textContent = eqEditMode === 'global'
    ? 'Temporary sound profile for every song'
    : song ? (song.title || song.displayName) : 'Choose a song to create its saved sound profile.';
  $('equalizer-notice').textContent = eqEditMode === 'global'
    ? 'Overrides saved song profiles until vp is reloaded. It is never saved.'
    : "This song's settings save automatically.";
  $('eq-save-status').textContent = eqEditMode === 'global' ? 'Temporary session setting'
    : pendingStorageWrites.has(SONG_EQ_STORAGE_KEY) || storageReadFailures.has(SONG_EQ_STORAGE_KEY)
      ? 'Not saved - storage unavailable' : 'Saved automatically';
  $('eq-enabled').checked = profile.enabled;
  $('eq-preset').value = matchingEqPreset(profile);
  panel.querySelectorAll('.eq-band').forEach(row => {
    const key = row.dataset.eqKey;
    const value = key === 'preamp' ? profile.preamp : profile.gains[Number(key)];
    row.querySelector('input').value = value;
    row.querySelector('output').textContent = formatEqDb(value);
  });
  const effective = effectiveEqProfile(song);
  const summary = $('equalizer-summary');
  if (summary) {
    summary.textContent = isEqAudiblyActive(song)
      ? (temporaryGlobalEq.enabled ? 'Temporary' : (matchingEqPreset(effective) === 'custom' ? 'Custom' : matchingEqPreset(effective)))
      : 'Flat';
  }
}

function refreshEqualizerRouting(previousNativePath) {
  const song = currentSong();
  if (!song || !audio.src) return;
  const nextNativePath = usesNativeAudioPath(song);
  const wasPlaying = !audio.paused;
  if (previousNativePath !== nextNativePath && nextNativePath) {
    recreateAudioElementForNativePath();
    if (wasPlaying) resumeAudioFromCalibratedClock(song).catch(err => console.warn('EQ routing failed:', err));
    return;
  }
  if (previousNativePath !== nextNativePath && !nextNativePath) {
    primeAudioContextForGesture()
      .then(() => activateAudioGraphIfPossible())
      .then(() => applyEqualizerToGraph(song))
      .catch(err => rememberAudioGraphError(err));
    return;
  }
  applyEqualizerToGraph(song);
}

function updateEditableEqProfile(mutator) {
  if (eqEditMode === 'song' && !currentSong()) return;
  const previousNativePath = usesNativeAudioPath();
  const profile = editableEqProfile();
  mutator(profile);
  persistEditableEqProfile(profile);
  renderEqualizerUi();
  refreshEqualizerRouting(previousNativePath);
}

/* ---------- Spatial guide (Traveling Voices) — low-cost ---------- */
// Embedded so Desktop UI / offline / failed fetch still get full cue data.
const SPATIAL_MAP_EMBEDDED = {
  "name": "DDF_jumpy_moving_leads_v5",
  "description": "v5: clean re-separation (Kim/BS RoFormer ensemble + debleed) vocal remaster v3 + equal dual-lead spatial mix",
  "female_stem": "/Users/joshua/separator/experiments/doki-doki-forever-male-female/edit/vocal_remaster_v3/female_remastered_v3.wav",
  "male_stem": "/Users/joshua/separator/experiments/doki-doki-forever-male-female/edit/vocal_remaster_v3/male_remastered_v3.wav",
  "transition_sec": 1.15,
  "hop_sec": 3.6,
  "keyframes": [
    {
      "t": 0.0,
      "az": 40.0,
      "el": 0.35,
      "depth": 0.9,
      "section": "hop0",
      "cue": "front-right"
    },
    {
      "t": 3.6,
      "az": -90.0,
      "el": 0.5,
      "depth": 0.05,
      "section": "hop1",
      "cue": "high left mid"
    },
    {
      "t": 7.2,
      "az": -160.0,
      "el": -0.3,
      "depth": -0.7,
      "section": "hop2",
      "cue": "deep back-left"
    },
    {
      "t": 10.8,
      "az": 0.0,
      "el": 0.25,
      "depth": 1.0,
      "section": "hop3",
      "cue": "dead front"
    },
    {
      "t": 14.4,
      "az": -130.0,
      "el": -0.7,
      "depth": -0.55,
      "section": "hop4",
      "cue": "low back-left"
    },
    {
      "t": 18.0,
      "az": -55.0,
      "el": 0.15,
      "depth": 0.75,
      "section": "hop5b",
      "cue": "wide front-left (quick)"
    },
    {
      "t": 20.34,
      "az": -140.0,
      "el": 0.1,
      "depth": -0.85,
      "section": "hop6",
      "cue": "back-left"
    },
    {
      "t": 23.94,
      "az": 130.0,
      "el": -0.7,
      "depth": -0.6,
      "section": "hop7",
      "cue": "low back-right"
    },
    {
      "t": 27.54,
      "az": -55.0,
      "el": 0.15,
      "depth": 0.75,
      "section": "hop8",
      "cue": "wide front-left"
    },
    {
      "t": 31.14,
      "az": 90.0,
      "el": -0.4,
      "depth": 0.05,
      "section": "hop9",
      "cue": "low right mid"
    },
    {
      "t": 34.74,
      "az": 140.0,
      "el": 0.1,
      "depth": -0.85,
      "section": "hop10b",
      "cue": "back-right (quick)"
    },
    {
      "t": 37.08,
      "az": -40.0,
      "el": 0.35,
      "depth": 0.9,
      "section": "hop11",
      "cue": "front-left"
    },
    {
      "t": 40.68,
      "az": 90.0,
      "el": 0.0,
      "depth": 0.0,
      "section": "hop12",
      "cue": "hard right (mid)"
    },
    {
      "t": 44.28,
      "az": 140.0,
      "el": 0.1,
      "depth": -0.85,
      "section": "hop13",
      "cue": "back-right"
    },
    {
      "t": 47.88,
      "az": 50.0,
      "el": 0.8,
      "depth": 0.55,
      "section": "hop14",
      "cue": "high front-right"
    },
    {
      "t": 51.48,
      "az": 40.0,
      "el": 0.35,
      "depth": 0.9,
      "section": "hop15b",
      "cue": "front-right (quick)"
    },
    {
      "t": 53.82,
      "az": 180.0,
      "el": -0.15,
      "depth": -1.0,
      "section": "hop16",
      "cue": "dead back"
    },
    {
      "t": 57.42,
      "az": -50.0,
      "el": 0.8,
      "depth": 0.6,
      "section": "hop17",
      "cue": "high front-left"
    },
    {
      "t": 61.02,
      "az": 40.0,
      "el": 0.35,
      "depth": 0.9,
      "section": "hop18",
      "cue": "front-right"
    },
    {
      "t": 64.62,
      "az": -90.0,
      "el": 0.5,
      "depth": 0.05,
      "section": "hop19",
      "cue": "high left mid"
    },
    {
      "t": 68.22,
      "az": -90.0,
      "el": 0.0,
      "depth": 0.0,
      "section": "hop20b",
      "cue": "hard left (mid) (quick)"
    },
    {
      "t": 70.56,
      "az": 0.0,
      "el": 0.25,
      "depth": 1.0,
      "section": "hop21",
      "cue": "dead front"
    },
    {
      "t": 74.16,
      "az": -130.0,
      "el": -0.7,
      "depth": -0.55,
      "section": "hop22",
      "cue": "low back-left"
    },
    {
      "t": 77.76,
      "az": -90.0,
      "el": 0.0,
      "depth": 0.0,
      "section": "hop23",
      "cue": "hard left (mid)"
    },
    {
      "t": 81.36,
      "az": -140.0,
      "el": 0.1,
      "depth": -0.85,
      "section": "hop24",
      "cue": "back-left"
    },
    {
      "t": 84.96,
      "az": 160.0,
      "el": 0.4,
      "depth": -0.7,
      "section": "hop25b",
      "cue": "high back-right (quick)"
    },
    {
      "t": 87.3,
      "az": -55.0,
      "el": 0.15,
      "depth": 0.75,
      "section": "hop26",
      "cue": "wide front-left"
    },
    {
      "t": 90.9,
      "az": 90.0,
      "el": -0.4,
      "depth": 0.05,
      "section": "hop27",
      "cue": "low right mid"
    },
    {
      "t": 94.5,
      "az": 160.0,
      "el": 0.4,
      "depth": -0.7,
      "section": "hop28",
      "cue": "high back-right"
    },
    {
      "t": 98.1,
      "az": -40.0,
      "el": 0.35,
      "depth": 0.9,
      "section": "hop29",
      "cue": "front-left"
    },
    {
      "t": 101.7,
      "az": 55.0,
      "el": 0.15,
      "depth": 0.75,
      "section": "hop30b",
      "cue": "wide front-right (quick)"
    },
    {
      "t": 104.04,
      "az": 140.0,
      "el": 0.1,
      "depth": -0.85,
      "section": "hop31",
      "cue": "back-right"
    },
    {
      "t": 107.64,
      "az": 50.0,
      "el": 0.8,
      "depth": 0.55,
      "section": "hop32",
      "cue": "high front-right"
    },
    {
      "t": 111.24,
      "az": 55.0,
      "el": 0.15,
      "depth": 0.75,
      "section": "hop33",
      "cue": "wide front-right"
    },
    {
      "t": 114.84,
      "az": 180.0,
      "el": -0.15,
      "depth": -1.0,
      "section": "hop34",
      "cue": "dead back"
    },
    {
      "t": 118.44,
      "az": -160.0,
      "el": -0.3,
      "depth": -0.7,
      "section": "hop35b",
      "cue": "deep back-left (quick)"
    },
    {
      "t": 120.78,
      "az": 40.0,
      "el": 0.35,
      "depth": 0.9,
      "section": "hop36",
      "cue": "front-right"
    },
    {
      "t": 124.38,
      "az": -90.0,
      "el": 0.5,
      "depth": 0.05,
      "section": "hop37",
      "cue": "high left mid"
    },
    {
      "t": 127.98,
      "az": -160.0,
      "el": -0.3,
      "depth": -0.7,
      "section": "hop38",
      "cue": "deep back-left"
    },
    {
      "t": 131.58,
      "az": 0.0,
      "el": 0.25,
      "depth": 1.0,
      "section": "hop39",
      "cue": "dead front"
    },
    {
      "t": 135.18,
      "az": 130.0,
      "el": -0.7,
      "depth": -0.6,
      "section": "hop40b",
      "cue": "low back-right (quick)"
    },
    {
      "t": 137.52,
      "az": -90.0,
      "el": 0.0,
      "depth": 0.0,
      "section": "hop41",
      "cue": "hard left (mid)"
    },
    {
      "t": 141.12,
      "az": -140.0,
      "el": 0.1,
      "depth": -0.85,
      "section": "hop42",
      "cue": "back-left"
    },
    {
      "t": 144.72,
      "az": 130.0,
      "el": -0.7,
      "depth": -0.6,
      "section": "hop43",
      "cue": "low back-right"
    },
    {
      "t": 148.32,
      "az": -55.0,
      "el": 0.15,
      "depth": 0.75,
      "section": "hop44",
      "cue": "wide front-left"
    },
    {
      "t": 151.92,
      "az": 90.0,
      "el": 0.0,
      "depth": 0.0,
      "section": "hop45b",
      "cue": "hard right (mid) (quick)"
    },
    {
      "t": 154.26,
      "az": 160.0,
      "el": 0.4,
      "depth": -0.7,
      "section": "hop46",
      "cue": "high back-right"
    },
    {
      "t": 157.86,
      "az": -40.0,
      "el": 0.35,
      "depth": 0.9,
      "section": "hop47",
      "cue": "front-left"
    },
    {
      "t": 161.46,
      "az": 90.0,
      "el": 0.0,
      "depth": 0.0,
      "section": "hop48",
      "cue": "hard right (mid)"
    },
    {
      "t": 165.06,
      "az": 140.0,
      "el": 0.1,
      "depth": -0.85,
      "section": "hop49",
      "cue": "back-right"
    },
    {
      "t": 168.66,
      "az": -50.0,
      "el": 0.8,
      "depth": 0.6,
      "section": "hop50b",
      "cue": "high front-left (quick)"
    },
    {
      "t": 171.0,
      "az": 55.0,
      "el": 0.15,
      "depth": 0.75,
      "section": "hop51",
      "cue": "wide front-right"
    },
    {
      "t": 174.6,
      "az": 180.0,
      "el": -0.15,
      "depth": -1.0,
      "section": "hop52",
      "cue": "dead back"
    },
    {
      "t": 178.2,
      "az": -50.0,
      "el": 0.8,
      "depth": 0.6,
      "section": "hop53",
      "cue": "high front-left"
    },
    {
      "t": 181.84,
      "az": -45.0,
      "el": 0.2,
      "depth": 0.5,
      "section": "end",
      "cue": "settle front-leftish"
    }
  ],
  "files": {
    "wav": "/Users/joshua/separator/experiments/doki-doki-forever-male-female/edit/immersion_jumpy/DDF_jumpy_moving_leads_v5.wav",
    "m4a": "/Users/joshua/separator/experiments/doki-doki-forever-male-female/edit/immersion_jumpy/DDF_jumpy_moving_leads_v5.m4a",
    "mp3": "/Users/joshua/separator/experiments/doki-doki-forever-male-female/edit/immersion_jumpy/DDF_jumpy_moving_leads_v5.mp3"
  }
};
const SPATIAL_MS = 125;
let spatialMapCache = null;
let spatialActive = false;
let spatialTimer = 0;
let spatialForcePaint = false;
let spatialRadarReady = false;
let spatialLastUi = { f: '', m: '', sec: '', cue: '', next: '', az: 999, el: 999 };
let spatialEls = null;
let spatialCtx = null;

function isDdfSpatialRemaster(song) {
  if (!song) return false;
  const hay = `${song.name || ''} ${song.title || ''} ${song.displayName || ''} ${song.path || ''}`.toLowerCase();
  return hay.includes('doki doki forever') && hay.includes('spatial remastered');
}

function songLooksLikeTravelingVoices(song) {
  if (!song) return false;
  // Published remaster is secular, not a Spatial-tagged library cut
  if (isDdfSpatialRemaster(song)) return false;
  const name = song.name || '';
  const title = song.title || '';
  const path = song.path || '';
  const id = song.id || '';
  const display = song.displayName || '';
  // Match "Traveling Voices" and versioned titles like "Traveling Voices v3"
  if (name.includes('Traveling Voices') || name.includes('Travelling Voices')) return true;
  if (title.includes('Traveling Voices') || title.includes('Travelling Voices')) return true;
  if (display.includes('Traveling Voices') || display.includes('Travelling Voices')) return true;
  if (name.includes('DDF Travel') || name.includes('DDF_travel')) return true;
  if (/jumpy/i.test(name) || /jumpy/i.test(title)) return true;
  const hay = `${title} ${path} ${id} ${display} ${name}`.toLowerCase();
  // Female-Dominant Rectangle — experimental 4-source spatial (same theater/native path)
  if (hay.includes('female-dominant') || hay.includes('female dominant') || hay.includes('female_dom')) {
    return true;
  }
  return hay.includes('traveling voices')
    || hay.includes('travelling voices')
    || hay.includes('ddf travel')
    || hay.includes('ddf_travel')
    || hay.includes('jumpy');
}

function isFemaleDomRectangleSong(song = currentSong()) {
  if (!song) return false;
  const hay = `${song.name || ''} ${song.title || ''} ${song.displayName || ''} ${song.path || ''}`.toLowerCase();
  return hay.includes('female-dominant') || hay.includes('female dominant') || hay.includes('female_dom');
}

/** Version string from title, e.g. "v3" from "Traveling Voices v3". */
function travelingVoicesVersionLabel(song = currentSong()) {
  if (!song) return '';
  const hay = `${song.name || ''} ${song.title || ''} ${song.displayName || ''}`;
  const m = hay.match(/Traveling Voices\s*(v\d+)/i) || hay.match(/\(v(\d+)\)/i);
  if (m) return m[1].toLowerCase().startsWith('v') ? m[1] : `v${m[1]}`;
  // fallback if file is known latest
  if (/traveling voices/i.test(hay)) {
    const mv = hay.match(/v(\d+)/i);
    return mv ? `v${mv[1]}` : 'v4';
  }
  return '';
}

/** Map library filename → spatial JSON slug (batch10 paths + jumpy primary). */
function spatialSlugForSong(song) {
  if (!song) return null;
  if (!songLooksLikeTravelingVoices(song)) return null;
  const hay = `${song.name || ''} ${song.title || ''} ${song.displayName || ''}`;
  // Experimental 4-source fixed rectangle (♀ L/R + ♂ F/B)
  if (isFemaleDomRectangleSong(song)) return 'female_dom_rectangle';
  // Slow Glide + SADIE/CIPIC A/B cuts share the long-whoosh compass map
  if (/slow\s*glide/i.test(hay) || /whoosh/i.test(hay) || /v7_glide/i.test(hay) || /sadie\s*(d1|h3)/i.test(hay) || /cipic/i.test(hay)) {
    return 'jumpy_slow_glide';
  }
  return 'jumpy_moving_leads';
}

/** Native HTMLAudio path (no Web Audio graph) — closest to QuickTime levels/stereo. */
function prefersNativeAudio(song = currentSong()) {
  return songLooksLikeTravelingVoices(song);
}

function maybeHighlightTravelingSong() {}

function cacheSpatialEls() {
  if (spatialEls?.panel?.isConnected) return spatialEls;
  spatialEls = {
    panel: $('spatial-guide'),
    radar: $('spatial-radar'),
    section: $('spatial-section'),
    female: $('spatial-female-text'),
    male: $('spatial-male-text'),
    cue: $('spatial-cue'),
    next: $('spatial-next'),
  };
  return spatialEls;
}

const spatialMapBySlug = {};

function normalizeSpatialMap(data) {
  const map = data && data.keyframes
    ? { ...data }
    : {
        keyframes: data?.keyframes || SPATIAL_MAP_EMBEDDED.keyframes,
        transitionSec: data?.transition_sec || data?.transitionSec || 1.15,
      };
  if (!map.transitionSec && data?.transition_sec) map.transitionSec = data.transition_sec;
  if (!map.keyframes && data?.keyframes) map.keyframes = data.keyframes;
  // Preserve multi-source rectangle architecture (4 fixed corners)
  if (data?.sources) map.sources = data.sources;
  if (data?.architecture) map.architecture = data.architecture;
  if (data?.static) map.static = data.static;
  if (data?.readout) map.readout = data.readout;
  map._times = (map.keyframes || []).map(k => k.t);
  return map;
}

// Primary (only) spatial track — jumpy / Traveling Voices
spatialMapBySlug['jumpy_moving_leads'] = normalizeSpatialMap(JSON.parse(JSON.stringify(SPATIAL_MAP_EMBEDDED)));

function fetchSpatialSlug(slug) {
  if (!slug || spatialMapBySlug[slug]) return Promise.resolve(spatialMapBySlug[slug] || null);
  // slow glide file is DDF_travel_jumpy_slow_glide.json (slug jumpy_slow_glide)
  return fetch(`./songs/spatial/DDF_travel_${slug}.json`)
    .then(r => (r.ok ? r.json() : null))
    .then(data => {
      if (!data) return null;
      spatialMapBySlug[slug] = normalizeSpatialMap(data);
      return spatialMapBySlug[slug];
    })
    .catch(() => null);
}

function preloadSpatialMaps() {
  fetchSpatialSlug('jumpy_moving_leads');
  fetchSpatialSlug('jumpy_slow_glide');
  fetchSpatialSlug('female_dom_rectangle');
  loadDdfLyrics();
  loadDdfLeadMaps();
}

function loadSpatialMap(song = currentSong()) {
  const slug = spatialSlugForSong(song) || 'jumpy_moving_leads';
  if (spatialMapBySlug[slug]) {
    spatialMapCache = spatialMapBySlug[slug];
    return spatialMapCache;
  }
  fetchSpatialSlug(slug).then(map => {
    if (!map) return;
    if ((spatialSlugForSong(currentSong()) || 'jumpy_moving_leads') === slug) {
      spatialMapCache = map;
      spatialForcePaint = true;
      paintSpatialGuide(currentCalibratedTime(), true);
    }
  });
  spatialMapCache = spatialMapBySlug['jumpy_moving_leads']
    || normalizeSpatialMap(JSON.parse(JSON.stringify(SPATIAL_MAP_EMBEDDED)));
  return spatialMapCache;
}

function resetSpatialUiCache() {
  spatialLastUi = { f: '', m: '', sec: '', cue: '', next: '', az: 999, el: 999 };
}

// Girl color themes ONLY (not male/female dual-lead). Layout flag spatial-song-active is separate.
const DDLC_THEME_CLASSES = [
  'theme-sayori', 'theme-natsuki', 'theme-yuri', 'theme-monika',
];

function isMultiGirlDdfOriginal(song) {
  if (!song) return false;
  const hay = `${song.name || ''} ${song.title || ''} ${song.displayName || ''}`.toLowerCase();
  const hits = ['sayori', 'natsuki', 'yuri', 'monika'].filter(g => hay.includes(g));
  return hits.length >= 3 && hay.includes('doki doki forever');
}

/** Doki Doki Forever (Lofi) — slower ~111 BPM stretch of the OR3O cut. */
function isDdfLofiSong(song) {
  if (!song) return false;
  const hay = `${song.name || ''} ${song.title || ''} ${song.displayName || ''} ${song.path || ''} ${song.id || ''}`.toLowerCase();
  return hay.includes('doki doki forever') && /\blofi\b/.test(hay);
}

function isDdfFamilySong(song) {
  if (!song) return false;
  const hay = `${song.name || ''} ${song.title || ''} ${song.displayName || ''} ${song.path || ''}`.toLowerCase();
  return (
    hay.includes('doki doki forever')
    || hay.includes('traveling voices')
    || hay.includes('travelling voices')
    || hay.includes('ddf travel')
    || hay.includes('ddf_travel')
    || hay.includes('jumpy')
    || hay.includes('drum-centered')
    || hay.includes('ddlc')
    || hay.includes('literature club')
  );
}

function detectDdlcGirlTheme(song) {
  if (!song) return null;
  const hay = `${song.name || ''} ${song.title || ''} ${song.displayName || ''} ${song.path || ''}`.toLowerCase();
  // Explicit girl name in title wins
  if (hay.includes('sayori')) return 'theme-sayori';
  if (hay.includes('natsuki')) return 'theme-natsuki';
  if (hay.includes('yuri') && !hay.includes('forever')) return 'theme-yuri';
  if (hay.includes('monika') && !isDdfFamilySong(song)) return 'theme-monika';
  // Multi-girl original OR any DDF-family / Travel track → rotate the four girls by section
  // (user asked for girl themes, not male/female lead colors)
  if (isMultiGirlDdfOriginal(song) || isDdfFamilySong(song)) return 'theme-ddl-cast';
  if (hay.includes('monika')) return 'theme-monika';
  return null;
}

/**
 * OR3O Doki Doki Forever — active girl by REAL lyric timing.
 * Cast: rachie=Sayori, Chi-Chi=Natsuki, Kathy-chan=Yuri, OR3O=Monika.
 * Times from synced LRC (lrclib) + character labels (lyrics.com).
 * Checked against remaster vocal energy (V2 restart ~81s after mid-song gap).
 * [startSec, endSec, theme, label]
 */
const DDLC_GIRL_BY_LYRIC = [
  [0.00, 11.56, 'theme-monika', 'Intro · Monika'],
  // Verse 1
  [11.56, 22.68, 'theme-sayori', 'Hey hey · Sayori'],
  [22.68, 34.56, 'theme-natsuki', 'Sundae · Natsuki'],
  // Pre-chorus 1
  [34.56, 39.76, 'theme-yuri', 'When we touch · Yuri'],
  [39.76, 46.06, 'theme-sayori', 'Choose one · Sayori'],
  // Chorus 1
  [46.06, 58.00, 'theme-natsuki', 'Tell me · Natsuki'],
  [58.00, 67.63, 'theme-sayori', 'Will it be okay · Sayori'],
  [67.63, 81.28, 'theme-monika', 'Never apart · Monika'],
  // Verse 2 (after instrumental break)
  [81.28, 92.44, 'theme-yuri', 'Next to you · Yuri'],
  [92.44, 93.46, 'theme-sayori', 'I really love · Sayori'],
  [93.46, 104.70, 'theme-monika', 'Way you write · Monika'],
  // Pre-chorus 2
  [104.70, 109.59, 'theme-natsuki', 'Tasty love · Natsuki'],
  [109.59, 116.14, 'theme-yuri', 'Make the cut · Yuri'],
  // Chorus 2
  [116.14, 127.67, 'theme-monika', 'Leave you be · Monika'],
  // "How can I convey…" is Yuri; vow return is Monika (user correction — was wrongly lumped as Yuri)
  [127.67, 135.49, 'theme-yuri', 'How can I convey · Yuri'],
  [135.49, 139.50, 'theme-monika', 'Together forever · Monika'],
  // Bridge
  [139.50, 158.83, 'theme-monika', 'One by one · Monika'],
  // Outro
  [158.83, 170.96, 'theme-sayori', 'Together forever · Sayori'],
  [170.96, 999.0, 'theme-monika', 'In my heart · Monika'],
];

/**
 * Lofi girl map — same cast order as DDLC_GIRL_BY_LYRIC, times stretched to the
 * ~268s Lofi file (RMS fit vs OR3O: t_lofi ≈ 0.60 + t_orig * 1.489).
 */
const DDLC_GIRL_BY_LYRIC_LOFI = [
  [0.00, 17.81, 'theme-monika', 'Intro · Monika'],
  [17.81, 34.37, 'theme-sayori', 'Hey hey · Sayori'],
  [34.37, 52.06, 'theme-natsuki', 'Sundae · Natsuki'],
  [52.06, 59.80, 'theme-yuri', 'When we touch · Yuri'],
  [59.80, 69.18, 'theme-sayori', 'Choose one · Sayori'],
  [69.18, 86.96, 'theme-natsuki', 'Tell me · Natsuki'],
  [86.96, 101.30, 'theme-sayori', 'Will it be okay · Sayori'],
  [101.30, 121.63, 'theme-monika', 'Never apart · Monika'],
  [121.63, 138.24, 'theme-yuri', 'Next to you · Yuri'],
  [138.24, 139.76, 'theme-sayori', 'I really love · Sayori'],
  [139.76, 156.50, 'theme-monika', 'Way you write · Monika'],
  [156.50, 163.78, 'theme-natsuki', 'Tasty love · Natsuki'],
  [163.78, 173.53, 'theme-yuri', 'Make the cut · Yuri'],
  [173.53, 190.70, 'theme-monika', 'Leave you be · Monika'],
  // Lofi stretch of 127.67–135.49 (Yuri) then 135.49–139.50 (Monika vow — user correction)
  [190.70, 202.34, 'theme-yuri', 'How can I convey · Yuri'],
  [202.34, 208.32, 'theme-monika', 'Together forever · Monika'],
  [208.32, 237.10, 'theme-monika', 'One by one · Monika'],
  [237.10, 255.16, 'theme-sayori', 'Together forever · Sayori'],
  [255.16, 999.0, 'theme-monika', 'In my heart · Monika'],
];

let lastDdlcGirlTheme = '';
let lastDdlcGirlLabel = '';

function girlLyricMapForSong(song = currentSong()) {
  return isDdfLofiSong(song) ? DDLC_GIRL_BY_LYRIC_LOFI : DDLC_GIRL_BY_LYRIC;
}

function girlThemeAtTime(timeSec = 0, song = currentSong()) {
  const t = Number(timeSec) || 0;
  const map = girlLyricMapForSong(song);
  for (const [a, b, theme, label] of map) {
    if (t >= a && t < b) return { theme, label };
  }
  const last = map[map.length - 1];
  return { theme: last[2], label: last[3] };
}

function updateDdlcCastTheme(timeSec = currentCalibratedTime(), song = currentSong()) {
  const { theme: next, label } = girlThemeAtTime(timeSec, song);
  lastDdlcGirlLabel = label || '';
  if (next === lastDdlcGirlTheme && document.body.classList.contains(next)) {
    refreshNowKickerThemeHint(song);
    return;
  }
  lastDdlcGirlTheme = next;
  DDLC_THEME_CLASSES.forEach(c => document.body.classList.remove(c));
  document.body.classList.add(next);
  refreshNowKickerThemeHint(song);
}

function clearDdlcThemes() {
  DDLC_THEME_CLASSES.forEach(c => document.body.classList.remove(c));
}

function applySongTheme(song = currentSong()) {
  clearDdlcThemes();
  const theme = detectDdlcGirlTheme(song);
  if (!theme) return;
  // All multi-DDF / Travel tracks rotate the four girls — never pink/teal "male vs female"
  if (theme === 'theme-ddl-cast') {
    updateDdlcCastTheme(currentCalibratedTime());
    return;
  }
  document.body.classList.add(theme);
  refreshNowKickerThemeHint(song);
}

function spatialPathLabel(song = currentSong(), { compact = true } = {}) {
  const slug = spatialSlugForSong(song);
  if (!slug) return 'Opposite leads';
  if (slug === 'female_dom_rectangle') {
    return compact ? '♀ dom · rectangle' : 'Female-Dominant Rectangle (♀ L/R · ♂ F/B)';
  }
  const pretty = slug
    .replace(/^\d+_/, '')
    .replace(/_/g, ' ')
    .replace(/\b\w/g, c => c.toUpperCase());
  const num = slug.match(/^(\d+)/)?.[1];
  if (!num) return pretty;
  // Compact for dock max-height / ellipsis (e.g. "04 · Clockwise Ring")
  if (compact) {
    const short = pretty.length > 18 ? `${pretty.slice(0, 16)}…` : pretty;
    return `${num} · ${short}`;
  }
  return `Path ${num} · ${pretty}`;
}

function activeGirlLabel() {
  if (document.body.classList.contains('theme-sayori')) return 'Sayori';
  if (document.body.classList.contains('theme-natsuki')) return 'Natsuki';
  if (document.body.classList.contains('theme-yuri')) return 'Yuri';
  if (document.body.classList.contains('theme-monika')) return 'Monika';
  return '';
}

function refreshNowKickerThemeHint(song = currentSong()) {
  const kicker = $('now-kicker');
  if (!kicker) return;
  const base = currentPlaylist || song?.collectionLabel || 'vp';
  const girl = activeGirlLabel();
  // Prefer lyric-section label (e.g. "Ch1 · Monika") when cast map is active
  const section = (detectDdlcGirlTheme(song) === 'theme-ddl-cast' && lastDdlcGirlLabel)
    ? lastDdlcGirlLabel
    : girl;
  if (songLooksLikeTravelingVoices(song)) {
    // Minimal: just the active girl / section — no "Spatial / dual lead" tech chrome
    kicker.textContent = section || 'Doki Doki Forever';
    return;
  }
  if (section) kicker.textContent = `${base} · ${section}`;
  else kicker.textContent = base;
}

function setSpatialSong(song = currentSong()) {
  const els = cacheSpatialEls();
  applySongTheme(song);
  const want = songLooksLikeTravelingVoices(song);
  if (!want) {
    spatialActive = false;
    stopSpatialLoop();
    resetSpatialUiCache();
    if (els.panel) els.panel.classList.add('hidden');
    document.body.classList.remove('spatial-song-active');
    setDdfTheaterActive(false, song);
    return;
  }
  // Re-resolve map for this variant (uses preloaded batch10 JSON when available)
  const wantSlug = spatialSlugForSong(song);
  if (!(wantSlug && spatialMapBySlug[wantSlug] && spatialMapCache === spatialMapBySlug[wantSlug])) {
    spatialMapCache = null;
  }
  const map = loadSpatialMap(song);
  if (!map) return;
  spatialActive = true;
  spatialForcePaint = true;
  resetSpatialUiCache();
  document.body.classList.add('spatial-song-active');

  const theater = wantsDdfTheater(song);
  if (theater) {
    // Full DDLC theater owns the UI; keep compact dock hidden
    if (els.panel) {
      els.panel.classList.add('hidden');
      els.panel.style.display = 'none';
    }
    setDdfTheaterActive(true, song);
  } else {
    setDdfTheaterActive(false, song);
    if (els.panel) {
      els.panel.classList.remove('hidden');
      els.panel.style.display = '';
      const kicker = els.panel.querySelector('.spatial-kicker');
      if (kicker) {
        kicker.innerHTML = 'Where the audio is <span class="spatial-hq-chip" title="Native HTMLAudio · AAC stereo, no Web Audio coloring">HQ</span>';
      }
      if (els.section) els.section.textContent = spatialPathLabel(song);
    }
  }
  refreshNowKickerThemeHint(song);
  ensureSpatialRadar();
  paintSpatialGuide(currentCalibratedTime(), true);
  syncSpatialLoop();
  // spatial-song-active / ddf-theater-active change grid rows — remeasure bars
  if (isNowViewActive()) scheduleNowLayoutSync();
}

function isNowViewActive() {
  return !!document.getElementById('view-now')?.classList.contains('active');
}

function syncSpatialLoop() {
  if (spatialActive && isNowViewActive()) startSpatialLoop();
  else stopSpatialLoop();
}

function startSpatialLoop() {
  if (spatialTimer) return;
  const run = () => {
    if (!spatialActive || !isNowViewActive()) {
      stopSpatialLoop();
      return;
    }
    const force = spatialForcePaint;
    spatialForcePaint = false;
    paintSpatialGuide(currentCalibratedTime(), force);
  };
  run();
  spatialTimer = setInterval(run, SPATIAL_MS);
}

function stopSpatialLoop() {
  if (spatialTimer) {
    clearInterval(spatialTimer);
    spatialTimer = 0;
  }
}

function wrapAzDelta(a, b) {
  let d = (b - a + 180) % 360;
  if (d < 0) d += 360;
  return d - 180;
}

function normalizeAz(az) {
  let a = (az + 180) % 360;
  if (a < 0) a += 360;
  return a - 180;
}

function smoothstep(u) {
  const x = u < 0 ? 0 : u > 1 ? 1 : u;
  return x * x * (3 - 2 * x);
}

function findKeyframeIndex(times, t) {
  // largest i with times[i] <= t
  let lo = 0;
  let hi = times.length - 1;
  if (t <= times[0]) return 0;
  if (t >= times[hi]) return hi;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (times[mid] <= t) lo = mid;
    else hi = mid - 1;
  }
  return lo;
}

function interpolateSpatialPose(map, timeSec) {
  const kfs = map.keyframes;
  const times = map._times;
  if (!kfs || !kfs.length) return null;
  const t = timeSec > 0 ? timeSec : 0;
  const transition = map.transitionSec || 3;
  if (t <= times[0]) {
    const k = kfs[0];
    return { az: k.az, el: k.el, section: k.section, cue: k.cue, next: kfs[1] || null, progress: 1 };
  }
  const lastI = kfs.length - 1;
  if (t >= times[lastI]) {
    const k = kfs[lastI];
    return { az: k.az, el: k.el, section: k.section, cue: k.cue, next: null, progress: 1 };
  }
  const i = Math.min(findKeyframeIndex(times, t), lastI - 1);
  const a = kfs[i];
  const b = kfs[i + 1];
  const tStart = a.t > b.t - transition ? a.t : b.t - transition;
  let u = 0;
  if (t > tStart) u = smoothstep((t - tStart) / (b.t - tStart || 1e-6));
  const az = normalizeAz(a.az + wrapAzDelta(a.az, b.az) * u);
  const el = a.el + (b.el - a.el) * u;
  const section = u < 0.5 ? a.section : b.section;
  const cue = u < 0.15 ? a.cue : (u > 0.85 ? b.cue : `Moving → ${b.cue}`);
  return { az, el, section, cue, next: b, progress: u };
}

function describeDirection(az, el) {
  const rad = (az * Math.PI) / 180;
  const rear = 0.5 * (1 - Math.cos(rad));
  const pan = Math.sin(rad);
  let horiz;
  if (rear > 0.72 && pan * pan < 0.1225) horiz = 'directly behind';
  else if (rear < 0.22 && pan * pan < 0.078) horiz = 'directly in front';
  else if (pan < -0.72) horiz = rear > 0.45 ? 'back-left' : (rear < 0.25 ? 'front-left' : 'hard left');
  else if (pan > 0.72) horiz = rear > 0.45 ? 'back-right' : (rear < 0.25 ? 'front-right' : 'hard right');
  else if (pan < -0.25) horiz = rear > 0.5 ? 'rear-left' : 'front-left';
  else if (pan > 0.25) horiz = rear > 0.5 ? 'rear-right' : 'front-right';
  else horiz = rear > 0.5 ? 'behind' : 'in front';

  let height = '';
  if (el > 0.55) height = ' · high';
  else if (el > 0.2) height = ' · slightly high';
  else if (el < -0.55) height = ' · low';
  else if (el < -0.2) height = ' · slightly low';
  return horiz + height;
}

function isDdfTheaterMode() {
  return document.body.classList.contains('ddf-theater-active');
}

function compassCanvas() {
  if (isDdfTheaterMode()) return $('ddf-compass') || $('spatial-radar');
  return $('spatial-radar');
}

function ensureSpatialRadar() {
  const canvas = compassCanvas();
  if (!canvas) return null;
  // Theater: large Audio Compass; dock: compact 64px
  const size = isDdfTheaterMode() ? 300 : 64;
  if (canvas.width !== size || canvas.height !== size) {
    canvas.width = size;
    canvas.height = size;
    spatialCtx = null; // force new context after resize
  }
  if (!spatialCtx || spatialCtx.canvas !== canvas) {
    spatialCtx = canvas.getContext('2d', { alpha: true });
  }
  spatialRadarReady = true;
  return spatialCtx;
}

function drawSpatialRadar(pose, map = spatialMapCache) {
  const ctx = ensureSpatialRadar();
  if (!ctx || !pose) return;
  const size = ctx.canvas.width || 64;
  const theater = size >= 200;
  const cx = size / 2;
  const cy = size / 2;
  // Theater: fill most of the circular frame (CSS frame + canvas are the same circle)
  // Dock: compact 64px radar
  const r = theater ? size * 0.40 : 20;

  ctx.clearRect(0, 0, size, size);

  // Front hemisphere hint (subtle) so front/back reads faster
  ctx.fillStyle = 'rgba(255,255,255,0.035)';
  ctx.beginPath();
  ctx.arc(cx, cy, r, Math.PI, 0);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,0.08)';
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = 'rgba(255,255,255,0.16)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.45, 0, Math.PI * 2);
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx - r, cy);
  ctx.lineTo(cx + r, cy);
  ctx.moveTo(cx, cy - r);
  ctx.lineTo(cx, cy + r);
  ctx.stroke();

  const labelPx = theater ? 13 : 8;
  ctx.fillStyle = theater ? 'rgba(255,220,235,0.85)' : 'rgba(235,235,240,0.5)';
  ctx.font = `700 ${labelPx}px system-ui,sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const edge = theater ? 16 : 7;
  ctx.fillText('F', cx, cy - r + edge);
  ctx.fillText('B', cx, cy + r - edge);
  ctx.fillText('L', cx - r + edge, cy);
  ctx.fillText('R', cx + r - edge, cy);

  ctx.fillStyle = 'rgba(235,235,240,0.9)';
  ctx.beginPath();
  ctx.arc(cx, cy, theater ? 4 : 2, 0, Math.PI * 2);
  ctx.fill();

  function xyFor(az, el) {
    const rad = (az * Math.PI) / 180;
    const rear = 0.5 * (1 - Math.cos(rad));
    const ring = r * (0.42 + rear * 0.42 + Math.min(0.14, Math.abs(el) * 0.1));
    return {
      x: cx + Math.sin(rad) * ring,
      y: cy - Math.cos(rad) * ring,
      rear,
      s: (theater ? 7 : 2.8) + Math.max(0, el) * (theater ? 3 : 1.5) + (el < 0 ? Math.abs(el) * 0.35 : 0),
    };
  }

  function plot(az, el, color, letter = null) {
    const { x, y, rear, s } = xyFor(az, el);
    // Rear: dashed outer ring + dim fill so F/B reads without stereo headphones
    if (rear > 0.55) {
      ctx.fillStyle = color === '#ff7eb6' ? 'rgba(255,126,182,0.22)' : 'rgba(94,234,212,0.22)';
      ctx.beginPath();
      ctx.arc(x, y, s + (theater ? 6 : 3.2), 0, Math.PI * 2);
      ctx.fill();
      ctx.setLineDash(theater ? [4, 4] : [2, 2]);
      ctx.strokeStyle = color === '#ff7eb6' ? 'rgba(255,126,182,0.7)' : 'rgba(94,234,212,0.7)';
      ctx.lineWidth = theater ? 2 : 1.25;
      ctx.beginPath();
      ctx.arc(x, y, s + (theater ? 5 : 2.6), 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.fillStyle = color;
    ctx.globalAlpha = rear > 0.55 ? 0.82 : 1;
    ctx.beginPath();
    ctx.arc(x, y, s, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    // Gender letter on theater dots
    if (theater) {
      ctx.fillStyle = 'rgba(20,10,24,0.9)';
      ctx.font = '800 11px system-ui,sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const ch = letter || (color === '#ff7eb6' ? 'F' : 'M');
      ctx.fillText(ch, x, y + 0.5);
    }
    if (el > 0.35) {
      ctx.strokeStyle = color;
      ctx.lineWidth = theater ? 2 : 1;
      ctx.beginPath();
      ctx.arc(x, y, s + (theater ? 3 : 1.6), 0, Math.PI * 2);
      ctx.stroke();
    } else if (el < -0.35) {
      // Low elevation: small underline tick
      ctx.strokeStyle = color;
      ctx.lineWidth = theater ? 2 : 1.25;
      ctx.beginPath();
      ctx.moveTo(x - s, y + s + 1.5);
      ctx.lineTo(x + s, y + s + 1.5);
      ctx.stroke();
    }
    return { x, y };
  }

  // Multi-source rectangle architecture (♀ L/R + ♂ F/B) — draw all corners + edges
  const sources = map?.sources;
  if (sources && sources.length >= 2) {
    const pts = sources.map(s => {
      const color = s.role === 'female' ? '#ff7eb6' : '#5eead4';
      const letter = s.role === 'female' ? 'F' : 'M';
      const p = plot(s.az, s.el ?? 0, color, letter);
      return { ...p, role: s.role, id: s.id };
    });
    // Faint rectangle edges (F1–M1–F2–M2–F1) when we have the classic 4 corners
    if (pts.length >= 4 && theater) {
      const byId = Object.fromEntries(pts.map(p => [p.id, p]));
      const order = ['F1', 'M1', 'F2', 'M2', 'F1'];
      if (order.every((id, i) => i === order.length - 1 || byId[id])) {
        ctx.strokeStyle = 'rgba(255,255,255,0.22)';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        order.forEach((id, i) => {
          const p = byId[id];
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        });
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }
    return;
  }

  // Legacy dual-lead: female at pose, male opposite
  plot(pose.az, pose.el, '#ff7eb6', 'F');
  plot(normalizeAz(pose.az + 180), -pose.el, '#5eead4', 'M');
}

function setTextIfChanged(el, value, key) {
  if (!el) return;
  if (spatialLastUi[key] === value) return;
  spatialLastUi[key] = value;
  el.textContent = value;
}

function paintSpatialGuide(timeSec, force = false) {
  if (!spatialActive || !spatialMapCache) return;
  const els = cacheSpatialEls();
  const theater = isDdfTheaterMode();
  // Dock hidden in theater; still paint large compass + lyrics
  if (!theater && (!els.panel || els.panel.classList.contains('hidden'))) return;

  const pose = interpolateSpatialPose(spatialMapCache, timeSec);
  if (!pose) return;

  // Coarse snap for canvas: only redraw when ~4° or el moves meaningfully
  // Static multi-source maps (rectangle) only need a forced/first paint
  const isStaticRect = !!(spatialMapCache?.static || spatialMapCache?.sources?.length);
  const azQ = isStaticRect ? 0 : Math.round(pose.az / 4) * 4;
  const elQ = isStaticRect ? 0 : Math.round(pose.el * 5) / 5;
  if (force || spatialLastUi.az !== azQ || spatialLastUi.el !== elQ) {
    spatialLastUi.az = azQ;
    spatialLastUi.el = elQ;
    drawSpatialRadar(pose, spatialMapCache);
  }

  let fDir;
  let mDir;
  if (spatialMapCache?.sources?.length) {
    // Rectangle readout: dual female L/R + dual male F/B (not "opposite pair")
    const fs = spatialMapCache.sources.filter(s => s.role === 'female');
    const ms = spatialMapCache.sources.filter(s => s.role === 'male');
    fDir = fs.length
      ? fs.map(s => describeDirection(s.az, s.el ?? 0)).join(' · ')
      : 'dual lead';
    mDir = ms.length
      ? ms.map(s => describeDirection(s.az, s.el ?? 0)).join(' · ')
      : 'dual support';
  } else {
    const mAz = normalizeAz(pose.az + 180);
    const mEl = -pose.el;
    fDir = describeDirection(pose.az, pose.el);
    mDir = describeDirection(mAz, mEl);
  }
  // Compact path + phrase (dock is height-capped)
  const pathBit = spatialPathLabel(currentSong(), { compact: true });
  const secLabel = pose.section ? `${pathBit} · ${pose.section}` : pathBit;
  setTextIfChanged(els.section, secLabel, 'sec');
  setTextIfChanged(els.female, fDir, 'f');
  setTextIfChanged(els.male, mDir, 'm');
  setTextIfChanged(els.cue, pose.cue || '', 'cue');

  let nextText = '';
  if (pose.next) {
    const eta = pose.next.t - timeSec;
    nextText = eta > 0.05
      ? `Next in ${eta.toFixed(0)}s: ${pose.next.cue}`
      : `Next: ${pose.next.cue}`;
  } else {
    nextText = 'End of spatial cues';
  }
  setTextIfChanged(els.next, nextText, 'next');

  if (theater) {
    paintDdfTheater(timeSec, pose, fDir, mDir, force);
  }

  // Rotate girl colors on cast / DDF-family tracks while playing
  if (detectDdlcGirlTheme(currentSong()) === 'theme-ddl-cast') {
    updateDdlcCastTheme(timeSec);
  }
}

/* ---------- DDF Theater (full DDLC custom UI) ---------- */
let ddfLyricsCache = null;
let ddfLeadMaps = null;
let ddfLastLineIdx = -1;
let ddfLastLeadMode = '';
let ddfFullListBuilt = false;
let ddfTheaterEls = null;
let ddfFullOpen = false;

/**
 * DDF stage FX — NO character images.
 * Full-bleed canvas effects color-coded per active girl (Sayori/Natsuki/Yuri/Monika).
 * Aggressive by design; dial down later if needed.
 */
const DDF_GIRL_PALETTE = {
  sayori: {
    bg: [14, 28, 48],
    primary: [87, 199, 255],
    secondary: [255, 143, 171],
    accent: [255, 240, 250],
    mode: 'hearts',
  },
  natsuki: {
    bg: [48, 14, 28],
    primary: [255, 140, 180],
    secondary: [255, 80, 140],
    accent: [255, 230, 100],
    mode: 'spark',
  },
  yuri: {
    bg: [22, 10, 42],
    primary: [124, 77, 255],
    secondary: [180, 140, 255],
    accent: [230, 220, 255],
    mode: 'ink',
  },
  monika: {
    bg: [8, 28, 20],
    primary: [16, 185, 129],
    secondary: [80, 255, 180],
    accent: [200, 255, 230],
    mode: 'glitch',
  },
};

/* Same visual density, cheaper draws: fewer path objects, no pixel-heart loops */
const DDF_FX_PARTICLES = Array.from({ length: 72 }, (_, i) => ({
  x: seededUnit((i + 1) * 17.3),
  y: seededUnit((i + 1) * 41.9),
  z: 0.35 + seededUnit((i + 1) * 7.7) * 0.65,
  sp: 0.25 + seededUnit((i + 1) * 29.1) * 1.4,
  ph: seededUnit((i + 1) * 11.5) * Math.PI * 2,
  kind: i % 5,
  size: 6 + seededUnit((i + 1) * 3.3) * 22,
}));

const DDF_FX_BEAMS = Array.from({ length: 12 }, (_, i) => ({
  origin: i % 4,
  phase: seededUnit((i + 1) * 13.1) * Math.PI * 2,
  speed: 0.18 + seededUnit((i + 1) * 19.7) * 0.55,
  width: 0.018 + seededUnit((i + 1) * 8.2) * 0.04,
  colorIndex: i % 3,
  ox: seededUnit(i * 2.1),
  oy: seededUnit(i * 3.3),
}));

let ddfFxSizeKey = '';
let ddfFxLastPaint = 0;
let ddfFxRaf = 0;
let ddfFxCtx = null;
const DDF_FX_MIN_MS = 33; // ~30fps — keeps effects, cuts main-thread load vs 60+

function activeDdfGirlKey() {
  if (document.body.classList.contains('theme-sayori')) return 'sayori';
  if (document.body.classList.contains('theme-natsuki')) return 'natsuki';
  if (document.body.classList.contains('theme-yuri')) return 'yuri';
  if (document.body.classList.contains('theme-monika')) return 'monika';
  return 'monika';
}

/** Cheap vector heart (2 arcs + triangle) — same look as pixel heart, ~40x less work */
function drawFastHeart(ctx, x, y, size, fillStyle, alpha, angle = 0) {
  if (alpha <= 0.01 || size < 1) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.globalAlpha *= alpha;
  ctx.fillStyle = fillStyle;
  const s = size * 0.5;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.7);
  ctx.bezierCurveTo(-s * 1.2, s * 0.05, -s * 0.9, -s * 0.85, 0, -s * 0.35);
  ctx.bezierCurveTo(s * 0.9, -s * 0.85, s * 1.2, s * 0.05, 0, s * 0.7);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function resizeDdfFxCanvas(force = false) {
  const canvas = $('ddf-fx');
  const root = $('ddf-theater');
  if (!canvas || !root || root.classList.contains('hidden')) return false;
  const rect = root.getBoundingClientRect();
  if (rect.width < 2 || rect.height < 2) return false;
  // Cap DPR at 1 — full retina on a full-bleed FX canvas is the main lag source
  const dpr = 1;
  const w = Math.max(2, Math.floor(rect.width * dpr));
  const h = Math.max(2, Math.floor(rect.height * dpr));
  const key = `${w}x${h}`;
  if (!force && key === ddfFxSizeKey && ddfFxCtx) return true;
  canvas.width = w;
  canvas.height = h;
  canvas.style.width = `${rect.width}px`;
  canvas.style.height = `${rect.height}px`;
  ddfFxSizeKey = key;
  ddfFxCtx = canvas.getContext('2d', { alpha: false, desynchronized: true });
  return !!ddfFxCtx;
}

function startDdfFxLoop() {
  if (ddfFxRaf || audio.paused || document.hidden || !isNowViewActive()
    || !document.body.classList.contains('ddf-theater-active')) return;
  const tick = (now) => {
    ddfFxRaf = 0;
    if (audio.paused || document.hidden || !isNowViewActive()
      || !document.body.classList.contains('ddf-theater-active')) {
      stopDdfFxLoop();
      return;
    }
    ddfFxRaf = requestAnimationFrame(tick);
    if (now - ddfFxLastPaint < DDF_FX_MIN_MS) return;
    paintDdfTheaterFx(currentCalibratedTime());
  };
  ddfFxRaf = requestAnimationFrame(tick);
}

function stopDdfFxLoop() {
  if (ddfFxRaf) {
    cancelAnimationFrame(ddfFxRaf);
    ddfFxRaf = 0;
  }
}

function paintDdfTheaterFx(timeSec = currentCalibratedTime()) {
  const canvas = $('ddf-fx');
  const root = $('ddf-theater');
  if (!canvas || !root || root.classList.contains('hidden')) return;
  if (!resizeDdfFxCanvas()) return;
  const ctx = ddfFxCtx;
  if (!ctx) return;

  const w = canvas.width;
  const h = canvas.height;
  const girl = activeDdfGirlKey();
  const pal = DDF_GIRL_PALETTE[girl] || DDF_GIRL_PALETTE.monika;
  const p = pal.primary;
  const s = pal.secondary;
  const a = pal.accent;
  const bg = pal.bg;
  const t = performance.now() / 1000;
  const profile = effectProfileForSong() || DDF_EFFECT_PROFILE;
  const section = effectSectionAt(profile, timeSec);
  // Lofi profile already uses softer section intensities; extra chill dampener for canvas FX
  const lofiEase = profile.lofi ? 0.72 : 1;
  const sectionPower = ((section?.intensity || 0.4) * (section?.fadeLevel ?? 1)) * lofiEase;
  const chorus = section?.chorus ? sectionPower : 0;
  const beat = beatPulseForProfile(profile, timeSec) * (profile.lofi ? 0.85 : 1);
  const bpm = profile.bpm || 165;
  const beatHz = bpm / 60;
  const heartWave = 0.5 + 0.5 * Math.sin(t * beatHz * Math.PI * 2);
  const energy = clamp(0, 1, 0.35 + sectionPower * 0.45 + beat * 0.35 + chorus * 0.35);
  // Rings + bloom MUST sit on the Audio Compass, not a guessed canvas midpoint
  const compass = getCompassFxAnchor(canvas);
  const cx = compass?.cx ?? w * 0.5;
  const cy = compass?.cy ?? h * 0.42;
  const ringBase = compass?.radius ?? Math.min(w, h) * 0.12;
  const scale = Math.max(1, Math.min(w, h) / 700);
  const maxDim = Math.max(w, h);
  const minDim = Math.min(w, h);
  // Travel distance: leave the compass rim and expand into the stage
  const ringTravel = Math.max(ringBase * 1.8, minDim * 0.38);

  // Base fill
  ctx.fillStyle = `rgb(${bg[0]},${bg[1]},${bg[2]})`;
  ctx.fillRect(0, 0, w, h);

  // One radial wash (not per-particle) — centered on compass
  const field = ctx.createRadialGradient(
    cx + Math.sin(t * 0.4) * w * 0.04,
    cy + Math.cos(t * 0.35) * h * 0.03,
    0, cx, cy, maxDim * (0.55 + energy * 0.25)
  );
  field.addColorStop(0, `rgba(${p[0]},${p[1]},${p[2]},${0.55 + energy * 0.35})`);
  field.addColorStop(0.4, `rgba(${s[0]},${s[1]},${s[2]},${0.32 + energy * 0.22})`);
  field.addColorStop(1, `rgba(${bg[0]},${bg[1]},${bg[2]},1)`);
  ctx.fillStyle = field;
  ctx.fillRect(0, 0, w, h);

  ctx.save();
  ctx.globalCompositeOperation = 'lighter';

  // Beams — keep all, skip nested save when possible
  const length = maxDim * (1.05 + chorus * 0.35);
  for (let i = 0; i < DDF_FX_BEAMS.length; i++) {
    const beam = DDF_FX_BEAMS[i];
    const color = i % 3 === 0 ? p : i % 3 === 1 ? s : a;
    const originPhase = (beam.origin + ((t * 0.2) | 0)) & 3;
    let ox; let oy; let base;
    if (originPhase === 0) { ox = w * (0.08 + beam.ox * 0.84); oy = -h * 0.05; base = Math.PI * 0.5; }
    else if (originPhase === 1) { ox = w * 1.05; oy = h * (0.1 + beam.oy * 0.8); base = Math.PI; }
    else if (originPhase === 2) { ox = w * (0.08 + beam.ox * 0.84); oy = h * 1.05; base = -Math.PI * 0.5; }
    else { ox = -w * 0.05; oy = h * (0.1 + beam.oy * 0.8); base = 0; }
    const angle = base + Math.sin(t * beam.speed + beam.phase) * (0.5 + chorus * 0.3) + beat * 0.12;
    const half = length * (beam.width + beat * 0.025 + energy * 0.01);
    const alpha = (0.07 + energy * 0.14 + chorus * 0.16 + beat * 0.12) * (0.7 + (i % 3) * 0.12);
    ctx.save();
    ctx.translate(ox, oy);
    ctx.rotate(angle);
    const g = ctx.createLinearGradient(0, 0, length, 0);
    g.addColorStop(0, `rgba(${color[0]},${color[1]},${color[2]},${alpha * 1.7})`);
    g.addColorStop(0.5, `rgba(${color[0]},${color[1]},${color[2]},${alpha})`);
    g.addColorStop(1, `rgba(${color[0]},${color[1]},${color[2]},0)`);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(length, half);
    ctx.lineTo(length, -half);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Beat rings — start at compass rim and expand outward (aligned with Audio Compass)
  for (let r = 0; r < 5; r++) {
    const life = (beat * 0.85 + r * 0.18 + heartWave * 0.08) % 1;
    const rad = ringBase * 0.98 + ringTravel * life * (0.95 + chorus * 0.25);
    const alpha = (1 - life) * (0.22 + energy * 0.24 + beat * 0.22);
    if (alpha < 0.02) continue;
    const col = r & 1 ? s : p;
    ctx.strokeStyle = `rgba(${col[0]},${col[1]},${col[2]},${alpha})`;
    ctx.lineWidth = (2 + (1 - life) * 5) * scale;
    ctx.beginPath();
    ctx.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Particles — solid fills/strokes (no per-particle gradients)
  const mode = pal.mode;
  for (let i = 0; i < DDF_FX_PARTICLES.length; i++) {
    const pt = DDF_FX_PARTICLES[i];
    const drift = t * pt.sp * (0.08 + energy * 0.12);
    const x = ((pt.x + Math.sin(t * 0.35 + pt.ph) * 0.06 + 1) % 1) * w;
    const y = ((pt.y + drift) % 1.15) * h - h * 0.08;
    const size = pt.size * scale * pt.z * (0.7 + beat * 0.55 + energy * 0.35);
    const alpha = (0.1 + energy * 0.22 + beat * 0.14) * pt.z;
    const col = i & 1 ? p : s;
    const colCss = `rgb(${col[0]},${col[1]},${col[2]})`;

    if (mode === 'hearts') {
      if (pt.kind < 3) {
        drawFastHeart(ctx, x, y, size, colCss, alpha * 1.35, t * 0.4 + pt.ph);
      } else {
        ctx.globalAlpha = alpha * 1.2;
        ctx.fillStyle = `rgb(${a[0]},${a[1]},${a[2]})`;
        ctx.beginPath();
        ctx.arc(x, y, size * 0.55, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    } else if (mode === 'spark') {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(t * (1.2 + pt.sp) + pt.ph);
      ctx.strokeStyle = `rgba(${col[0]},${col[1]},${col[2]},${alpha * 1.7})`;
      ctx.lineWidth = Math.max(1.2, scale * 1.3);
      const arm = size * (0.9 + beat * 0.75);
      ctx.beginPath();
      ctx.moveTo(-arm, 0); ctx.lineTo(arm, 0);
      ctx.moveTo(0, -arm); ctx.lineTo(0, arm);
      if (!(pt.kind & 1)) {
        ctx.moveTo(-arm * 0.7, -arm * 0.7); ctx.lineTo(arm * 0.7, arm * 0.7);
        ctx.moveTo(-arm * 0.7, arm * 0.7); ctx.lineTo(arm * 0.7, -arm * 0.7);
      }
      ctx.stroke();
      ctx.fillStyle = `rgba(${a[0]},${a[1]},${a[2]},${alpha})`;
      ctx.beginPath();
      ctx.arc(0, 0, size * 0.16, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else if (mode === 'ink') {
      if (pt.kind < 2) {
        ctx.fillStyle = `rgba(${col[0]},${col[1]},${col[2]},${alpha * 1.25})`;
        ctx.beginPath();
        ctx.ellipse(x, y, size * 0.55, size * 0.9, pt.ph + t * 0.2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(pt.ph + t * 0.5);
        ctx.fillStyle = `rgba(${s[0]},${s[1]},${s[2]},${alpha * 1.05})`;
        ctx.fillRect(-size * 0.35, -size * 0.55, size * 0.7, size * 1.1);
        ctx.restore();
      }
    } else {
      // glitch blocks
      const gw = size * (0.8 + beat);
      const gh = size * (0.25 + (i % 3) * 0.15);
      ctx.fillStyle = `rgba(${col[0]},${col[1]},${col[2]},${alpha * (0.85 + beat)})`;
      ctx.fillRect(x - gw / 2, y - gh / 2, gw, gh);
      if (pt.kind === 0 && beat > 0.2) {
        ctx.fillStyle = `rgba(${a[0]},${a[1]},${a[2]},${alpha * 1.3})`;
        ctx.fillRect(x + size * 0.35, y - gh, gw * 0.35, gh * 0.5);
      }
    }
  }

  // Girl overlays (kept, cheaper where possible) — orbit the compass, not canvas center
  if (girl === 'sayori') {
    for (let k = 0; k < 2; k++) {
      const phase = (heartWave + k * 0.18) % 1;
      ctx.strokeStyle = `rgba(${p[0]},${p[1]},${p[2]},${(1 - phase) * 0.35})`;
      ctx.lineWidth = 3 * scale;
      ctx.beginPath();
      ctx.arc(cx, cy, ringBase * (1.05 + phase * 1.55), 0, Math.PI * 2);
      ctx.stroke();
    }
  } else if (girl === 'natsuki') {
    if (beat > 0.35) {
      ctx.fillStyle = `rgba(${s[0]},${s[1]},${s[2]},${beat * 0.16})`;
      ctx.fillRect(0, 0, w, h);
    }
    for (let i = 0; i < 20; i++) {
      const ang = (i / 20) * Math.PI * 2 + t * 0.8;
      const dist = ringBase * (1.05 + beat * 0.55 + (i % 5) * 0.08);
      const col = i & 1 ? p : a;
      ctx.fillStyle = `rgba(${col[0]},${col[1]},${col[2]},${0.28 + beat * 0.4})`;
      ctx.beginPath();
      ctx.arc(cx + Math.cos(ang) * dist, cy + Math.sin(ang) * dist, (4 + (i % 4)) * scale, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (girl === 'yuri') {
    for (let i = 0; i < 4; i++) {
      const yy = ((t * 0.04 + i * 0.22) % 1) * h;
      ctx.fillStyle = `rgba(${p[0]},${p[1]},${p[2]},${0.1 + chorus * 0.1})`;
      ctx.fillRect(0, yy, w, 28 * scale);
    }
  } else if (girl === 'monika') {
    const step = Math.max(6, 6 * scale);
    const flickBase = (t * 18) | 0;
    for (let y = 0; y < h; y += step) {
      if (seededUnit(y * 0.07 + flickBase) > 0.5) continue;
      ctx.fillStyle = `rgba(${p[0]},${p[1]},${p[2]},${0.05 + beat * 0.08})`;
      ctx.fillRect(0, y, w, 2);
    }
    for (let g = 0; g < 7; g++) {
      if (seededUnit(t * 30 + g * 4.2) > 0.42 + beat * 0.2) continue;
      const gy = seededUnit(g * 9.1 + ((t * 12) | 0)) * h;
      const gh = (8 + seededUnit(g * 2.3) * 40) * scale;
      const gx = (seededUnit(g * 5.5 + t) - 0.5) * w * 0.15;
      ctx.fillStyle = `rgba(${s[0]},${s[1]},${s[2]},${0.14 + beat * 0.2})`;
      ctx.fillRect(gx, gy, w, gh);
    }
  }

  // Core bloom — same compass center as rings
  const core = ctx.createRadialGradient(cx, cy, 0, cx, cy, ringBase * (1.15 + energy * 0.85));
  core.addColorStop(0, `rgba(${a[0]},${a[1]},${a[2]},${0.32 + beat * 0.32 + chorus * 0.18})`);
  core.addColorStop(0.45, `rgba(${p[0]},${p[1]},${p[2]},${0.16 + energy * 0.14})`);
  core.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = core;
  ctx.fillRect(0, 0, w, h);

  ctx.restore();
  ddfFxLastPaint = performance.now();
}

function wantsDdfTheater(song = currentSong()) {
  return songLooksLikeTravelingVoices(song);
}

function cacheDdfTheaterEls() {
  if (ddfTheaterEls?.root?.isConnected) return ddfTheaterEls;
  ddfTheaterEls = {
    root: $('ddf-theater'),
    fx: $('ddf-fx'),
    title: $('ddf-song-title'),
    section: $('ddf-section-label'),
    femaleDir: $('ddf-female-dir'),
    maleDir: $('ddf-male-dir'),
    cue: $('ddf-cue'),
    block: $('ddf-lyrics-block'),
    paneF: $('ddf-pane-female'),
    paneM: $('ddf-pane-male'),
    lineF: $('ddf-line-female'),
    lineM: $('ddf-line-male'),
    stateF: $('ddf-state-female'),
    stateM: $('ddf-state-male'),
    fullToggle: $('ddf-full-toggle'),
    fullPanel: $('ddf-full-lyrics'),
    fullList: $('ddf-full-list'),
    playIcon: $('ddf-play-icon'),
    timeCur: $('ddf-time-current'),
    timeTot: $('ddf-time-total'),
  };
  return ddfTheaterEls;
}

function loadDdfLyrics() {
  if (ddfLyricsCache) return Promise.resolve(ddfLyricsCache);
  return fetch(`./songs/spatial/ddf_dual_lyrics.json?v=${encodeURIComponent(document.querySelector('meta[name="vp-build"]')?.content || '1')}`)
    .then(r => (r.ok ? r.json() : null))
    .then(data => {
      ddfLyricsCache = data;
      return data;
    })
    .catch(() => null);
}

function loadDdfLeadMaps() {
  if (ddfLeadMaps) return Promise.resolve(ddfLeadMaps);
  return fetch(`./songs/spatial/ddf_lead_maps.json?v=${encodeURIComponent(document.querySelector('meta[name="vp-build"]')?.content || '1')}`)
    .then(r => (r.ok ? r.json() : null))
    .then(data => {
      ddfLeadMaps = data || {};
      return ddfLeadMaps;
    })
    .catch(() => {
      ddfLeadMaps = {};
      return ddfLeadMaps;
    });
}

/** Map song title → lead map id */
function leadMapIdForSong(song = currentSong()) {
  const hay = `${song?.name || ''} ${song?.title || ''} ${song?.displayName || ''}`;
  // SADIE / CIPIC A/B Slow Glide variants (same phrase leads; separate ids for metadata)
  if (/sadie\s*d1/i.test(hay)) return 'v7_phrase_word_lead_glide_sadie_d1';
  if (/sadie\s*h3/i.test(hay)) return 'v7_phrase_word_lead_glide_sadie_h3';
  if (/cipic\s*0*50/i.test(hay) && /quiet\s*inst/i.test(hay)) {
    return 'v7_phrase_word_lead_glide_cipic_050_inst075';
  }
  if (/cipic\s*0*50/i.test(hay)) return 'v7_phrase_word_lead_glide_cipic_050';
  // Slow Glide sister cut shares phrase leads, separate id for spatial metadata
  if (/slow\s*glide/i.test(hay) || /whoosh/i.test(hay)) {
    return 'v7_phrase_word_lead_glide';
  }
  // Default Traveling Voices cut: phrase/word lead map (v7)
  if (/v7/i.test(hay) || /phrase[- ]?word/i.test(hay) || songLooksLikeTravelingVoices(song)) {
    return 'v7_phrase_word_lead';
  }
  return 'v7_phrase_word_lead';
}

/**
 * Active lead at time: 'F' | 'M' | 'both'
 * F/M = that track is lead, other is support only.
 * both = dual (both main).
 */
function leadAtTime(t, song = currentSong()) {
  const maps = ddfLeadMaps || {};
  const id = leadMapIdForSong(song);
  const map = maps[id] || maps.v7_phrase_word_lead || maps.default || maps.v5_flat;
  if (!map || !map.segments || !map.segments.length) return 'both';
  // Last matching segment wins (phrase/word units are ordered; overlaps rare)
  let lead = 'both';
  for (const s of map.segments) {
    const a = Number(s.start);
    const b = Number(s.end);
    if (t >= a && t < b) {
      const L = String(s.lead || 'both');
      if (L === 'F' || L === 'M' || L === 'both' || L === 'none') lead = L;
    }
  }
  if (lead === 'none') return 'both';
  return lead;
}

function lyricIndexAtTime(t) {
  const lines = ddfLyricsCache?.lines;
  if (!lines?.length) return -1;
  for (let i = lines.length - 1; i >= 0; i--) {
    const start = Number(lines[i].t);
    const end = lines[i].end != null ? Number(lines[i].end) : (lines[i + 1] ? Number(lines[i + 1].t) : start + 4);
    if (t >= start && t < end) return i;
  }
  return -1;
}

function fmtLyricTime(sec) {
  const s = Math.max(0, Math.floor(Number(sec) || 0));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, '0')}`;
}

function buildFullLyricsList(song = currentSong()) {
  const els = cacheDdfTheaterEls();
  if (!els.fullList || !ddfLyricsCache?.lines) return;
  const lines = ddfLyricsCache.lines;
  const frag = document.createDocumentFragment();
  lines.forEach((ln, i) => {
    const mid = (Number(ln.t) + Number(ln.end != null ? ln.end : ln.t + 2)) / 2;
    const lead = leadAtTime(mid, song);
    const who = lead === 'F' ? '♀' : lead === 'M' ? '♂' : '♥';
    const row = document.createElement('div');
    row.className = `ddf-full-row lead-${lead === 'F' || lead === 'M' ? lead : 'both'}`;
    row.dataset.i = String(i);
    row.dataset.t = String(ln.t);
    row.innerHTML =
      `<span class="t">${fmtLyricTime(ln.t)}</span>` +
      `<span class="who">${who}</span>` +
      `<span class="txt"></span>`;
    row.querySelector('.txt').textContent = ln.text || '';
    row.addEventListener('click', () => {
      const target = Number(ln.t);
      if (Number.isFinite(target)) {
        // Seek via existing seek machinery if available
        try {
          if (typeof setNativeTimeFromCalibratedClock === 'function') {
            setNativeTimeFromCalibratedClock(target, currentSong(), { force: true });
          } else if (audio) {
            audio.currentTime = target;
          }
        } catch (_) { /* ignore */ }
      }
    });
    frag.appendChild(row);
  });
  els.fullList.innerHTML = '';
  els.fullList.appendChild(frag);
  ddfFullListBuilt = true;
}

function updateFullLyricsNow(idx) {
  const els = cacheDdfTheaterEls();
  if (!els.fullList || !ddfFullListBuilt) return;
  const rows = els.fullList.querySelectorAll('.ddf-full-row');
  rows.forEach((row, i) => {
    const on = i === idx;
    row.classList.toggle('is-now', on);
    if (on) {
      // keep current row visible
      const parent = els.fullPanel;
      if (parent && !parent.classList.contains('hidden')) {
        const rTop = row.offsetTop;
        const rH = row.offsetHeight;
        const view = parent.clientHeight;
        const scroll = parent.scrollTop;
        if (rTop < scroll + 40 || rTop + rH > scroll + view - 20) {
          parent.scrollTop = Math.max(0, rTop - view * 0.35);
        }
      }
    }
  });
}

function updateCurrentLyrics(timeSec, force = false) {
  const els = cacheDdfTheaterEls();
  if (!els.block || !ddfLyricsCache?.lines) return;
  const idx = lyricIndexAtTime(timeSec);
  const lead = leadAtTime(timeSec);
  const mode = lead === 'F' ? 'female' : lead === 'M' ? 'male' : 'dual';
  const line = idx >= 0 ? ddfLyricsCache.lines[idx] : null;
  const text = (line && line.text) ? line.text : (timeSec < 10.4 ? '(intro)' : '…');

  if (!force && idx === ddfLastLineIdx && mode === ddfLastLeadMode) {
    // still refresh full-list now marker occasionally
    return;
  }
  ddfLastLineIdx = idx;
  ddfLastLeadMode = mode;

  els.block.dataset.mode = mode;

  // Panes (minimal chrome — no dual-lead / support % labels)
  const setPane = (pane, lineEl, stateEl, isLead) => {
    if (!pane || !lineEl) return;
    pane.classList.toggle('is-lead', isLead);
    pane.classList.toggle('is-support', !isLead && mode === 'dual');
    lineEl.textContent = text;
    lineEl.classList.toggle('is-empty', !line || !line.text);
    if (stateEl) {
      stateEl.textContent = '';
    }
  };

  if (mode === 'dual') {
    setPane(els.paneF, els.lineF, els.stateF, true);
    setPane(els.paneM, els.lineM, els.stateM, true);
  } else if (mode === 'female') {
    setPane(els.paneF, els.lineF, els.stateF, true);
    if (els.paneM) {
      els.paneM.classList.remove('is-lead');
      els.paneM.classList.add('is-support');
    }
  } else {
    setPane(els.paneM, els.lineM, els.stateM, true);
    if (els.paneF) {
      els.paneF.classList.remove('is-lead');
      els.paneF.classList.add('is-support');
    }
  }

  updateFullLyricsNow(idx);
}

function bindDdfFullToggle() {
  const els = cacheDdfTheaterEls();
  if (!els.fullToggle || els.fullToggle.dataset.bound) return;
  els.fullToggle.dataset.bound = '1';
  els.fullToggle.addEventListener('click', () => {
    ddfFullOpen = !ddfFullOpen;
    els.fullToggle.setAttribute('aria-expanded', ddfFullOpen ? 'true' : 'false');
    els.fullToggle.textContent = ddfFullOpen ? 'Lyrics ▴' : 'Lyrics ▾';
    if (els.fullPanel) {
      els.fullPanel.classList.toggle('hidden', !ddfFullOpen);
    }
    if (ddfFullOpen) {
      if (!ddfFullListBuilt) buildFullLyricsList(currentSong());
      updateFullLyricsNow(ddfLastLineIdx);
    }
  });
}

function setDdfTheaterActive(want, song = currentSong()) {
  const els = cacheDdfTheaterEls();
  if (!els.root) return;
  if (want) {
    document.body.classList.add('ddf-theater-active');
    els.root.classList.remove('hidden');
    if (els.title) els.title.textContent = 'Doki Doki Forever';
    bindDdfFullToggle();
    ddfLastLineIdx = -1;
    ddfLastLeadMode = '';
    ddfFullListBuilt = false;
    ddfFxSizeKey = '';
    ddfFxCtx = null;
    Promise.all([loadDdfLyrics(), loadDdfLeadMaps()]).then(() => {
      buildFullLyricsList(song);
      updateCurrentLyrics(currentCalibratedTime(), true);
    });
    spatialCtx = null;
    spatialForcePaint = true;
    ensureSpatialRadar();
    // Dedicated ~30fps FX loop (not tied to spatial interval / wave rAF)
    requestAnimationFrame(() => {
      resizeDdfFxCanvas(true);
      paintDdfTheaterFx(currentCalibratedTime());
      startDdfFxLoop();
    });
    paintSpatialGuide(currentCalibratedTime(), true);
    updateFxState();
  } else {
    document.body.classList.remove('ddf-theater-active');
    els.root.classList.add('hidden');
    ddfLastLineIdx = -1;
    ddfLastLeadMode = '';
    ddfFullOpen = false;
    ddfFxSizeKey = '';
    ddfFxCtx = null;
    stopDdfFxLoop();
    spatialCtx = null;
    updateFxState();
  }
}

function paintDdfTheater(timeSec, pose, fDir, mDir, force) {
  const els = cacheDdfTheaterEls();
  if (!els.root || els.root.classList.contains('hidden')) return;
  if (els.femaleDir) els.femaleDir.textContent = fDir;
  if (els.maleDir) els.maleDir.textContent = mDir;
  if (els.cue) {
    const girl = activeGirlLabel() || '';
    els.cue.textContent = girl;
  }
  if (els.section) {
    const label = lastDdlcGirlLabel || '';
    const short = label.includes('·') ? label.split('·').pop().trim() : label;
    els.section.textContent = short || activeGirlLabel() || '—';
  }
  // FX is painted by startDdfFxLoop — avoid double-paint here
  updateCurrentLyrics(timeSec, force);
}

function updateUpNext() {
  const nextIdx = queueIndex + 1 < queue.length ? queue[queueIndex + 1] : (loopMode === 'all' && queue.length ? queue[0] : -1);
  const next = library[nextIdx];
  $('queue-next').textContent = next ? songLabel(next) : 'End of queue';
}

let lastUiTimeText = '';
let lastUiTotalText = '';
let lastUiSeekPct = -1;

let lastDdfThemeTick = -1;

function updatePlaybackVisuals() {
  // Uses native-backed calibrated time; kept off the visualizer rAF path
  const current = repairTimingState(currentCalibratedTime());
  if (referenceVideoTrack()) syncReferenceVideo();
  const duration = effectiveDuration();
  const pct = duration ? clamp(0, 1, current / duration) : 0;
  const deg = `${(pct * 360).toFixed(2)}deg`;
  $('play').style.setProperty('--progress', deg);
  $('hero-play').style.setProperty('--progress', deg);

  // Four-girl cast themes tick during playback (spatial dock also ticks cast)
  {
    const th = detectDdlcGirlTheme(currentSong());
    if (th === 'theme-ddl-cast') {
      const tick = Math.floor(current * 10); // 100ms — short lyric lines need snappier color
      if (tick !== lastDdfThemeTick) {
        lastDdfThemeTick = tick;
        updateDdlcCastTheme(current);
      }
    }
  }

  const curText = fmtTime(current);
  const totText = fmtTime(duration);
  if (curText !== lastUiTimeText) {
    lastUiTimeText = curText;
    $('time-current').textContent = curText;
    $('hero-time-current').textContent = curText;
    const ddfCur = $('ddf-time-current');
    if (ddfCur) ddfCur.textContent = curText;
  }
  if (totText !== lastUiTotalText) {
    lastUiTotalText = totText;
    $('time-total').textContent = totText;
    $('hero-time-total').textContent = totText;
    const ddfTot = $('ddf-time-total');
    if (ddfTot) ddfTot.textContent = totText;
  }
  // Avoid writing identical seek values (layout thrash)
  const seekPct = Math.round(pct * 1000) / 10;
  if (seekPct !== lastUiSeekPct) {
    lastUiSeekPct = seekPct;
    $('seek').value = seekPct;
  }
  updateOneMoreBiteLyrics(current);
  updateHeroStoryLyrics(current);
  updateEncoreDanceLyrics(current);
  updateStoryTheaterLyrics(current);
  updateTrickHeartLyrics(current);
  window.LyricWorkbench?.tick(current);
  publishDesktopEffectsState(false, current);
  if (timingDebugEnabled) updateTimingDebug(current);
}

function updateMediaSession(song) {
  if (!('mediaSession' in navigator)) return;
  navigator.mediaSession.metadata = new MediaMetadata({
    title: song.title || song.displayName,
    artist: song.artist || 'Unknown',
    album: currentPlaylist || 'vp'
  });
  navigator.mediaSession.setActionHandler('play', () => resumeAudioFromCalibratedClock());
  navigator.mediaSession.setActionHandler('pause', pausePlayback);
  navigator.mediaSession.setActionHandler('previoustrack', playPrev);
  navigator.mediaSession.setActionHandler('nexttrack', () => playNext(false));
}

function togglePlay() {
  if (globalThis.__vpResumeInterruptedClick?.()) return;
  if (playbackWantsToPlay) {
    pausePlayback();
    showToast('⏸', 'Paused');
    return;
  }
  if (playbackFailed && currentSong()) {
    playCurrent();
    return;
  }
  if (!audio.src) {
    const visible = filteredLibraryEntries($('search').value);
    if (visible.length === 0) return;
    queue = visible.map(entry => entry.idx);
    queueIndex = 0;
    currentPlaylist = null;
    playCurrent();
    const song = library[queue[queueIndex]];
    showToast('▶', song?.title || song?.displayName || 'Playing');
    return;
  }
  if (audio.paused) {
    resumeAudioFromCalibratedClock();
    const song = library[queue[queueIndex]];
    showToast('▶', song?.title || song?.displayName || 'Playing');
    switchView('now');
  } else {
    pausePlayback();
    showToast('⏸', 'Paused');
  }
}

function playNext(auto = false) {
  if (queue.length === 0) return;
  if (loopMode === 'one' && auto) {
    audio.currentTime = 0;
    resetCalibratedClock(0);
    resumeAudioFromCalibratedClock();
    return;
  }
  if (queueIndex + 1 < queue.length) {
    queueIndex++;
    playCurrent();
    if (!auto) {
      const song = library[queue[queueIndex]];
      showToast('⏭', song?.title || song?.displayName || 'Next');
    }
  } else if (loopMode === 'all') {
    queueIndex = 0;
    playCurrent();
    if (!auto) {
      const song = library[queue[queueIndex]];
      showToast('⏭', song?.title || song?.displayName || 'Next');
    }
  } else {
    pausePlayback();
    audio.currentTime = 0;
    resetCalibratedClock(0);
    updatePlaybackVisuals();
  }
}

function playPrev() {
  if (queue.length === 0) return;
  if (currentCalibratedTime() > 3) {
    cancelSeekTransaction();
    audio.currentTime = 0;
    resetCalibratedClock(0);
    if (!audio.paused) startCalibratedClock();
    updatePlaybackVisuals();
    showToast('⏮', 'Restart');
    return;
  }
  if (queueIndex > 0) {
    queueIndex--;
  } else if (loopMode === 'all') {
    queueIndex = queue.length - 1;
  } else {
    audio.currentTime = 0;
    resetCalibratedClock(0);
    if (!audio.paused) startCalibratedClock();
    updatePlaybackVisuals();
    showToast('⏮', 'Restart');
    return;
  }
  playCurrent();
  const song = library[queue[queueIndex]];
  showToast('⏮', song?.title || song?.displayName || 'Previous');
}

function toggleShuffle() {
  shuffled = !shuffled;
  $('shuffle').classList.toggle('on', shuffled);
  showToast('🔀', shuffled ? 'Shuffle on' : 'Shuffle off');
  if (queue.length === 0) return;
  if (shuffled) {
    unshuffledQueue = queue.slice();
    const current = queue[queueIndex];
    const rest = queue.filter((_, i) => i !== queueIndex);
    for (let i = rest.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [rest[i], rest[j]] = [rest[j], rest[i]];
    }
    queue = [current, ...rest];
    queueIndex = 0;
  } else if (unshuffledQueue) {
    const current = queue[queueIndex];
    queue = unshuffledQueue;
    queueIndex = queue.indexOf(current);
    unshuffledQueue = null;
  }
}

function cycleLoop() {
  loopMode = { off: 'all', all: 'one', one: 'off' }[loopMode];
  const btn = $('loop');
  btn.dataset.mode = loopMode;
  btn.textContent = loopMode === 'one' ? '🔂' : '🔁';
  btn.title = `Loop: ${loopMode}`;
  const labels = { off: 'Loop off', all: 'Loop all', one: 'Loop one' };
  const icon = loopMode === 'one' ? '🔂' : '🔁';
  showToast(icon, labels[loopMode]);
}

function fmtTime(sec) {
  if (!isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

function rememberAudioGraphError(error) {
  audioGraphError = error?.message || String(error || 'Unknown audio graph error');
}

function ensureAudioContext() {
  if (audioCtx && audioCtx.state !== 'closed') return audioCtx;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) {
    audioGraphError = 'AudioContext unavailable';
    return null;
  }
  try {
    // Prefer 48 kHz to match remaster/traveling renders (avoids resampler smear)
    try {
      audioCtx = new AudioContextClass({ latencyHint: 'playback', sampleRate: 48000 });
    } catch (_) {
      audioCtx = new AudioContextClass({ latencyHint: 'playback' });
    }
    audioGraphError = '';
    return audioCtx;
  } catch (err) {
    rememberAudioGraphError(err);
    audioCtx = null;
    return null;
  }
}

function connectAudioGraph() {
  if (analyser) {
    if (audioCtx?.state === 'running') audio.volume = 1;
    if (outputGain) outputGain.gain.value = playerVolume;
    applyEqualizerToGraph();
    return true;
  }
  const ctx = ensureAudioContext();
  if (!ctx || ctx.state !== 'running') return false;
  try {
    audioSource = ctx.createMediaElementSource(audio);
    analyser = ctx.createAnalyser();
    analyser.fftSize = WAVE_FFT_SIZE;
    analyser.minDecibels = -92;
    analyser.maxDecibels = -18;
    analyser.smoothingTimeConstant = 0.35;
    analyser.channelCount = 2;
    analyser.channelCountMode = 'explicit';
    analyser.channelInterpretation = 'speakers';
    outputGain = ctx.createGain();
    outputGain.channelCount = 2;
    outputGain.channelCountMode = 'explicit';
    outputGain.channelInterpretation = 'speakers';
    outputGain.gain.value = playerVolume;
    eqPreampNode = ctx.createGain();
    eqFilterNodes = EQ_BANDS.map(band => {
      const filter = ctx.createBiquadFilter();
      filter.type = band.type;
      filter.frequency.value = band.frequency;
      if (band.q) filter.Q.value = band.q;
      filter.gain.value = 0;
      return filter;
    });
    waveData = new Float32Array(analyser.frequencyBinCount);
    waveTimeData = new Uint8Array(analyser.fftSize);
    // Preserve stereo: source -> preamp -> filters -> volume -> speakers.
    audioSource.connect(eqPreampNode);
    let eqTail = eqPreampNode;
    eqFilterNodes.forEach(filter => {
      eqTail.connect(filter);
      eqTail = filter;
    });
    eqTail.connect(outputGain);
    audioSource.connect(analyser);
    outputGain.connect(ctx.destination);
    // analyser is sink-only (no connection to destination) so it cannot color the mix
    audio.volume = 1;
    applyEqualizerToGraph();
    audioGraphError = '';
    audioGraphActivatedAt = performance.now();
    startWaveform();
    return true;
  } catch (err) {
    rememberAudioGraphError(err);
    audio.volume = playerVolume;
    return false;
  }
}

/**
 * After createMediaElementSource, the browser never routes that <audio> natively again.
 * Swap in a fresh element so spatial tracks can play pure stereo (no Web Audio graph).
 */
function recreateAudioElementForNativePath(options = {}) {
  if (!options.force && !audioSource && !analyser) return false;
  const preserveSource = options.preserveSource !== false;
  const old = audio;
  const src = old?.currentSrc || old?.src || '';
  const t = Number.isFinite(old?.currentTime) ? old.currentTime : 0;
  const wasMuted = old.muted;
  const attempt = playbackAttemptSerial;
  try { old?.pause(); } catch (_) {}
  try { audioSource?.disconnect(); } catch (_) {}
  try { eqPreampNode?.disconnect(); } catch (_) {}
  eqFilterNodes.forEach(filter => { try { filter.disconnect(); } catch (_) {} });
  try { outputGain?.disconnect(); } catch (_) {}
  try { analyser?.disconnect(); } catch (_) {}
  audioSource = null;
  analyser = null;
  eqPreampNode = null;
  eqFilterNodes = [];
  outputGain = null;
  waveData = null;
  waveTimeData = null;

  const next = document.createElement('audio');
  next.id = 'audio';
  next.crossOrigin = 'anonymous';
  next.preload = 'metadata';
  next.setAttribute('playsinline', '');
  next.playsInline = true;
  if (old?.parentNode) old.parentNode.replaceChild(next, old);
  else document.body.appendChild(next);
  audio = next;
  if (typeof bindAudioElementEvents === 'function') bindAudioElementEvents(audio);
  audio.muted = wasMuted;
  audio.volume = playerVolume;
  if (src && preserveSource) {
    audio.src = src;
    const onMeta = () => {
      if (audio === next && attempt === playbackAttemptSerial && sameMediaUrl(next.src, src)) {
        try { if (t > 0) next.currentTime = t; } catch (_) {}
      }
      next.removeEventListener('loadedmetadata', onMeta);
    };
    audio.addEventListener('loadedmetadata', onMeta);
    try { audio.load(); } catch (_) {}
  }
  audioGraphError = 'native-html-audio (spatial; element recreated)';
  audioGraphActivatedAt = 0;
  return true;
}

function ensureNativeRoutingForSpatialSong(song = currentSong()) {
  if (!usesNativeAudioPath(song)) return false;
  if (!audioSource && !analyser) return false;
  return recreateAudioElementForNativePath({ preserveSource: false });
}

async function activateAudioGraphIfPossible(isCurrent = (() => {
  const operation = capturePlaybackOperation();
  return () => playbackOperationIsCurrent(operation);
})()) {
  if (!isCurrent()) return false;
  // Traveling Voices: stay on native <audio> path so levels/stereo match QuickTime.
  // (Web Audio MediaElementSource + sample-rate conversion was coloring the mix.)
  if (usesNativeAudioPath()) {
    // Recreate only if still hijacked — callers should do this before play().
    // If we must recreate here, re-bind current song URL so playback can resume.
    if (audioSource || analyser) {
      recreateAudioElementForNativePath();
      if (playbackWantsToPlay) resumeAudioFromCalibratedClock(currentSong(), { preserveIntent: true });
    }
    audio.volume = playerVolume;
    audioGraphError = 'native-html-audio (spatial fidelity)';
    return false;
  }
  // If graph was already created for a prior song, we must keep using it
  if (audioSource) {
    const ctx = ensureAudioContext();
    if (ctx?.state === 'suspended') {
      try { await ctx.resume(); } catch (err) { rememberAudioGraphError(err); }
    }
    if (!isCurrent()) return false;
    if (outputGain) outputGain.gain.value = playerVolume;
    applyEqualizerToGraph();
    audio.volume = 1;
    return true;
  }
  const ctx = ensureAudioContext();
  if (!ctx) {
    audio.volume = playerVolume;
    return false;
  }
  try {
    if (ctx.state === 'suspended') await ctx.resume();
  } catch (err) {
    if (!isCurrent()) return false;
    rememberAudioGraphError(err);
    audio.volume = playerVolume;
    return false;
  }
  if (!isCurrent()) return false;
  if (ctx.state !== 'running') {
    audioGraphError = `AudioContext ${ctx.state}`;
    audio.volume = playerVolume;
    return false;
  }
  return connectAudioGraph();
}

function ensureAudioGraph() {
  activateAudioGraphIfPossible().catch(err => {
    rememberAudioGraphError(err);
    audio.volume = playerVolume;
  });
}

function resizeWaveform(force = false) {
  const canvas = $('waveform');
  // Measure the PANEL, never the canvas — canvas is position:absolute with
  // width/height 100%, so reading its box before buffer sync was circular
  // and produced wrong aspect (bars looked stretched/squashed).
  const panel = canvas?.closest?.('.wave-panel') || canvas?.parentElement;
  if (!canvas || !panel) return;
  // Hidden (DDF theater hides wave) — skip so we don't stamp 0-size buffers
  if (panel.offsetParent === null || getComputedStyle(panel).display === 'none') return;

  const rect = panel.getBoundingClientRect();
  const dpr = adaptiveCanvasDpr(rect, 1.35);
  const cssW = Math.max(2, Math.floor(rect.width));
  const cssH = Math.max(2, Math.floor(rect.height));
  // Visibility/size observers request the next measurement; never poll a zero box.
  if (cssW < 8 || cssH < 8) return;

  const w = Math.max(2, Math.floor(cssW * dpr));
  const h = Math.max(2, Math.floor(cssH * dpr));
  const key = `${w}x${h}@${cssW}x${cssH}`;
  if (!force && key === waveSizeKey) return;
  waveSizeKey = key;
  // Drawing buffer only — CSS size is controlled by stylesheet (absolute fill)
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
  }
}

function adaptiveCanvasDpr(rect, maxDpr = 1.15) {
  const deviceDpr = Math.max(1, window.devicePixelRatio || 1);
  const area = Math.max(1, rect.width * rect.height);
  const areaCap = area > 1100000 ? 1 : area > 650000 ? 1.08 : maxDpr;
  return Math.min(deviceDpr, maxDpr, areaCap);
}

/** Double-rAF: wait for CSS grid to settle, then size canvases to real boxes. */
function scheduleNowLayoutSync() {
  // A paused WebView can paint a seek before its next animation frame after a resize.
  fxSizeKey = '';
  if (nowLayoutRaf) return;
  nowLayoutRaf = requestAnimationFrame(() => {
    nowLayoutRaf = requestAnimationFrame(() => {
      nowLayoutRaf = 0;
      waveSizeKey = '';
      fxSizeKey = '';
      resizeWaveform(true);
      resizeFxCanvas(true);
      if ((document.body.classList.contains('song-motion-fx-active')
        || document.body.classList.contains('story-theater-active')
        || document.body.classList.contains('encore-theater-active')) && audio.paused) drawWaveform(true);
      if (document.body.classList.contains('ddf-theater-active')) {
        ddfFxSizeKey = '';
        ddfFxCtx = null;
        resizeDdfFxCanvas(true);
        paintDdfTheaterFx(currentCalibratedTime());
      }
    });
  });
}

function resizeFxCanvas(force = false) {
  const canvas = $('teto-fx');
  const view = $('view-now');
  if (!canvas || !view) return;
  const rect = view.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return;
  const dpr = adaptiveCanvasDpr(rect);
  const minimum = document.body.classList.contains('song-motion-fx-active') ? 2 : 320;
  const w = Math.max(minimum, Math.floor(rect.width * dpr));
  const h = Math.max(minimum, Math.floor(rect.height * dpr));
  const key = `${w}x${h}`;
  if (!force && key === fxSizeKey) return;
  fxSizeKey = key;
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
  }
}

function visualFrameDue(now) {
  const frames = Math.floor((now - lastVisualFrameAt + 0.01) / VISUAL_FRAME_MS);
  if (frames < 1) return false;
  lastVisualFrameAt += frames * VISUAL_FRAME_MS;
  return true;
}

function waveformLoopWanted() {
  return isNowViewActive() && !document.hidden && !audio.paused;
}

function startWaveform() {
  if (waveRaf || !waveformLoopWanted()) return;
  const draw = (now) => {
    // Sleep while paused, hidden, or off the Now view instead of waking on
    // every display refresh to draw nothing. Play, view, and visibility
    // changes start it again.
    if (!waveformLoopWanted()) {
      waveRaf = 0;
      return;
    }
    waveRaf = requestAnimationFrame(draw);
    if (!visualFrameDue(now)) return;
    drawWaveform(false);
  };
  waveRaf = requestAnimationFrame(draw);
}

function stopWaveformLoop() {
  if (waveRaf) {
    cancelAnimationFrame(waveRaf);
    waveRaf = 0;
  }
}

function startProgressClock() {
  if (progressTimer) return;
  const tick = () => {
    // Lightweight: only progress ring / seek / times — never full visualizer
    if (!audio.src) return;
    if (document.hidden) {
      updateHiddenPlaybackState();
      return;
    }
    updatePlaybackVisuals();
  };
  tick();
  progressTimer = setInterval(tick, document.hidden ? PROGRESS_HIDDEN_MS : PROGRESS_MS);
}

// A hidden page (background tab, or a hidden Desktop UI window while music
// plays) paints nothing, so skip the DOM work. Timing repair and the desktop
// effects bridge keep running at about 10 Hz; showing the page repaints at once.
function updateHiddenPlaybackState() {
  const current = repairTimingState(currentCalibratedTime());
  publishDesktopEffectsState(false, current);
}

function syncPlaybackLoopsToVisibility() {
  if (progressTimer) {
    stopProgressClock();
    startProgressClock();
  }
  startWaveform();
}

function stopProgressClock() {
  if (progressTimer) {
    clearInterval(progressTimer);
    progressTimer = 0;
  }
}

function clamp(min, max, value) {
  return Math.min(max, Math.max(min, value));
}

function softLimit(value, limit) {
  return limit * Math.tanh(value / limit);
}

function easeOutCubic(value) {
  return 1 - Math.pow(1 - clamp(0, 1, value), 3);
}

function easeInOut(value) {
  const t = clamp(0, 1, value);
  return t * t * (3 - 2 * t);
}

function smoothStep(edge0, edge1, value) {
  if (edge0 === edge1) return value >= edge1 ? 1 : 0;
  return easeInOut((value - edge0) / (edge1 - edge0));
}

function percentile(sortedValues, percent) {
  if (!sortedValues.length) return 0;
  const index = Math.floor((sortedValues.length - 1) * percent);
  return sortedValues[index];
}

function normalizedWaveLevel(rms, peak) {
  // EMA floor/peak — O(1). Old path sorted a 180-sample window every frame.
  const blendedEnergy = Math.max(0.00002, rms * 0.72 + peak * 0.28);
  const db = 20 * Math.log10(blendedEnergy);
  waveFloorDb = waveFloorDb * 0.995 + db * 0.005;
  if (db > wavePeakDb) wavePeakDb = wavePeakDb * 0.85 + db * 0.15;
  else wavePeakDb = wavePeakDb * 0.997 + db * 0.003;
  const dynamicSpan = Math.max(2.8, wavePeakDb - waveFloorDb);
  const relativeLevel = clamp(0, 1, (db - waveFloorDb) / dynamicSpan);
  const absoluteLevel = smoothStep(-44, -14, db);
  const gatedRelative = smoothStep(0.12, 0.92, relativeLevel);
  return clamp(0, 1, Math.max(gatedRelative, absoluteLevel * 0.18));
}

function waveBaseShape(i, total) {
  const x = total <= 1 ? 0.5 : i / (total - 1);
  const edgeTaper = 0.58 + 0.42 * Math.sin(Math.PI * x);
  const stableTexture = 0.92
    + 0.055 * Math.sin(i * 0.71 + 0.8)
    + 0.045 * Math.sin(i * 1.83 + 1.9)
    + 0.03 * Math.sin(i * 3.17);
  return clamp(0.34, 1, edgeTaper * stableTexture);
}

function waveBandRange(index, total) {
  if (!audioCtx) return {bin0: 0, bin1: 1, centerRatio: 0.5, centerFreq: 440};
  const nyquist = audioCtx.sampleRate / 2;
  const maxFreq = Math.min(WAVE_MAX_FREQ, nyquist * 0.92);
  const t0 = index / total;
  const t1 = (index + 1) / total;
  const f0 = WAVE_MIN_FREQ * Math.pow(maxFreq / WAVE_MIN_FREQ, t0);
  const f1 = WAVE_MIN_FREQ * Math.pow(maxFreq / WAVE_MIN_FREQ, t1);
  const bin0 = clamp(0, waveData.length - 1, Math.floor(f0 / nyquist * waveData.length));
  const bin1 = clamp(bin0 + 1, waveData.length, Math.ceil(f1 / nyquist * waveData.length));
  const centerFreq = Math.sqrt(f0 * f1);
  const centerRatio = clamp(0, 1, Math.log(centerFreq / WAVE_MIN_FREQ) / Math.log(maxFreq / WAVE_MIN_FREQ));
  return {bin0, bin1, centerRatio, centerFreq};
}

function dbToWaveEnergy(db) {
  if (!Number.isFinite(db) || !analyser) return 0;
  const normalized = (db - analyser.minDecibels) / (analyser.maxDecibels - analyser.minDecibels);
  return Math.pow(clamp(0, 1, normalized), 1.16);
}

function waveBandEnergy(index, total) {
  if (!analyser || !waveData || !audioCtx) return 0;
  const {bin0, bin1, centerFreq} = waveBandRange(index, total);
  let sum = 0;
  let peak = 0;
  let count = 0;
  for (let b = bin0; b < bin1; b++) {
    const energy = dbToWaveEnergy(waveData[b]);
    sum += energy;
    peak = Math.max(peak, energy);
    count++;
  }
  const avg = count ? sum / count : 0;
  const peakLift = Math.max(0, peak - avg);
  const presenceBias = centerFreq < 90 ? 0.82
    : centerFreq < 230 ? 1.12
    : centerFreq < 1800 ? 1.02
    : centerFreq < 7200 ? 1.18
    : 0.94;
  return clamp(0, 1, (avg * 0.46 + peak * 0.62 + peakLift * 0.58) * presenceBias);
}

function ensureWaveBars(count) {
  if (waveBars.length === count) return;
  waveBars = Array.from({length: count}, (_, i) => waveBaseShape(i, count) * 0.018);
}

function resetWaveEnvelope() {
  smoothedLevel = 0;
  wavePitchFocus = 0.5;
  tetoFxLevel = 0;
  tetoGlowLevel = 0;
  tetoRiseEnergy = 0;
  lastTetoAmplitude = 0;
  waveLevelWindow = [];
  waveFloorDb = -48;
  wavePeakDb = -18;
  waveBars = waveBars.map((_, i) => waveBaseShape(i, waveBars.length) * 0.01);
  updateFxState();
}

function smoothTetoFxLevels(level) {
  const audible = !!(isAnyFxActive() && audio.src && !audio.paused);
  if (!audible) {
    tetoFxLevel = 0;
    tetoGlowLevel = 0;
    return {motion: 0, glow: 0};
  }
  const rise = clamp(0, 1, tetoRiseEnergy);
  const motionTarget = smoothStep(0.04, 0.88, rise);
  const glowTarget = Math.pow(rise, 0.62);
  const motionRate = motionTarget > tetoFxLevel ? 0.065 : 0.022;
  const glowRate = glowTarget > tetoGlowLevel ? 0.055 : 0.018;
  tetoFxLevel = tetoFxLevel * (1 - motionRate) + motionTarget * motionRate;
  tetoGlowLevel = tetoGlowLevel * (1 - glowRate) + glowTarget * glowRate;
  return {motion: tetoFxLevel, glow: tetoGlowLevel};
}

function drawDiamond(ctx, x, y, size, angle, fillStyle, alpha) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.globalAlpha *= alpha;
  ctx.fillStyle = fillStyle;
  ctx.beginPath();
  ctx.moveTo(0, -size);
  ctx.lineTo(size * 0.56, 0);
  ctx.lineTo(0, size);
  ctx.lineTo(-size * 0.56, 0);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function rgbaColor(color, alpha) {
  return `rgba(${color[0]}, ${color[1]}, ${color[2]}, ${alpha})`;
}

function roundedRectPath(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function drawPixelHeart(ctx, x, y, size, color, alpha, angle = 0) {
  if (alpha <= 0) return;
  const rows = ['0110110', '1111111', '1111111', '0111110', '0011100', '0001000'];
  const block = size / 7;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.globalAlpha *= alpha;
  ctx.shadowColor = color;
  ctx.shadowBlur = block * 1.8;
  ctx.fillStyle = color;
  const left = -size / 2;
  const top = -rows.length * block / 2;
  rows.forEach((row, rowIndex) => {
    [...row].forEach((cell, colIndex) => {
      if (cell !== '1') return;
      const bx = left + colIndex * block;
      const by = top + rowIndex * block;
      ctx.fillRect(bx, by, block * 0.82, block * 0.82);
    });
  });
  ctx.restore();
}

function drawLedSpark(ctx, x, y, size, color, alpha, twinkle = 1) {
  if (alpha <= 0) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.strokeStyle = color;
  ctx.fillStyle = 'rgba(255, 248, 230, 0.82)';
  ctx.shadowColor = color;
  ctx.shadowBlur = size * 1.25;
  ctx.lineWidth = Math.max(1, size * 0.18);
  ctx.lineCap = 'round';
  const arm = size * (0.62 + twinkle * 0.28);
  ctx.beginPath();
  ctx.moveTo(x - arm, y);
  ctx.lineTo(x + arm, y);
  ctx.moveTo(x, y - arm);
  ctx.lineTo(x, y + arm);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y, Math.max(1, size * 0.14), 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawRobotHeartGlyph(ctx, x, y, size, alpha, color, pulse) {
  if (alpha <= 0) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.globalAlpha *= alpha;
  ctx.shadowColor = color;
  ctx.shadowBlur = size * (0.12 + pulse * 0.16);
  ctx.lineWidth = Math.max(1, size * 0.045);
  roundedRectPath(ctx, -size * 0.48, -size * 0.36, size * 0.96, size * 0.72, size * 0.13);
  ctx.fillStyle = 'rgba(34, 18, 20, 0.32)';
  ctx.strokeStyle = color;
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255, 237, 222, 0.58)';
  ctx.beginPath();
  ctx.moveTo(0, -size * 0.36);
  ctx.lineTo(0, -size * 0.54);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, -size * 0.59, size * 0.055, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 242, 232, 0.86)';
  roundedRectPath(ctx, -size * 0.27, -size * 0.11, size * 0.17, size * 0.1, size * 0.05);
  ctx.fill();
  roundedRectPath(ctx, size * 0.1, -size * 0.11, size * 0.17, size * 0.1, size * 0.05);
  ctx.fill();
  drawPixelHeart(ctx, 0, size * 0.18, size * (0.2 + pulse * 0.06), color, 0.72);
  ctx.restore();
}

/**
 * Map a laid-out DOM element into canvas pixel space.
 * Rings must start at the visual edge of the play button / Audio Compass, not the canvas midpoint.
 */
function fxAnchorFromDom(canvas, el, { outerPadCss = 0 } = {}) {
  if (!canvas || !el) return null;
  const fxRect = canvas.getBoundingClientRect();
  const r = el.getBoundingClientRect();
  if (fxRect.width < 2 || fxRect.height < 2 || r.width < 2 || r.height < 2) return null;
  const sx = canvas.width / fxRect.width;
  const sy = canvas.height / fxRect.height;
  // Uniform scale keeps circles round when canvas DPR aspect ≠ CSS aspect
  const s = Math.min(sx, sy);
  const cx = (r.left - fxRect.left + r.width / 2) * sx;
  const cy = (r.top - fxRect.top + r.height / 2) * sy;
  const halfCss = Math.max(r.width, r.height) / 2 + outerPadCss;
  return { cx, cy, radius: halfCss * s, sx, sy, s };
}

/** Hero play button + CSS progress ring (::before inset −8px). */
function getHeroFxAnchor(canvas) {
  return fxAnchorFromDom(canvas, $('hero-play'), { outerPadCss: 8 });
}

/** Large Audio Compass frame (theater) — rings expand from its rim. */
function getCompassFxAnchor(canvas) {
  const el = document.querySelector('.ddf-compass-frame') || $('ddf-compass');
  return fxAnchorFromDom(canvas, el, { outerPadCss: 2 });
}

// Lightweight outbound beat rings (stroke only — radial fillRect was the lag source).
function emitOutboundRingPulse(theme, now, cx, cy, baseRadius, travelRadius, palette, power, lineWidth, life) {
  const color = palette[Math.floor(seededUnit(now * 1000 + theme.length * 17) * palette.length)] || palette[0];
  fxRingPulses.push({
    theme,
    born: now,
    cx,
    cy,
    baseRadius,
    travelRadius,
    color,
    power,
    lineWidth,
    life,
  });
  if (fxRingPulses.length > 14) fxRingPulses.splice(0, fxRingPulses.length - 14);
}

function drawOutboundPulseRings(ctx, options) {
  if (!ctx || !options) {
    if (fxRingPulses.length) fxRingPulses.length = 0;
    return;
  }
  const {
    theme,
    cx,
    cy,
    levels,
    profile,
    fxTime,
    sectionPower,
    chorusPower,
    beatPulse,
    palette,
    baseRadius,
    travelRadius,
    alphaBase,
    lineWidth,
    life = 0.72,
  } = options;
  const now = performance.now() / 1000;
  const audible = !!(audio.src && !audio.paused && (levels?.motion ?? 0) > 0.03);
  const eventPower = clamp(
    0,
    1,
    (levels?.glow ?? 0) * 0.4
      + (levels?.motion ?? 0) * 0.22
      + (beatPulse || 0) * (0.4 + (chorusPower || 0) * 0.32)
      + (chorusPower || 0) * 0.16
  );

  if (audible && eventPower > 0.1) {
    let shouldEmit = false;
    if (profile?.bpm && Number.isFinite(fxTime)) {
      const beats = Math.max(0, (fxTime - (profile.beatOffset || 0)) * profile.bpm / 60);
      const beatIndex = Math.floor(beats);
      const song = currentSong();
      const beatKey = `${song?.path || song?.name || 'song'}:${theme}:${beatIndex}`;
      if (beatPulse > 0.26 && beatKey !== lastFxRingBeatKey) {
        lastFxRingBeatKey = beatKey;
        shouldEmit = true;
      }
    } else if (typeof tetoRiseEnergy === 'number' && tetoRiseEnergy > 0.42 && now - lastFxRingFallbackAt > 0.36) {
      lastFxRingFallbackAt = now;
      shouldEmit = true;
    }
    if (shouldEmit) {
      emitOutboundRingPulse(
        theme,
        now,
        cx,
        cy,
        baseRadius,
        travelRadius * (0.82 + (sectionPower || 0) * 0.18),
        palette,
        eventPower,
        lineWidth,
        life
      );
    }
  }

  // Drop finished pulses; draw active ones as simple strokes from the anchor
  let write = 0;
  for (let i = 0; i < fxRingPulses.length; i++) {
    const pulse = fxRingPulses[i];
    const age = (now - pulse.born) / pulse.life;
    if (age < 0 || age > 1) continue;
    fxRingPulses[write++] = pulse;
    if (pulse.theme !== theme) continue;
    const progress = easeOutCubic(age);
    const radius = pulse.baseRadius + pulse.travelRadius * progress;
    const fade = Math.pow(1 - age, 1.65);
    const alpha = fade * pulse.power * alphaBase;
    if (alpha <= 0.004) continue;
    ctx.beginPath();
    ctx.arc(pulse.cx, pulse.cy, radius, 0, Math.PI * 2);
    ctx.strokeStyle = rgbaColor(pulse.color, alpha);
    ctx.lineWidth = Math.max(1, pulse.lineWidth * (0.9 + fade * 0.2));
    ctx.stroke();
  }
  fxRingPulses.length = write;
}

function drawDiscoFx(ctx, w, h, cx, cy, levels, profile, fxTime, section, sectionPower, chorusPower, beatPulse, baseRadius = null) {
  const quietGate = smoothStep(0.08, 0.34, levels.motion);
  const party = smoothStep(0.16, 0.72, levels.motion);
  if (!profile?.constantRings && quietGate <= 0.01 && levels.glow <= 0.02) return;

  const t = performance.now() / 1000;
  const scale = Math.max(1, Math.min(w, h) / 760);
  const bpmPulse = profile ? beatPulse * (0.28 + sectionPower * 0.72) : 0;
  const chorusLift = section?.chorus ? sectionPower * 0.72 : 0;
  const chorusBoost = clamp(0, 1, chorusLift / 0.72);
  const washDim = 0.46 + chorusBoost * 0.54;
  const glowDim = 0.44 + chorusBoost * 0.56;
  const beamDensity = 0.18 + chorusBoost * 0.42;
  const beamDim = 0.32 + chorusBoost * 0.42;
  const sparkleDensity = 0.18 + chorusBoost * 0.46;
  const sparkleDim = 0.3 + chorusBoost * 0.46;
  const pulseLevel = clamp(0, 1, levels.glow * 0.48 + party * 0.34 + bpmPulse * (0.32 + chorusLift));
  const beamPower = quietGate * (0.1 + party * 0.32 + chorusLift * 0.96) * (0.62 + beatPulse * 0.56) * beamDim;
  const ringBase = baseRadius ?? Math.min(w, h) * (0.11 + pulseLevel * 0.015);
  const ringTravel = Math.max(ringBase * 1.6, Math.min(w, h) * (0.28 + pulseLevel * 0.1 + chorusBoost * 0.1));
  const palette = [
    [255, 55, 155],
    [70, 218, 255],
    [255, 232, 91],
    [129, 92, 255],
    [78, 255, 167],
    [255, 112, 74],
    [246, 78, 255],
  ];

  ctx.save();
  ctx.globalCompositeOperation = 'lighter';

  const stageWash = ctx.createLinearGradient(0, 0, w, h);
  stageWash.addColorStop(0, `rgba(255, 55, 155, ${(0.012 + pulseLevel * 0.14) * washDim})`);
  stageWash.addColorStop(0.28, `rgba(79, 216, 255, ${(0.01 + pulseLevel * 0.12) * washDim})`);
  stageWash.addColorStop(0.62, `rgba(255, 232, 91, ${(0.006 + pulseLevel * 0.09) * washDim})`);
  stageWash.addColorStop(1, `rgba(124, 92, 255, ${(0.014 + pulseLevel * 0.14) * washDim})`);
  ctx.fillStyle = stageWash;
  ctx.fillRect(0, 0, w, h);

  const centerGlow = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h) * (0.35 + pulseLevel * 0.22));
  centerGlow.addColorStop(0, `rgba(255, 255, 228, ${(0.024 + pulseLevel * 0.11) * glowDim})`);
  centerGlow.addColorStop(0.34, `rgba(70, 218, 255, ${(0.014 + pulseLevel * 0.1) * glowDim})`);
  centerGlow.addColorStop(0.68, `rgba(255, 55, 155, ${(0.006 + pulseLevel * 0.07) * glowDim})`);
  centerGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = centerGlow;
  ctx.fillRect(0, 0, w, h);

  DISCO_BEAMS.forEach((beam, i) => {
    if (seededUnit((i + 1) * 31.77) > beamDensity) return;
    const color = palette[beam.colorIndex];
    const originPhase = (beam.origin + Math.floor(t * 0.18)) % 4;
    const origins = [
      {x: w * (0.1 + seededUnit(i * 2.1) * 0.8), y: -h * 0.08, base: Math.PI * 0.5},
      {x: w * 1.08, y: h * (0.12 + seededUnit(i * 3.2) * 0.78), base: Math.PI},
      {x: w * (0.1 + seededUnit(i * 5.3) * 0.8), y: h * 1.08, base: -Math.PI * 0.5},
      {x: -w * 0.08, y: h * (0.12 + seededUnit(i * 7.4) * 0.78), base: 0},
    ];
    const origin = origins[originPhase];
    const sweep = Math.sin(t * beam.speed + beam.phase) * (0.42 + chorusLift * 0.22);
    const angle = origin.base + sweep + beatPulse * 0.06;
    const length = Math.max(w, h) * (0.94 + chorusLift * 0.28);
    const halfWidth = length * (beam.width + beatPulse * 0.018);
    const alpha = beamPower * (0.024 + (i % 3) * 0.006 + chorusLift * 0.052);
    ctx.save();
    ctx.translate(origin.x, origin.y);
    ctx.rotate(angle);
    const grad = ctx.createLinearGradient(0, 0, length, 0);
    grad.addColorStop(0, `rgba(${color[0]}, ${color[1]}, ${color[2]}, ${alpha * 1.8})`);
    grad.addColorStop(0.42, `rgba(${color[0]}, ${color[1]}, ${color[2]}, ${alpha})`);
    grad.addColorStop(1, `rgba(${color[0]}, ${color[1]}, ${color[2]}, 0)`);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(length, halfWidth);
    ctx.lineTo(length, -halfWidth);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  });

  drawOutboundPulseRings(ctx, {
    theme: 'disco',
    w,
    h,
    cx,
    cy,
    levels,
    profile,
    fxTime,
    sectionPower,
    chorusPower,
    beatPulse,
    palette,
    baseRadius: ringBase,
    travelRadius: ringTravel,
    alphaBase: 0.18 + chorusBoost * 0.09,
    lineWidth: (1.05 + pulseLevel * 2.4) * scale,
    life: 0.62,
  });

  const ballRadius = Math.min(ringBase * 0.42, Math.min(w, h) * (0.045 + pulseLevel * 0.018));
  const ballX = clamp(ballRadius * 1.4, w - ballRadius * 1.4, cx);
  const ballY = clamp(ballRadius * 1.5, h - ballRadius * 1.5, cy - Math.min(h * 0.24, 160 * scale));
  ctx.save();
  ctx.translate(ballX, ballY);
  ctx.rotate(t * 0.24);
  const ballGlow = ctx.createRadialGradient(0, 0, 0, 0, 0, ballRadius * 1.9);
  ballGlow.addColorStop(0, `rgba(255, 255, 232, ${(0.05 + pulseLevel * 0.09) * glowDim})`);
  ballGlow.addColorStop(0.58, `rgba(70, 218, 255, ${(0.022 + pulseLevel * 0.06) * glowDim})`);
  ballGlow.addColorStop(1, 'rgba(70, 218, 255, 0)');
  ctx.fillStyle = ballGlow;
  ctx.beginPath();
  ctx.arc(0, 0, ballRadius * 1.9, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = `rgba(255, 255, 232, ${0.08 + pulseLevel * 0.16})`;
  ctx.lineWidth = Math.max(1, 1.2 * scale);
  ctx.beginPath();
  ctx.arc(0, 0, ballRadius * 0.92, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-ballRadius * 0.6, 0);
  ctx.lineTo(ballRadius * 0.6, 0);
  ctx.moveTo(0, -ballRadius * 0.6);
  ctx.lineTo(0, ballRadius * 0.6);
  ctx.stroke();
  ctx.restore();

  DISCO_SPARKLES.forEach((dot, i) => {
    if (seededUnit((i + 1) * 47.19) > sparkleDensity) return;
    const color = palette[i % palette.length];
    const twinkle = 0.5 + Math.sin(t * (1.2 + (i % 7) * 0.24) + dot.phase) * 0.5;
    const appear = smoothStep(dot.threshold, Math.min(1, dot.threshold + 0.5), party + chorusLift * 0.65 + beatPulse * 0.18);
    const alpha = appear * quietGate * sparkleDim * (0.026 + twinkle * 0.14 + beatPulse * (0.04 + chorusBoost * 0.07));
    if (alpha <= 0.01) return;
    const drift = (8 + party * 22) * scale;
    const x = dot.x * w + Math.sin(t * 0.24 + dot.phase) * drift;
    const y = dot.y * h + Math.cos(t * 0.18 + dot.phase) * drift;
    const size = dot.size * scale * (0.72 + beatPulse * 0.65 + twinkle * 0.34);
    ctx.strokeStyle = `rgba(${color[0]}, ${color[1]}, ${color[2]}, ${alpha})`;
    ctx.lineWidth = Math.max(1, scale * 1.1);
    ctx.beginPath();
    ctx.moveTo(x - size, y);
    ctx.lineTo(x + size, y);
    ctx.moveTo(x, y - size);
    ctx.lineTo(x, y + size);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x, y, size * 0.22, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 245, ${alpha * 0.65})`;
    ctx.fill();
  });

  ctx.restore();
}

function drawGenericKineticBackdrop(ctx, w, h, levels, t, palette, beatPulse, chorusBoost) {
  const energy = clamp(0, 1, 0.18 + levels.glow * 0.62 + beatPulse * 0.34);
  const bandEnergy = (start, end) => {
    if (!waveBars.length) return energy * 0.3;
    const first = Math.floor(waveBars.length * start);
    const last = Math.max(first + 1, Math.floor(waveBars.length * end));
    let sum = 0;
    for (let index = first; index < last; index++) sum += waveBars[index] || 0;
    return clamp(0, 1, (sum / Math.max(1, last - first)) * WAVE_GAIN * 6.5);
  };
  const bands = [bandEnergy(0, 0.2), bandEnergy(0.2, 0.58), bandEnergy(0.58, 1)];
  const laneColors = [palette[0], palette[2], palette[4]];

  ctx.save();
  ctx.globalCompositeOperation = 'lighter';

  // Broad translucent shutters give the generic stage a physical sense of depth.
  for (let pane = 0; pane < 4; pane++) {
    const travel = ((t * (0.018 + pane * 0.003) + pane * 0.31) % 1.35) - 0.18;
    const x = travel * w;
    const width = w * (0.09 + pane * 0.016);
    const lean = w * (0.045 + bands[pane % 3] * 0.06);
    const color = palette[(pane * 2 + 1) % palette.length];
    ctx.fillStyle = rgbaColor(color, 0.018 + energy * 0.026 + chorusBoost * 0.018);
    ctx.beginPath();
    ctx.moveTo(x - lean, 0);
    ctx.lineTo(x + width - lean, 0);
    ctx.lineTo(x + width + lean, h);
    ctx.lineTo(x + lean, h);
    ctx.closePath();
    ctx.fill();
  }

  // Three long spectrum ribbons respond independently to low, mid and high energy.
  for (let lane = 0; lane < 3; lane++) {
    const band = bands[lane];
    const y = h * (0.26 + lane * 0.22);
    const amplitude = h * (0.025 + band * 0.09 + chorusBoost * 0.025);
    const phase = t * (0.22 + lane * 0.035) + lane * 1.7;
    ctx.strokeStyle = rgbaColor(laneColors[lane], 0.11 + energy * 0.1 + band * 0.12);
    ctx.lineWidth = Math.max(1.2, Math.min(w, h) * (0.002 + band * 0.0018));
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-w * 0.04, y + Math.sin(phase) * amplitude);
    ctx.bezierCurveTo(
      w * 0.24, y - Math.cos(phase * 0.83) * amplitude,
      w * 0.68, y + Math.sin(phase * 0.71 + 1.2) * amplitude,
      w * 1.04, y - Math.cos(phase + 0.8) * amplitude
    );
    ctx.stroke();
  }

  // Sparse perspective lines provide motion and structure without particle cost.
  const horizonY = h * (0.79 - bands[0] * 0.035);
  ctx.strokeStyle = rgbaColor(palette[6], 0.035 + energy * 0.05);
  ctx.lineWidth = Math.max(1, Math.min(w, h) * 0.0013);
  for (let ray = 0; ray < 6; ray++) {
    const foot = (ray / 5) * w;
    ctx.beginPath();
    ctx.moveTo(w * 0.5, horizonY);
    ctx.lineTo(foot, h);
    ctx.stroke();
  }
  ctx.restore();
}

function drawTeto11Fx(ctx, w, h, cx, cy, levels, profile, fxTime, section, sectionPower, chorusPower, beatPulse, protectedPoint = () => false, baseRadius = null) {
  const quietGate = smoothStep(0.08, 0.34, levels.motion);
  const party = smoothStep(0.16, 0.72, levels.motion);
  if (!profile?.constantRings && quietGate <= 0.01 && levels.glow <= 0.02) return;

  const t = performance.now() / 1000;
  const scale = Math.max(1, Math.min(w, h) / 760);
  const chorusLift = section?.chorus ? sectionPower * 0.72 : 0;
  const chorusBoost = clamp(0, 1, chorusLift / 0.72);
  const bpmPulse = profile ? beatPulse * (0.3 + sectionPower * 0.7) : 0;
  const alive = clamp(0, 1, levels.glow * 0.42 + party * 0.32 + bpmPulse * (0.34 + chorusLift * 0.76));
  const palette = [
    [255, 91, 54],
    [255, 58, 171],
    [70, 218, 255],
    [255, 232, 91],
    [132, 102, 255],
    [78, 255, 167],
    [236, 242, 255],
  ];
  const tetoOrange = palette[0];
  const pink = palette[1];
  const cyan = palette[2];
  const yellow = palette[3];
  const violet = palette[4];
  const chrome = palette[6];

  ctx.save();
  ctx.globalCompositeOperation = 'lighter';

  const washDim = 0.6 + chorusBoost * 0.34;
  const stageWash = ctx.createLinearGradient(0, 0, w, h);
  stageWash.addColorStop(0, `rgba(255, 58, 171, ${(0.012 + alive * 0.09 + chorusLift * 0.045) * washDim})`);
  stageWash.addColorStop(0.28, `rgba(70, 218, 255, ${(0.012 + alive * 0.08 + chorusLift * 0.045) * washDim})`);
  stageWash.addColorStop(0.56, `rgba(255, 232, 91, ${(0.006 + alive * 0.055 + chorusLift * 0.035) * washDim})`);
  stageWash.addColorStop(0.78, `rgba(255, 91, 54, ${(0.006 + alive * 0.04 + chorusLift * 0.025) * washDim})`);
  stageWash.addColorStop(1, `rgba(132, 102, 255, ${(0.012 + alive * 0.075 + chorusLift * 0.04) * washDim})`);
  ctx.fillStyle = stageWash;
  ctx.fillRect(0, 0, w, h);

  const leftGlow = ctx.createRadialGradient(w * 0.18, h * 0.76, 0, w * 0.18, h * 0.76, Math.max(w, h) * 0.42);
  leftGlow.addColorStop(0, `rgba(255, 58, 171, ${0.016 + alive * 0.07 + chorusLift * 0.05})`);
  leftGlow.addColorStop(1, 'rgba(255, 58, 171, 0)');
  ctx.fillStyle = leftGlow;
  ctx.fillRect(0, 0, w, h);

  const coreGlow = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h) * (0.34 + alive * 0.24));
  coreGlow.addColorStop(0, `rgba(236, 242, 255, ${0.03 + alive * 0.1 + chorusLift * 0.065})`);
  coreGlow.addColorStop(0.34, `rgba(70, 218, 255, ${0.018 + alive * 0.08 + chorusLift * 0.055})`);
  coreGlow.addColorStop(0.68, `rgba(255, 91, 54, ${0.006 + alive * 0.035 + chorusLift * 0.025})`);
  coreGlow.addColorStop(1, 'rgba(70, 218, 255, 0)');
  ctx.fillStyle = coreGlow;
  ctx.fillRect(0, 0, w, h);

  drawGenericKineticBackdrop(ctx, w, h, levels, t, palette, beatPulse, chorusBoost);

  const beamDensity = 0.32 + chorusBoost * 0.46;
  const beamPower = quietGate * (0.08 + party * 0.28 + chorusLift * 0.78) * (0.56 + beatPulse * 0.46);
  TETO11_BEAMS.forEach((beam, i) => {
    if (seededUnit((i + 1) * 77.03) > beamDensity) return;
    const color = palette[beam.colorIndex];
    const originPhase = (beam.origin + Math.floor(t * 0.18)) % 4;
    const origins = [
      {x: w * (0.1 + seededUnit(i * 7.1) * 0.8), y: -h * 0.08, base: Math.PI * 0.5},
      {x: w * 1.08, y: h * (0.12 + seededUnit(i * 5.4) * 0.78), base: Math.PI},
      {x: w * (0.1 + seededUnit(i * 3.9) * 0.8), y: h * 1.08, base: -Math.PI * 0.5},
      {x: -w * 0.08, y: h * (0.12 + seededUnit(i * 9.2) * 0.78), base: 0},
    ];
    const origin = origins[originPhase];
    const sweep = Math.sin(t * beam.speed + beam.phase) * (0.38 + chorusBoost * 0.22);
    const angle = origin.base + sweep + beatPulse * 0.05;
    const length = Math.max(w, h) * (0.98 + chorusLift * 0.34);
    const halfWidth = length * (beam.width + beatPulse * 0.014);
    const alpha = beamPower * (0.026 + (i % 3) * 0.007 + chorusLift * 0.06);
    ctx.save();
    ctx.translate(origin.x, origin.y);
    ctx.rotate(angle);
    const beamGrad = ctx.createLinearGradient(0, 0, length, 0);
    beamGrad.addColorStop(0, rgbaColor(color, alpha * 1.5));
    beamGrad.addColorStop(0.48, rgbaColor(color, alpha));
    beamGrad.addColorStop(1, rgbaColor(color, 0));
    ctx.fillStyle = beamGrad;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(length, halfWidth);
    ctx.lineTo(length, -halfWidth);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  });

  const ringBase = baseRadius ?? Math.min(w, h) * (0.11 + alive * 0.015);
  const ringTravel = Math.max(ringBase * 1.6, Math.min(w, h) * (0.28 + alive * 0.1 + chorusBoost * 0.1));
  drawOutboundPulseRings(ctx, {
    theme: 'teto11',
    w,
    h,
    cx,
    cy,
    levels,
    profile,
    fxTime,
    sectionPower,
    chorusPower,
    beatPulse,
    palette: [tetoOrange, pink, cyan, yellow, violet, chrome],
    baseRadius: ringBase,
    travelRadius: ringTravel,
    alphaBase: 0.2 + chorusBoost * 0.1,
    lineWidth: (1.05 + alive * 2.7) * scale,
    life: 0.66,
  });

  const heartAlpha = quietGate * (0.018 + alive * 0.04 + chorusLift * 0.08);
  if (heartAlpha > 0.02) {
    const heartWidth = Math.min(w, h) * (0.22 + alive * 0.08);
    const startX = cx - heartWidth * 0.5;
    const startY = cy + Math.min(h * 0.18, 140 * scale);
    const points = [
      [0, 0], [0.1, 0], [0.16, -0.1], [0.22, 0.12], [0.34, -0.02],
      [0.45, -0.02], [0.53, 0.12], [0.62, -0.08], [0.7, 0], [1, 0],
    ];
    ctx.save();
    ctx.translate(startX, startY);
    ctx.strokeStyle = rgbaColor(pink, heartAlpha * (0.7 + beatPulse * 0.6));
    ctx.lineWidth = Math.max(1, 1.4 * scale);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.shadowColor = rgbaColor(pink, 0.75);
    ctx.shadowBlur = 5 * scale * (0.35 + alive);
    ctx.beginPath();
    points.forEach((point, index) => {
      const px = point[0] * heartWidth;
      const py = point[1] * heartWidth * 0.42;
      if (index === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.stroke();
    ctx.restore();
  }

  const sparkleDensity = 0.3 + chorusBoost * 0.5;
  TETO11_SPARKS.forEach((dot, i) => {
    if (seededUnit((i + 1) * 61.41) > sparkleDensity) return;
    const color = palette[i % palette.length];
    const twinkle = 0.5 + Math.sin(t * (0.9 + (i % 8) * 0.12) + dot.phase) * 0.5;
    const appear = smoothStep(dot.threshold, Math.min(1, dot.threshold + 0.42), party * 0.78 + chorusLift * 0.7 + beatPulse * 0.16);
    const alpha = appear * quietGate * (0.028 + twinkle * 0.13 + beatPulse * (0.04 + chorusBoost * 0.07));
    if (alpha <= 0.01) return;
    const drift = (4 + party * 11 + chorusBoost * 5) * scale;
    const x = dot.x * w + Math.sin(t * 0.2 + dot.phase) * drift;
    const y = dot.y * h + Math.cos(t * 0.16 + dot.phase) * drift;
    if (protectedPoint(x, y)) return;
    drawLedSpark(ctx, x, y, dot.size * scale * (0.82 + twinkle * 0.42 + beatPulse * 0.52), rgbaColor(color, 0.92), alpha, twinkle);
  });

  const heartDensity = 0.12 + chorusBoost * 0.32;
  TETO11_HEARTS.forEach((heart, i) => {
    if (seededUnit((i + 1) * 19.73) > heartDensity) return;
    const appear = smoothStep(heart.threshold, Math.min(1, heart.threshold + 0.45), party * 0.58 + chorusLift * 0.7 + beatPulse * 0.12);
    if (appear <= 0.01) return;
    const drift = (4 + party * 8 + chorusBoost * 3) * scale;
    const x = heart.x * w + Math.sin(t * 0.13 + heart.phase) * drift;
    const y = heart.y * h + Math.cos(t * 0.16 + heart.phase * 0.8) * drift;
    if (protectedPoint(x, y)) return;
    const color = i % 3 === 0 ? '#ff3aab' : (i % 3 === 1 ? '#46daff' : '#ff5b36');
    const alpha = appear * quietGate * (0.032 + chorusBoost * 0.1 + beatPulse * (0.022 + chorusBoost * 0.042));
    const size = heart.size * scale * (1.7 + chorusBoost * 0.38 + beatPulse * 0.24);
    drawPixelHeart(ctx, x, y, size, color, alpha, Math.sin(t * 0.22 + heart.phase) * 0.08);
  });

  const robotAppear = smoothStep(0.28, 0.9, party * 0.68 + chorusLift * 0.58 + beatPulse * 0.1);
  TETO11_ROBOTS.forEach((bot, i) => {
    const x = bot.x * w + Math.sin(t * 0.08 + bot.phase) * 8 * scale;
    const y = bot.y * h + Math.cos(t * 0.11 + bot.phase) * 8 * scale;
    if (protectedPoint(x, y)) return;
    const color = rgbaColor(i % 2 ? chrome : cyan, 0.95);
    const alpha = robotAppear * quietGate * (0.026 + chorusBoost * 0.07 + beatPulse * 0.03);
    drawRobotHeartGlyph(ctx, x, y, bot.size * scale * (0.78 + chorusBoost * 0.14), alpha, color, beatPulse);
  });

  ctx.restore();
}

/** Primary colors per Literature Club girl (exact club palette). */
const DDLC_GIRL_COLORS = {
  sayori: { primary: [87, 199, 255], secondary: [255, 143, 171], accent: [255, 232, 245] },
  natsuki: { primary: [255, 179, 201], secondary: [255, 92, 143], accent: [255, 245, 248] },
  yuri: { primary: [124, 77, 255], secondary: [183, 148, 246], accent: [236, 230, 255] },
  monika: { primary: [16, 185, 129], secondary: [110, 231, 183], accent: [220, 255, 240] },
};

function activeDdlcGirlKey() {
  if (document.body.classList.contains('theme-sayori')) return 'sayori';
  if (document.body.classList.contains('theme-natsuki')) return 'natsuki';
  if (document.body.classList.contains('theme-yuri')) return 'yuri';
  if (document.body.classList.contains('theme-monika')) return 'monika';
  return 'monika';
}

const DDLC_HEARTS = Array.from({ length: 18 }, (_, i) => ({
  x: seededUnit((i + 1) * 13.7),
  y: seededUnit((i + 1) * 29.1),
  size: 10 + seededUnit((i + 1) * 41.3) * 18,
  phase: seededUnit((i + 1) * 7.9) * Math.PI * 2,
  speed: 0.35 + seededUnit((i + 1) * 19.2) * 0.85,
  spin: (seededUnit((i + 1) * 5.5) - 0.5) * 0.8,
}));

const DDLC_BEAMS = Array.from({ length: 8 }, (_, i) => ({
  origin: i % 4,
  phase: seededUnit((i + 1) * 11.3) * Math.PI * 2,
  speed: 0.22 + seededUnit((i + 1) * 17.8) * 0.4,
  width: 0.012 + seededUnit((i + 1) * 23.1) * 0.02,
  colorIndex: i % 3,
}));

/**
 * DDLC overlay FX on the main Now canvas — girl colors, loud.
 * Theater stage uses paintDdfTheaterFx; this adds page-wide wash.
 * Rings / bloom center on the hero play button (cx/cy/baseRadius from drawTetoFx).
 * Visual only; does not touch the spatial audio graph.
 */
function drawDdlcFx(ctx, w, h, cx, cy, levels, profile, fxTime, section, sectionPower, chorusPower, beatPulse, baseRadius = null) {
  // Always paint when DDF is active (even quiet intros) — user wants full effects
  // Lofi cut: same girl palette, calmer pulse / wash (custom chill profile)
  const lofiEase = profile?.lofi ? 0.68 : 1;
  const quietGate = Math.max(0.35, smoothStep(0.02, 0.2, levels.motion)) * (profile?.lofi ? 0.9 : 1);
  const party = Math.max(0.4, smoothStep(0.05, 0.55, levels.motion)) * lofiEase;

  const girl = activeDdlcGirlKey();
  const colors = DDLC_GIRL_COLORS[girl] || DDLC_GIRL_COLORS.monika;
  const p = colors.primary;
  const s = colors.secondary;
  const a = colors.accent;
  const t = performance.now() / 1000;
  const scale = Math.max(1, Math.min(w, h) / 760);
  const chorusLift = (section?.chorus ? sectionPower * 0.9 : sectionPower * 0.35) * lofiEase;
  const chorusBoost = clamp(0, 1, chorusLift / 0.9);
  const bpmPulse = (profile ? beatPulse * (0.45 + sectionPower * 0.7) : beatPulse) * (profile?.lofi ? 0.8 : 1);
  const alive = clamp(0, 1, 0.45 + levels.glow * 0.35 + party * 0.25 + bpmPulse * 0.45 + chorusLift * 0.4);
  const glowDim = 0.75 + chorusBoost * 0.35;
  // Anchor radius = hero progress ring; travel outward so rings hug the play button
  const ringBase = baseRadius ?? Math.min(w, h) * 0.1;
  const ringTravel = Math.max(ringBase * 1.7, Math.min(w, h) * 0.28);

  ctx.save();
  ctx.globalCompositeOperation = 'lighter';

  // Soft character color stage wash
  const wash = ctx.createLinearGradient(0, 0, w, h);
  wash.addColorStop(0, `rgba(${p[0]}, ${p[1]}, ${p[2]}, ${(0.014 + alive * 0.09 + chorusLift * 0.05) * glowDim})`);
  wash.addColorStop(0.45, `rgba(${s[0]}, ${s[1]}, ${s[2]}, ${(0.01 + alive * 0.07 + chorusLift * 0.04) * glowDim})`);
  wash.addColorStop(1, `rgba(${a[0]}, ${a[1]}, ${a[2]}, ${(0.008 + alive * 0.05) * glowDim})`);
  ctx.fillStyle = wash;
  ctx.fillRect(0, 0, w, h);

  // Center bloom (heartbeat) — true play-button center (was cy*0.92, which floated above)
  const heartPulse = 0.55 + bpmPulse * 0.55 + Math.sin(t * (profile?.bpm ? profile.bpm / 60 : 2.75) * Math.PI * 2) * 0.08;
  const coreR = ringBase * (1.6 + alive * 1.1 + bpmPulse * 0.35);
  const core = ctx.createRadialGradient(cx, cy, 0, cx, cy, coreR);
  core.addColorStop(0, `rgba(${a[0]}, ${a[1]}, ${a[2]}, ${0.03 + alive * 0.1 + bpmPulse * 0.08})`);
  core.addColorStop(0.4, `rgba(${p[0]}, ${p[1]}, ${p[2]}, ${0.02 + alive * 0.07 + chorusLift * 0.04})`);
  core.addColorStop(1, `rgba(${p[0]}, ${p[1]}, ${p[2]}, 0)`);
  ctx.fillStyle = core;
  ctx.fillRect(0, 0, w, h);

  // Soft side beams in girl palette (disco-like but softer / pastel)
  const beamDensity = 0.28 + chorusBoost * 0.48;
  const beamPower = quietGate * (0.07 + party * 0.24 + chorusLift * 0.7) * (0.5 + beatPulse * 0.5);
  const palette = [p, s, a];
  DDLC_BEAMS.forEach((beam, i) => {
    if (seededUnit((i + 1) * 31.77) > beamDensity) return;
    const color = palette[beam.colorIndex % palette.length];
    const originPhase = (beam.origin + Math.floor(t * 0.14)) % 4;
    const origins = [
      { x: w * (0.12 + seededUnit(i * 2.1) * 0.76), y: -h * 0.06, base: Math.PI * 0.5 },
      { x: w * 1.06, y: h * (0.15 + seededUnit(i * 3.2) * 0.7), base: Math.PI },
      { x: w * (0.12 + seededUnit(i * 5.3) * 0.76), y: h * 1.06, base: -Math.PI * 0.5 },
      { x: -w * 0.06, y: h * (0.15 + seededUnit(i * 7.4) * 0.7), base: 0 },
    ];
    const origin = origins[originPhase];
    const sweep = Math.sin(t * beam.speed + beam.phase) * (0.36 + chorusLift * 0.18);
    const angle = origin.base + sweep + beatPulse * 0.05;
    const length = Math.max(w, h) * (0.9 + chorusLift * 0.22);
    const halfWidth = length * (beam.width + beatPulse * 0.012);
    const alpha = beamPower * (0.02 + (i % 3) * 0.006 + chorusLift * 0.04);
    ctx.save();
    ctx.translate(origin.x, origin.y);
    ctx.rotate(angle);
    const grad = ctx.createLinearGradient(0, 0, length, 0);
    grad.addColorStop(0, `rgba(${color[0]}, ${color[1]}, ${color[2]}, ${alpha * 1.6})`);
    grad.addColorStop(0.45, `rgba(${color[0]}, ${color[1]}, ${color[2]}, ${alpha})`);
    grad.addColorStop(1, `rgba(${color[0]}, ${color[1]}, ${color[2]}, 0)`);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(length, halfWidth);
    ctx.lineTo(length, -halfWidth);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  });

  // Beat rings — expand from the play button rim (same center as hero-play)
  if (bpmPulse > 0.08 || chorusBoost > 0.15) {
    const ringCount = 3;
    for (let r = 0; r < ringCount; r++) {
      const life = (bpmPulse + r * 0.22) % 1;
      const rad = ringBase * 0.98 + ringTravel * life * (0.95 + chorusBoost * 0.2);
      const alpha = (1 - life) * (0.12 + chorusBoost * 0.1 + bpmPulse * 0.12) * alive;
      if (alpha < 0.01) continue;
      const col = r % 2 ? s : p;
      ctx.strokeStyle = `rgba(${col[0]}, ${col[1]}, ${col[2]}, ${alpha})`;
      ctx.lineWidth = (1.2 + (1 - life) * 2.4) * scale;
      ctx.beginPath();
      ctx.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  // Shared beat-spawned rings (lightweight strokes) for Lofi / non-theater DDF
  drawOutboundPulseRings(ctx, {
    theme: 'ddlc',
    w,
    h,
    cx,
    cy,
    levels,
    profile,
    fxTime,
    sectionPower,
    chorusPower,
    beatPulse,
    palette: [p, s, a],
    baseRadius: ringBase,
    travelRadius: ringTravel * (0.9 + chorusBoost * 0.25),
    alphaBase: 0.22 + chorusBoost * 0.1,
    lineWidth: (1.15 + bpmPulse * 2.2) * scale,
    life: profile?.lofi ? 0.82 : 0.7,
  });

  // Floating pixel hearts — denser on chorus / monika bridge glitch tint handled via color
  const heartDensity = 0.4 + chorusBoost * 0.55 + bpmPulse * 0.15;
  DDLC_HEARTS.forEach((dot, i) => {
    if (seededUnit((i + 1) * 47.19) > heartDensity) return;
    const color = i % 2 === 0 ? p : s;
    const floatY = (dot.y + (t * dot.speed * 0.04) % 1.2) % 1.2 - 0.1;
    const x = (dot.x + Math.sin(t * 0.3 + dot.phase) * 0.04) * w;
    const y = floatY * h;
    const twinkle = 0.5 + Math.sin(t * (1.1 + (i % 5) * 0.2) + dot.phase) * 0.5;
    const alpha = quietGate * (0.04 + twinkle * 0.14 + bpmPulse * 0.1 + chorusLift * 0.08) * heartPulse;
    if (alpha < 0.01) return;
    const size = dot.size * scale * (0.7 + bpmPulse * 0.45 + twinkle * 0.2);
    const css = `rgb(${color[0]}, ${color[1]}, ${color[2]})`;
    drawPixelHeart(ctx, x, y, size, css, alpha, t * dot.spin + dot.phase);
  });

  // Monika: light scanline glitch shimmer
  if (girl === 'monika' && (chorusBoost > 0.2 || section?.name === 'Bridge')) {
    const glitchAlpha = (0.02 + chorusBoost * 0.05 + bpmPulse * 0.04) * alive;
    for (let g = 0; g < 5; g++) {
      if (seededUnit(t * 40 + g * 9.1) > 0.55) continue;
      const gy = seededUnit(t * 12 + g) * h;
      const gh = (2 + seededUnit(g * 3.3) * 8) * scale;
      ctx.fillStyle = `rgba(${p[0]}, ${p[1]}, ${p[2]}, ${glitchAlpha})`;
      ctx.fillRect(0, gy, w, gh);
    }
  }

  // Sayori: extra soft heart ring on strong beats — same play-button center
  if (girl === 'sayori' && bpmPulse > 0.35) {
    ctx.strokeStyle = `rgba(${p[0]}, ${p[1]}, ${p[2]}, ${0.08 + bpmPulse * 0.12})`;
    ctx.lineWidth = 2 * scale;
    ctx.beginPath();
    ctx.arc(cx, cy, ringBase * (1.15 + bpmPulse * 0.35), 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.restore();
}

function drawOneMoreBiteFx(levels, time) {
  const canvas = $('omb-fx');
  const theater = $('omb-theater');
  if (!canvas || !theater || !oneMoreBiteSceneActive) return;
  const rect = theater.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return;
  const dpr = adaptiveCanvasDpr(rect);
  const width = Math.max(320, Math.floor(rect.width * dpr));
  const height = Math.max(240, Math.floor(rect.height * dpr));
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }
  const ctx = canvas.getContext('2d', { alpha: true });
  ctx.clearRect(0, 0, width, height);
  const section = supportedLyricsData?.sections?.find(item => time >= item.start && time < item.end);
  const chorus = section?.short?.includes('CHORUS') ? 1 : 0;
  const recorded = oneMoreBiteAnalysisAt(time);
  const onset = recorded.onset;
  const glow = clamp(0, 1, Math.max(
    (levels.glow || 0) * 0.72,
    recorded.energy * (0.58 + chorus * 0.28)
  ));
  const motion = clamp(0, 1, Math.max(
    (levels.motion || 0) * 0.7,
    recorded.onset * (0.72 + chorus * 0.25),
    recorded.energy * (0.22 + chorus * 0.22)
  ));
  const beats = oneMoreBiteBeatsAt(time, chorus);
  const backgroundMotion = beats.reduce((motionState, beat) => {
    const arc = Math.sin(beat.progress * Math.PI) * beat.impact;
    motionState.x += beat.direction.x * arc;
    motionState.y += beat.direction.y * arc;
    motionState.power += arc;
    return motionState;
  }, { x: 0, y: 0, power: 0 });
  const motionLength = Math.hypot(backgroundMotion.x, backgroundMotion.y) || 1;
  const trailDirection = {
    x: backgroundMotion.x / motionLength,
    y: backgroundMotion.y / motionLength
  };
  const trailPower = clamp(0, 1, backgroundMotion.power * 0.58);
  theater.style.setProperty('--omb-level', glow.toFixed(3));
  theater.style.setProperty('--omb-energy', recorded.energy.toFixed(3));
  theater.style.setProperty('--omb-onset', recorded.onset.toFixed(3));
  theater.style.setProperty('--omb-parallax-x', `${(backgroundMotion.x * (chorus ? 13 : 4)).toFixed(2)}px`);
  theater.style.setProperty('--omb-parallax-y', `${(backgroundMotion.y * (chorus ? 9 : 3)).toFixed(2)}px`);

  const travel = time;
  const colors = ['#df2a92', '#263bb8', '#75d9ef'];
  const playRect = $('omb-play')?.getBoundingClientRect();
  const centerX = playRect ? (playRect.left + playRect.width / 2 - rect.left) * dpr : width * 0.78;
  const centerY = playRect ? (playRect.top + playRect.height / 2 - rect.top) * dpr : height * 0.5;

  ctx.save();

  // Each onset owns its full animation lifetime. New beats add another wave
  // instead of replacing the one already crossing the stage.
  beats.forEach(beat => {
    const progress = clamp(0, 1, beat.age / beat.duration);
    const waveLife = Math.sin(progress * Math.PI) * beat.impact;
    const horizontal = beat.direction.x !== 0;
    const span = (horizontal ? width : height) * (0.24 + beat.strength * 0.16);
    const distance = (horizontal ? width : height) + span * 2;
    const easedProgress = progress * progress * (3 - 2 * progress);
    const axisPosition = beat.direction.x + beat.direction.y > 0
      ? -span + distance * easedProgress
      : (horizontal ? width : height) + span - distance * easedProgress;
    const gradient = horizontal
      ? ctx.createLinearGradient(axisPosition - span, 0, axisPosition + span, 0)
      : ctx.createLinearGradient(0, axisPosition - span, 0, axisPosition + span);
    gradient.addColorStop(0, 'rgba(190, 220, 255, 0)');
    gradient.addColorStop(0.34, `rgba(117, 217, 239, ${waveLife * (chorus ? 0.22 : 0.05)})`);
    gradient.addColorStop(0.52, `rgba(255, 79, 174, ${waveLife * (chorus ? 0.27 : 0.065)})`);
    gradient.addColorStop(0.7, `rgba(38, 59, 184, ${waveLife * (chorus ? 0.14 : 0.035)})`);
    gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.save();
    ctx.filter = `blur(${dpr * (8 + waveLife * 12)}px)`;
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
    ctx.restore();

    const sweepCount = chorus ? 5 : 1;
    for (let sweep = 0; sweep < sweepCount; sweep++) {
      const separation = dpr * (sweep - (sweepCount - 1) / 2) * 22;
      const linePosition = axisPosition + separation;
      ctx.beginPath();
      if (horizontal) {
        ctx.moveTo(linePosition, -height * 0.12);
        ctx.quadraticCurveTo(linePosition + beat.direction.x * width * 0.08, height * 0.5, linePosition, height * 1.12);
      } else {
        ctx.moveTo(-width * 0.12, linePosition);
        ctx.quadraticCurveTo(width * 0.5, linePosition + beat.direction.y * height * 0.08, width * 1.12, linePosition);
      }
      ctx.strokeStyle = colors[(sweep + beat.ordinal) % colors.length];
      ctx.globalAlpha = waveLife * (0.16 + sweep * 0.022) * (chorus ? 1 : 0.32);
      ctx.lineWidth = dpr * (3 + beat.strength * 7);
      ctx.stroke();
    }

    // A pulse begins behind the play control and expands past the viewport.
    // Staggered rings create depth while overlapping pulses remain independent.
    const maxRadius = Math.hypot(width, height) * 0.72;
    const startRadius = (playRect?.width || 82) * dpr * 0.68;
    const ringCount = chorus ? 4 : 2;
    for (let ring = 0; ring < ringCount; ring++) {
      const ringDelay = ring * 0.055;
      const ringProgress = clamp(0, 1, (progress - ringDelay) / Math.max(0.01, 1 - ringDelay));
      if (ringProgress <= 0 || ringProgress >= 1) continue;
      const radius = startRadius + maxRadius * (1 - (1 - ringProgress) ** 2);
      const ringLife = Math.sin(ringProgress * Math.PI) * beat.impact;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.strokeStyle = colors[(beat.ordinal + ring) % colors.length];
      ctx.globalAlpha = ringLife * (chorus ? 0.31 : 0.08) * (1 - ring * 0.1);
      ctx.lineWidth = dpr * (2.2 + beat.strength * 4.6 - ring * 0.28);
      ctx.stroke();
    }
  });

  // Long icing paths move together as one graphic layer, not as rotating beams.
  ctx.lineCap = 'round';
  const laneCount = chorus ? 5 : 3;
  for (let lane = 0; lane < laneCount; lane++) {
    const baseY = height * (0.2 + lane * (0.6 / Math.max(1, laneCount - 1)));
    const phase = travel * (0.18 + chorus * 0.25 + lane * 0.025) + lane * 1.7;
    const amplitude = height * (0.01 + recorded.energy * 0.018 + chorus * 0.018 + recorded.onset * 0.012);
    ctx.beginPath();
    ctx.moveTo(-width * 0.08, baseY + Math.sin(phase) * amplitude);
    for (let pathStep = 1; pathStep <= 10; pathStep++) {
      const x = width * (pathStep / 9.2);
      const y = baseY + Math.sin(phase + pathStep * (0.74 + recorded.onset * 0.1)) * amplitude;
      ctx.lineTo(x, y);
    }
    ctx.strokeStyle = colors[lane % colors.length];
    ctx.globalAlpha = 0.06 + recorded.energy * 0.12 + chorus * 0.08 + recorded.onset * 0.05;
    ctx.lineWidth = dpr * (1.8 + (lane % 3) * 0.55 + glow * 2.4);
    ctx.stroke();
  }

  const crumbAlpha = 0.1 + motion * 0.36 + chorus * 0.16;
  ONE_MORE_BITE_CRUMBS.forEach((crumb, index) => {
    const drift = Math.sin(travel * (0.5 + chorus * 0.24) + crumb.phase) * height * (0.003 + motion * 0.014);
    const nudge = Math.cos(travel * (0.32 + chorus * 0.16) + crumb.phase) * width * motion * 0.006;
    const x = crumb.x * width + nudge;
    const y = crumb.y * height + drift;
    const size = crumb.size * dpr * (0.76 + glow * 0.42 + recorded.onset * 0.2);
    ctx.globalAlpha = crumbAlpha * (0.55 + seededUnit(index * 11.7) * 0.45);
    ctx.fillStyle = colors[crumb.color];
    if (index % 4 === 0) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(crumb.phase + travel * 0.08);
      ctx.fillRect(-size * 0.7, -size * 0.7, size * 1.4, size * 1.4);
      ctx.restore();
    } else {
      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fill();
    }
  });

  // Flowing sprinkles cross the stage primarily during choruses. Their speed is
  // continuous, while their visibility follows the measured recording energy.
  const sprinkleCount = chorus ? 34 : 10;
  for (let index = 0; index < sprinkleCount; index++) {
    const seed = seededUnit((index + 1) * 27.17);
    const speed = 0.035 + seededUnit((index + 1) * 44.81) * 0.035 + chorus * 0.035;
    const xRatio = ((seed + travel * speed) % 1.18) - 0.09;
    const lane = index % 5;
    const y = height * (0.18 + lane * 0.15) + Math.sin(travel * 0.9 + index) * height * 0.018;
    const x = xRatio * width;
    const length = dpr * (5 + seededUnit(index * 18.3) * 11 + recorded.onset * 7);
    const rotation = -0.65 + Math.sin(index * 2.4 + travel * 0.35) * 0.45;
    const trailCount = chorus && trailPower > 0.08 ? 3 : 1;
    for (let trail = trailCount - 1; trail >= 0; trail--) {
      ctx.save();
      const trailDistance = trail * dpr * (8 + trailPower * 16);
      ctx.translate(x - trailDirection.x * trailDistance, y - trailDirection.y * trailDistance);
      ctx.rotate(rotation);
      const baseAlpha = (0.025 + recorded.energy * 0.08 + chorus * 0.22) * (0.65 + recorded.onset * 0.35);
      ctx.globalAlpha = baseAlpha * (trail ? trailPower * (0.34 / trail) : 1);
      ctx.strokeStyle = colors[(index + trail) % colors.length];
      ctx.lineWidth = dpr * (1.4 + (index % 3) * 0.55);
      ctx.beginPath();
      ctx.moveTo(-length, 0);
      ctx.lineTo(length, 0);
      ctx.stroke();
      ctx.restore();
    }
  }

  // Keep a recognizable candy-work stage visible between attacks. The bitten
  // plate, utensils, and circuit-like icing rails give the theater persistent
  // objects while the light waves remain the main source of motion.
  const plateX = width * 0.82;
  const plateY = height * 0.29;
  const plateRadius = Math.min(width, height) * (0.09 + chorus * 0.012);
  ctx.save();
  ctx.globalAlpha = 0.08 + recorded.energy * 0.16 + chorus * 0.12;
  ctx.strokeStyle = colors[2];
  ctx.lineWidth = dpr * (1.2 + onset * 1.8);
  ctx.beginPath();
  ctx.arc(plateX, plateY, plateRadius, 0.26, Math.PI * 2 - 0.32);
  ctx.stroke();
  ctx.strokeStyle = colors[0];
  for (let bite = 0; bite < 3; bite++) {
    const angle = -0.34 + bite * 0.19;
    const bx = plateX + Math.cos(angle) * plateRadius;
    const by = plateY + Math.sin(angle) * plateRadius;
    ctx.beginPath();
    ctx.arc(bx, by, plateRadius * 0.16, angle + Math.PI * 0.58, angle + Math.PI * 1.42);
    ctx.stroke();
  }
  const forkX = width * 0.12;
  const forkTop = height * 0.17;
  const forkBottom = height * 0.43;
  ctx.strokeStyle = colors[1];
  ctx.beginPath();
  ctx.moveTo(forkX, forkTop); ctx.lineTo(forkX, forkBottom);
  for (let tine = -2; tine <= 2; tine++) {
    ctx.moveTo(forkX + tine * dpr * 5, forkTop);
    ctx.lineTo(forkX + tine * dpr * 5, forkTop + dpr * 24);
  }
  ctx.stroke();
  ctx.restore();

  const railCount = chorus ? 12 : 7;
  for (let rail = 0; rail < railCount; rail++) {
    const direction = rail % 2 ? 1 : -1;
    const railY = height * (0.1 + rail * 0.068);
    const offset = ((travel * (10 + rail * 0.7) * direction) % (width * 0.18));
    ctx.beginPath();
    ctx.moveTo(-width * 0.05 + offset, railY);
    for (let node = 1; node <= 8; node++) {
      const x = width * node / 7.5 + offset;
      const y = railY + (node % 2 ? -1 : 1) * height * (0.008 + onset * 0.012);
      ctx.lineTo(x, y);
      if (node % 2 === rail % 2) {
        ctx.lineTo(x, y + direction * height * (0.018 + chorus * 0.012));
      }
    }
    ctx.strokeStyle = colors[rail % colors.length];
    ctx.globalAlpha = 0.025 + recorded.energy * 0.07 + chorus * 0.07 + recorded.onset * 0.035;
    ctx.lineWidth = dpr * (0.7 + (rail % 4 === 0 ? 1.1 + onset * 1.5 : 0));
    ctx.stroke();
  }

  // Spectral-flux peaks launch short sprinkle bursts from the bitten plate.
  // Looking backward in the fixed envelope makes each burst persist briefly
  // without maintaining a separate animation clock or drifting while paused.
  const analysis = supportedLyricsData?.analysis;
  const onsetEnvelope = decodedOneMoreBiteEnvelope(analysis, 'onsets');
  if (analysis?.step && onsetEnvelope.length) {
    const exactIndex = time / analysis.step;
    const envelopeIndex = Math.floor(exactIndex);
    for (let offset = 0; offset <= 6; offset++) {
      const strength = (onsetEnvelope[Math.max(0, envelopeIndex - offset)] || 0) / 100;
      if (strength < (chorus ? 0.62 : 0.88)) continue;
      const age = (exactIndex - (envelopeIndex - offset)) * analysis.step;
      const life = clamp(0, 1, 1 - age / 0.72);
      const rayCount = chorus ? 9 : 5;
      for (let ray = 0; ray < rayCount; ray++) {
        const angle = seededUnit((envelopeIndex - offset + 1) * 31.7 + ray * 8.13) * Math.PI * 2;
        const distance = dpr * (46 + age * (170 + chorus * 110) + ray * 2.5);
        const x = centerX + Math.cos(angle) * distance;
        const y = centerY + Math.sin(angle) * distance;
        const length = dpr * (5 + strength * 10);
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(angle);
        ctx.globalAlpha = life * strength * (chorus ? 0.62 : 0.18);
        ctx.fillStyle = colors[(ray + offset) % colors.length];
        ctx.fillRect(-length / 2, -dpr, length, dpr * 2);
        ctx.restore();
      }
    }
  }

  // Louder passages fill the page with color without strobing or resizing controls.
  const wash = ctx.createRadialGradient(width * 0.68, height * 0.48, 0, width * 0.68, height * 0.48, width * 0.42);
  wash.addColorStop(0, `rgba(255, 79, 174, ${0.025 + glow * 0.14 + chorus * recorded.energy * 0.08})`);
  wash.addColorStop(0.48, `rgba(190, 220, 255, ${0.02 + glow * 0.08 + chorus * recorded.onset * 0.04})`);
  wash.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.globalAlpha = 1;
  ctx.fillStyle = wash;
  ctx.fillRect(0, 0, width, height);
  ctx.restore();
}

const HERO_STORY_PALETTES = [
  { bg: [2, 10, 6], primary: [114, 232, 132], secondary: [198, 236, 119], accent: [231, 255, 226] },
  { bg: [3, 17, 9], primary: [91, 222, 119], secondary: [186, 231, 105], accent: [237, 255, 220] },
  { bg: [7, 20, 10], primary: [126, 215, 97], secondary: [225, 210, 103], accent: [247, 243, 200] },
  { bg: [10, 15, 7], primary: [127, 159, 68], secondary: [193, 165, 67], accent: [222, 225, 174] },
  { bg: [2, 5, 3], primary: [111, 178, 94], secondary: [151, 129, 55], accent: [204, 218, 183] },
  { bg: [12, 12, 4], primary: [173, 186, 72], secondary: [208, 148, 51], accent: [239, 225, 161] },
  { bg: [17, 7, 3], primary: [211, 154, 53], secondary: [190, 63, 36], accent: [248, 222, 154] },
  { bg: [10, 12, 4], primary: [229, 190, 69], secondary: [229, 93, 39], accent: [255, 238, 169] },
  { bg: [13, 10, 4], primary: [244, 199, 72], secondary: [218, 69, 34], accent: [255, 243, 194] },
  { bg: [2, 4, 3], primary: [114, 151, 82], secondary: [150, 108, 48], accent: [189, 199, 164] }
];

function heroStoryBeatEvents(audioTime, analysis, phase) {
  const peaks = oneMoreBiteBeatPeaks(analysis);
  const threshold = phase >= 7 && phase <= 8 ? 0.46 : phase >= 3 && phase <= 6 ? 0.58 : 0.7;
  const duration = phase >= 7 && phase <= 8 ? 1.55 : 1.25;
  const events = [];
  for (let index = peaks.length - 1; index >= 0; index--) {
    const peak = peaks[index];
    const age = audioTime - peak.time;
    if (age < -0.04) continue;
    if (age > duration) break;
    if (peak.strength < threshold) continue;
    const progress = clamp(0, 1, Math.max(0, age) / duration);
    const entrance = smoothStep(0, 0.06, progress);
    const life = entrance * (1 - smoothStep(0.58, 1, progress));
    events.push({ ...peak, age: Math.max(0, age), duration, progress, life });
  }
  return events.reverse();
}

function drawHeroStoryFx(levels, audioTime) {
  const canvas = $('hero-story-fx');
  const theater = $('hero-story-theater');
  if (!canvas || !theater || !heroStorySceneActive) return;
  const rect = theater.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return;
  const dpr = adaptiveCanvasDpr(rect);
  const width = Math.max(320, Math.floor(rect.width * dpr));
  const height = Math.max(240, Math.floor(rect.height * dpr));
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }
  const ctx = canvas.getContext('2d', { alpha: false });
  const variant = heroStoryVariant();
  const rieFocus = variant === 'rie' ? 1 : 0;
  const storyTime = heroStoryTimelineTime(audioTime, variant);
  const section = supportedLyricsData?.sections?.find(item => storyTime >= item.start && storyTime < item.end);
  const phase = section?.phase ?? 0;
  const palette = HERO_STORY_PALETTES[phase] || HERO_STORY_PALETTES[0];
  const analysis = heroStoryAnalysisProfile(variant);
  const recorded = heroStoryAnalysisAt(audioTime, variant);
  const energy = clamp(0, 1, Math.max(recorded.energy, (levels.glow || 0) * 0.66));
  const onset = clamp(0, 1, Math.max(recorded.onset, (levels.rise || 0) * 0.58));
  const drama = phase >= 7 && phase <= 8 ? 1 : phase >= 3 ? 0.72 : 0.42;
  const events = heroStoryBeatEvents(audioTime, analysis, phase);
  const rgb = (color, alpha) => `rgba(${color[0]}, ${color[1]}, ${color[2]}, ${alpha})`;
  theater.style.setProperty('--hero-primary', `rgb(${palette.primary.join(', ')})`);
  theater.style.setProperty('--hero-secondary', `rgb(${palette.secondary.join(', ')})`);
  theater.style.setProperty('--hero-accent', `rgb(${palette.accent.join(', ')})`);
  theater.style.setProperty('--hero-energy', energy.toFixed(3));
  theater.style.setProperty('--hero-onset', onset.toFixed(3));

  const background = ctx.createLinearGradient(0, 0, width, height);
  background.addColorStop(0, `rgb(${palette.bg.join(', ')})`);
  background.addColorStop(0.52, rgb(palette.bg.map((value, index) => value + (index === 1 ? 4 : 1)), 1));
  background.addColorStop(1, 'rgb(1, 3, 2)');
  ctx.fillStyle = background;
  ctx.fillRect(0, 0, width, height);

  // Slow full-stage illumination follows the recording, not a synthetic BPM.
  const washX = width * (0.26 + 0.48 * (0.5 + 0.5 * Math.sin(audioTime * 0.075 + phase)));
  const washY = height * (0.38 + 0.12 * Math.cos(audioTime * 0.09));
  const wash = ctx.createRadialGradient(washX, washY, 0, washX, washY, width * 0.72);
  wash.addColorStop(0, rgb(palette.primary, 0.035 + energy * (0.16 + drama * 0.09)));
  wash.addColorStop(0.42, rgb(palette.secondary, 0.015 + energy * 0.06));
  wash.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = wash;
  ctx.fillRect(0, 0, width, height);

  // Contour lines begin as hills and flatten into an unstable horizon.
  const contourCount = phase <= 2 ? 6 + rieFocus * 2 : 4 + rieFocus * 3;
  ctx.lineCap = 'round';
  for (let line = 0; line < contourCount; line++) {
    const baseY = height * (0.68 + line * 0.055);
    const amplitude = height * ((phase <= 2 ? 0.035 : 0.014) + energy * 0.018);
    ctx.beginPath();
    for (let step = 0; step <= 18; step++) {
      const x = width * step / 18;
      const y = baseY
        + Math.sin(step * 0.72 + audioTime * (0.12 + line * 0.008) + line) * amplitude
        + Math.sin(step * 0.27 - audioTime * 0.07) * amplitude * 0.42;
      if (!step) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = rgb(line % 2 ? palette.secondary : palette.primary, 0.045 + energy * 0.085);
    ctx.lineWidth = dpr * (0.8 + line * 0.22);
    ctx.stroke();
  }

  // Rie's recording gets a complete stage identity of its own: contour ribbons
  // cross the whole field, fractured portrait frames orbit an empty center, and
  // a small hero crest stays legible through every phase.
  if (rieFocus) {
    const frameX = width * 0.78;
    const frameY = height * 0.28;
    const frameCount = phase >= 7 && phase <= 8 ? 9 : 6;
    for (let frame = 0; frame < frameCount; frame++) {
      const radiusX = width * (0.035 + frame * 0.024);
      const radiusY = height * (0.028 + frame * 0.018);
      const rotation = audioTime * (frame % 2 ? -0.018 : 0.014) + frame * 0.37;
      ctx.save();
      ctx.translate(frameX, frameY);
      ctx.rotate(rotation);
      ctx.strokeStyle = rgb(frame % 3 ? palette.primary : palette.secondary, 0.045 + energy * 0.08 + drama * 0.045 + onset * 0.06);
      ctx.lineWidth = dpr * (0.7 + (frame % 3 === 0 ? onset * 2.1 : 0));
      ctx.strokeRect(-radiusX, -radiusY, radiusX * 2, radiusY * 2);
      ctx.restore();
    }

    const crestX = width * 0.13;
    const crestY = height * 0.23;
    const crestRadius = Math.min(width, height) * (0.052 + energy * 0.008);
    ctx.save();
    ctx.translate(crestX, crestY);
    ctx.rotate(audioTime * 0.025);
    ctx.beginPath();
    ctx.moveTo(0, -crestRadius);
    ctx.lineTo(crestRadius * 0.72, -crestRadius * 0.12);
    ctx.lineTo(crestRadius * 0.5, crestRadius * 0.72);
    ctx.lineTo(0, crestRadius);
    ctx.lineTo(-crestRadius * 0.5, crestRadius * 0.72);
    ctx.lineTo(-crestRadius * 0.72, -crestRadius * 0.12);
    ctx.closePath();
    ctx.strokeStyle = rgb(palette.accent, 0.12 + energy * 0.18 + onset * 0.12);
    ctx.lineWidth = dpr * (1.1 + onset * 2.2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, -crestRadius * 0.64);
    ctx.lineTo(0, crestRadius * 0.58);
    ctx.moveTo(-crestRadius * 0.42, 0);
    ctx.lineTo(crestRadius * 0.42, 0);
    ctx.stroke();
    ctx.restore();

    const ribbonCount = phase >= 7 && phase <= 8 ? 8 : 5;
    for (let ribbon = 0; ribbon < ribbonCount; ribbon++) {
      const baseY = height * (0.12 + ribbon * 0.12);
      ctx.beginPath();
      for (let point = 0; point <= 36; point++) {
        const progress = point / 36;
        const x = progress * width;
        const y = baseY
          + Math.sin(progress * Math.PI * (2.4 + ribbon * 0.2) + audioTime * (0.42 + ribbon * 0.025)) * height * (0.012 + energy * 0.022 + drama * 0.01)
          + Math.sin(progress * Math.PI * 7.2 - audioTime * 0.17) * height * 0.006;
        point ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      }
      ctx.strokeStyle = rgb(ribbon % 2 ? palette.secondary : palette.primary, 0.025 + energy * 0.075 + drama * 0.035 + onset * 0.045);
      ctx.lineWidth = dpr * (0.75 + (ribbon % 3 === 0 ? onset * 2.3 : 0));
      ctx.stroke();
    }
  }

  const playRect = $('hero-story-play')?.getBoundingClientRect();
  const centerX = playRect ? (playRect.left + playRect.width / 2 - rect.left) * dpr : width * 0.82;
  const centerY = playRect ? (playRect.top + playRect.height / 2 - rect.top) * dpr : height * 0.52;
  const startRadius = (playRect?.width || 78) * dpr * 0.56;
  const maxRadius = Math.hypot(width, height) * 0.78;

  // Every measured attack owns a complete pulse. Close attacks overlap instead
  // of snapping the previous wave back to its origin.
  events.forEach(event => {
    const strength = smoothStep(0.42, 1, event.strength);
    const maxAlpha = (0.08 + drama * 0.16) * strength;
    const ringCount = phase >= 7 && phase <= 8 ? 4 : 2;
    for (let ring = 0; ring < ringCount; ring++) {
      const delay = ring * 0.06;
      const progress = clamp(0, 1, (event.progress - delay) / Math.max(0.01, 1 - delay));
      if (progress <= 0 || progress >= 1) continue;
      const eased = 1 - (1 - progress) ** 2.4;
      const radius = startRadius + maxRadius * eased;
      const life = Math.sin(progress * Math.PI) * event.life;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.strokeStyle = rgb(ring % 2 ? palette.secondary : palette.primary, maxAlpha * life * (1 - ring * 0.12));
      ctx.lineWidth = dpr * (1.1 + strength * 3.4 - ring * 0.12);
      ctx.stroke();
    }

    if (phase >= 3) {
      const direction = event.ordinal % 2 ? 1 : -1;
      const sweepX = direction > 0
        ? -width * 0.25 + width * 1.5 * event.progress
        : width * 1.25 - width * 1.5 * event.progress;
      const band = ctx.createLinearGradient(sweepX - width * 0.18, 0, sweepX + width * 0.18, 0);
      band.addColorStop(0, 'rgba(0, 0, 0, 0)');
      band.addColorStop(0.5, rgb(palette.secondary, event.life * strength * (0.025 + drama * 0.055)));
      band.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = band;
      ctx.fillRect(0, 0, width, height);
    }
  });

  if (phase <= 2) {
    // Small chevrons read as distant birds, not confetti.
    for (let bird = 0; bird < 11; bird++) {
      const seed = seededUnit((bird + 1) * 21.7);
      const x = ((seed + audioTime * (0.004 + bird * 0.0003)) % 1.1 - 0.05) * width;
      const y = height * (0.16 + seededUnit((bird + 1) * 39.2) * 0.34);
      const size = dpr * (2.5 + (bird % 4));
      ctx.beginPath();
      ctx.moveTo(x - size, y);
      ctx.lineTo(x, y - size * 0.5);
      ctx.lineTo(x + size, y);
      ctx.strokeStyle = rgb(palette.accent, 0.08 + energy * 0.18);
      ctx.lineWidth = dpr;
      ctx.stroke();
    }
  } else if (phase === 3) {
    for (let rain = 0; rain < 34; rain++) {
      const x = seededUnit((rain + 1) * 17.4) * width;
      const fall = (seededUnit((rain + 1) * 43.8) + audioTime * (0.08 + rain % 5 * 0.006)) % 1;
      const y = fall * height;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x - dpr * 8, y + dpr * (18 + energy * 18));
      ctx.strokeStyle = rgb(palette.accent, 0.035 + energy * 0.095);
      ctx.lineWidth = dpr;
      ctx.stroke();
    }
  } else if (phase === 4) {
    // Imperfect identity rings orbit an empty center without moving the copy.
    const voidX = width * 0.32;
    const voidY = height * 0.5;
    for (let ring = 0; ring < 7; ring++) {
      const radius = dpr * (28 + ring * 24 + Math.sin(audioTime * 0.18 + ring) * 4);
      ctx.beginPath();
      ctx.ellipse(voidX, voidY, radius * 1.45, radius, audioTime * 0.015 + ring * 0.13, ring * 0.31, Math.PI * (1.35 + ring * 0.04));
      ctx.strokeStyle = rgb(ring % 2 ? palette.secondary : palette.primary, 0.055 + onset * 0.1);
      ctx.lineWidth = dpr * (0.8 + ring * 0.12);
      ctx.stroke();
    }
  } else if (phase === 5) {
    const carouselX = width * 0.5;
    const carouselY = height * 0.72;
    for (let ring = 0; ring < 5; ring++) {
      ctx.beginPath();
      ctx.ellipse(carouselX, carouselY, width * (0.12 + ring * 0.075), height * (0.035 + ring * 0.018), 0, 0, Math.PI * 2);
      ctx.strokeStyle = rgb(ring % 2 ? palette.primary : palette.secondary, 0.055 + energy * 0.08);
      ctx.lineWidth = dpr * 1.2;
      ctx.stroke();
    }
    for (let spoke = 0; spoke < 12; spoke++) {
      const x = width * (0.1 + spoke * 0.073);
      const lift = Math.sin(audioTime * 0.52 + spoke * 1.7) * height * 0.018;
      ctx.fillStyle = rgb(palette.accent, 0.04 + energy * 0.1);
      ctx.fillRect(x, height * 0.43 + lift, dpr, height * 0.28);
    }
  } else if (phase === 6) {
    for (let stripe = -5; stripe < 13; stripe++) {
      const x = ((stripe * width * 0.105 + audioTime * width * 0.015) % (width * 1.9)) - width * 0.45;
      ctx.beginPath();
      ctx.moveTo(x, height);
      ctx.lineTo(x + height * 0.55, 0);
      ctx.strokeStyle = rgb(stripe % 2 ? palette.secondary : palette.primary, 0.045 + onset * 0.08);
      ctx.lineWidth = dpr * (stripe % 3 === 0 ? 3 : 1);
      ctx.stroke();
    }
  } else if (phase >= 7 && phase <= 8) {
    const slashCount = phase === 8 ? 9 : 6;
    for (let slash = 0; slash < slashCount; slash++) {
      const angle = -0.72 + slash * 0.24;
      const length = width * (0.16 + seededUnit(slash * 9.3) * 0.24) * (0.6 + energy * 0.6);
      const x = width * (0.14 + seededUnit((slash + 1) * 22.1) * 0.72);
      const y = height * (0.18 + seededUnit((slash + 1) * 51.3) * 0.62);
      ctx.beginPath();
      ctx.moveTo(x - Math.cos(angle) * length * 0.5, y - Math.sin(angle) * length * 0.5);
      ctx.lineTo(x + Math.cos(angle) * length * 0.5, y + Math.sin(angle) * length * 0.5);
      ctx.strokeStyle = rgb(slash % 3 ? palette.primary : palette.secondary, 0.055 + onset * 0.2 + energy * 0.08);
      ctx.lineWidth = dpr * (1.3 + onset * 4.2);
      ctx.stroke();
    }
  }

  const moteCount = phase === 9 ? 12 : phase >= 7 ? 32 : 22;
  HERO_STORY_MOTES.slice(0, moteCount).forEach((mote, index) => {
    const drift = (mote.y + audioTime * mote.speed * 0.006) % 0.94;
    const x = (mote.x + Math.sin(audioTime * 0.16 + mote.phase) * 0.018) * width;
    const y = (0.03 + drift) * height;
    const twinkle = 0.5 + Math.sin(audioTime * (0.42 + mote.speed) + mote.phase) * 0.5;
    const alpha = (0.018 + energy * 0.12 + onset * 0.08) * (0.45 + twinkle * 0.55) * (phase === 9 ? 0.45 : 1);
    const size = mote.size * dpr * (0.7 + energy * 0.52);
    ctx.fillStyle = rgb(index % 3 ? palette.primary : palette.accent, alpha);
    if (mote.kind === 0) {
      ctx.fillRect(x - size * 0.5, y - dpr * 0.5, size, dpr);
      ctx.fillRect(x - dpr * 0.5, y - size * 0.5, dpr, size);
    } else {
      ctx.beginPath();
      ctx.arc(x, y, size * 0.42, 0, Math.PI * 2);
      ctx.fill();
    }
  });

  // A final vignette keeps the moving background from competing with lyrics.
  const vignette = ctx.createRadialGradient(width * 0.5, height * 0.48, width * 0.12, width * 0.5, height * 0.48, width * 0.74);
  vignette.addColorStop(0, 'rgba(0, 0, 0, 0)');
  vignette.addColorStop(1, `rgba(0, 0, 0, ${0.42 + (phase === 4 || phase === 9 ? 0.2 : 0)})`);
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, width, height);
}

// Encore Dance's 3D music video (encore-dance-mv.js), created on first use. A missing
// WebGL2, a shader failure or a lost GPU context falls back to the flat 2D stage.
let encoreMusicVideoInstance = null;
let encoreMusicVideoFailed = false;

function encoreMusicVideo() {
  if (encoreMusicVideoFailed || !window.EncoreDanceMv) return null;
  if (encoreMusicVideoInstance?.lost()) {
    encoreMusicVideoInstance = null;
    encoreMusicVideoFailed = true;
    return null;
  }
  if (!encoreMusicVideoInstance) {
    const canvas = $('encore-gl');
    try {
      encoreMusicVideoInstance = canvas ? window.EncoreDanceMv.create(canvas) : null;
    } catch (error) {
      console.warn('Encore Dance music video:', error);
      encoreMusicVideoInstance = null;
    }
    if (!encoreMusicVideoInstance) encoreMusicVideoFailed = true;
  }
  return encoreMusicVideoInstance;
}

/** The recording's timed lyric lines for the 3D video; their times are in this
 * recording's audio clock, `offset` seconds ahead of the video's clock. */
function encoreVideoLyrics(offset) {
  const config = supportedLyricTrackForSong();
  const variant = config?.variant || 'jp';
  const lines = supportedLyricsData?.variants?.[variant]?.lines || supportedLyricsData?.lines;
  if (!Array.isArray(lines) || !lines.length) return null;
  const english = variant === 'en' || config?.languageMode === 'en-only';
  return { lines, offset, language: english ? 'en' : 'jp' };
}

function drawEncoreDanceFx(levels, audioTime) {
  const canvas = $('encore-fx');
  const theater = $('encore-theater');
  if (!canvas || !theater || !encoreSceneActive) return;
  const rect = theater.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return;
  const recorded = encoreAnalysisAt(audioTime);
  const analysis = encoreAnalysisProfile();
  const canonicalTime = encoreCanonicalTime(audioTime);
  const energy = clamp(0, 1, Math.max(recorded.energy, (levels.glow || 0) * .7));
  const musicVideo = encoreMusicVideo();
  theater.classList.toggle('is-3d', !!musicVideo);
  if (musicVideo) {
    // The 3D music video; the flat stage below is the fallback without WebGL2.
    const glCanvas = $('encore-gl');
    const glDpr = adaptiveCanvasDpr(rect, 1.25);
    const glWidth = Math.max(1, Math.floor(rect.width * glDpr));
    const glHeight = Math.max(1, Math.floor(rect.height * glDpr));
    if (glCanvas.width !== glWidth || glCanvas.height !== glHeight) {
      glCanvas.width = glWidth;
      glCanvas.height = glHeight;
    }
    const audioOffset = audioTime - canonicalTime;
    let state = null;
    try {
      state = musicVideo.draw({
        time: canonicalTime,
        duration: Math.max(0, (effectiveDuration() || supportedLyricsData?.duration || 137.23) - audioOffset),
        sections: supportedLyricsData?.sections || [],
        bpm: analysis?.bpm || 132,
        beatOffset: (analysis?.beatOffset || 0) - audioOffset,
        signal: time => encoreAnalysisAt(time + audioOffset),
        lyrics: encoreVideoLyrics(audioOffset),
        reducedMotion: prefersReducedMotion(),
        width: glWidth,
        height: glHeight
      });
    } catch (error) {
      console.warn('Encore Dance music video:', error);
      encoreMusicVideoFailed = true;
      musicVideo.dispose();
      encoreMusicVideoInstance = null;
    }
    if (state) {
      for (const key of ['primary', 'secondary', 'accent']) {
        theater.style.setProperty('--encore-' + key, 'rgb(' + state.palette[key].join(', ') + ')');
      }
      theater.style.setProperty('--encore-energy', energy.toFixed(3));
      theater.style.setProperty('--encore-beat', state.pulse.toFixed(3));
      return;
    }
    if (!encoreMusicVideoFailed) return;
    theater.classList.remove('is-3d');
  }
  const dpr = adaptiveCanvasDpr(rect);
  const width = Math.max(1, Math.floor(rect.width * dpr));
  const height = Math.max(1, Math.floor(rect.height * dpr));
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }
  const ctx = canvas.getContext('2d', { alpha: false });
  const state = window.EncoreRemasterFx?.draw(ctx, width, height, {
    time: canonicalTime,
    duration: effectiveDuration() || supportedLyricsData?.duration || 137.23,
    sections: supportedLyricsData?.sections || [],
    bpm: analysis?.bpm || 132,
    beatOffset: (analysis?.beatOffset || 0) - (audioTime - canonicalTime),
    energy,
    reducedMotion: prefersReducedMotion()
  });
  if (!state) return;
  for (const key of ['primary', 'secondary', 'accent']) {
    theater.style.setProperty('--encore-' + key, 'rgb(' + state.palette[key].map(Math.round).join(', ') + ')');
  }
  theater.style.setProperty('--encore-energy', energy.toFixed(3));
  theater.style.setProperty('--encore-beat', state.pulse.toFixed(3));
}

const STORY_PALETTES = {
  waiting: { bg: [246, 238, 215], deep: [105, 35, 52], primary: [181, 67, 91], secondary: [139, 194, 220], accent: [255, 250, 235] },
  violet: { bg: [10, 6, 24], deep: [3, 2, 10], primary: [144, 91, 239], secondary: [242, 87, 202], accent: [204, 224, 255] },
  compass: { bg: [18, 61, 154], deep: [2, 7, 30], primary: [255, 174, 18], secondary: [255, 225, 84], accent: [222, 236, 255] },
  celebration: { bg: [242, 91, 7], deep: [72, 15, 10], primary: [255, 178, 15], secondary: [55, 207, 238], accent: [255, 247, 224] },
  psalm: { bg: [164, 179, 185], deep: [30, 25, 25], primary: [221, 172, 99], secondary: [139, 205, 226], accent: [248, 244, 227] },
  dusty: { bg: [157, 190, 213], deep: [36, 19, 17], primary: [242, 76, 34], secondary: [127, 202, 229], accent: [255, 239, 203] },
  'window-jp': { bg: [176, 218, 231], deep: [24, 36, 54], primary: [238, 91, 126], secondary: [112, 214, 194], accent: [247, 252, 244] },
  'window-en': { bg: [176, 218, 231], deep: [24, 36, 54], primary: [238, 91, 126], secondary: [112, 214, 194], accent: [247, 252, 244] }
};

function storyCanvasColor(color, alpha = 1) {
  return `rgba(${color[0]}, ${color[1]}, ${color[2]}, ${alpha})`;
}

function drawStorySpark(ctx, x, y, radius, color, alpha, rotation = 0) {
  if (alpha <= 0.001) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.beginPath();
  ctx.moveTo(0, -radius);
  ctx.lineTo(radius * 0.22, -radius * 0.2);
  ctx.lineTo(radius, 0);
  ctx.lineTo(radius * 0.22, radius * 0.2);
  ctx.lineTo(0, radius);
  ctx.lineTo(-radius * 0.22, radius * 0.2);
  ctx.lineTo(-radius, 0);
  ctx.lineTo(-radius * 0.22, -radius * 0.2);
  ctx.closePath();
  ctx.fillStyle = storyCanvasColor(color, alpha);
  ctx.fill();
  ctx.restore();
}

function drawStoryPulseRings(ctx, centerX, centerY, width, height, palette, audioTime, energy, onset, intensity) {
  const bpm = supportedLyricsData?.bpm || 120;
  const period = 60 / bpm;
  const beat = storyTheaterBeatAt(audioTime);
  const maxRadius = Math.hypot(width, height) * 0.52;
  for (let ageIndex = 0; ageIndex < 4; ageIndex++) {
    const age = (beat.phase + ageIndex) * period;
    const lifetime = 1.25;
    const progress = age / lifetime;
    if (progress >= 1) continue;
    const eased = 1 - (1 - progress) ** 2.5;
    const alpha = (1 - progress) ** 1.7 * (0.025 + energy * 0.09 + onset * 0.1) * intensity;
    ctx.beginPath();
    ctx.arc(centerX, centerY, 34 + maxRadius * eased, 0, Math.PI * 2);
    ctx.strokeStyle = storyCanvasColor(ageIndex % 2 ? palette.secondary : palette.primary, alpha);
    ctx.lineWidth = 1 + onset * 3.2;
    ctx.stroke();
  }
}

function drawStoryKineticPass(ctx, width, height, palette, audioTime, beat, energy, onset, intensity, direction = 1) {
  const strength = clamp(0, 1.4, intensity * (0.42 + energy * 0.38 + onset * 0.3));
  if (strength <= 0.01) return;
  const period = 60 / (supportedLyricsData?.bpm || 120);
  const diagonal = direction * 0.14;

  // Successive beats leave complete, overlapping frames. Nothing retracts,
  // so the field stays fluid even when several accents land close together.
  for (let echo = 0; echo < 5; echo++) {
    const age = (beat.phase + echo) * period;
    const progress = age / 1.45;
    if (progress >= 1) continue;
    const eased = 1 - (1 - progress) ** 2.25;
    const life = Math.sin(progress * Math.PI);
    const frameWidth = width * (0.08 + eased * 0.94);
    const frameHeight = height * (0.07 + eased * 0.82);
    ctx.save();
    ctx.translate(width * 0.5, height * 0.49);
    ctx.rotate(diagonal * (0.32 + echo * 0.08));
    ctx.strokeStyle = storyCanvasColor(echo % 2 ? palette.secondary : palette.primary, life * strength * 0.12);
    ctx.lineWidth = 0.8 + onset * 2.4;
    ctx.strokeRect(-frameWidth / 2, -frameHeight / 2, frameWidth, frameHeight);
    ctx.restore();
  }

  // Broad blurred-looking bands travel continuously across the full stage.
  // Canvas gradients provide the softness without an expensive blur filter.
  for (let lane = 0; lane < 4; lane++) {
    const travel = ((audioTime * (0.105 + lane * 0.009) + lane * 0.29) % 1.42) - 0.21;
    const x = direction > 0 ? travel * width : width - travel * width;
    const span = width * (0.045 + strength * 0.025);
    const sweep = ctx.createLinearGradient(x - span, 0, x + span, 0);
    sweep.addColorStop(0, 'rgba(255,255,255,0)');
    sweep.addColorStop(0.48, storyCanvasColor(lane % 2 ? palette.secondary : palette.accent, strength * (0.035 + beat.pulse * 0.045)));
    sweep.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.save();
    ctx.translate(x, height * 0.5);
    ctx.rotate(diagonal + (lane - 1.5) * 0.055);
    ctx.fillStyle = sweep;
    ctx.fillRect(-span, -height, span * 2, height * 2);
    ctx.restore();
  }
}

function drawCompassTheaterFx(ctx, width, height, dpr, palette, audioTime, beat, energy, onset, phase, cx, cy) {
  const horizon = height * 0.69;
  const phaseLift = [0.18, 0.34, 0.82, 0.64, 0.88, 0.92, 1, 0.58, 0.14][phase] ?? 0.3;
  const solo = phase === 5 || phase === 6;
  const guideX = width * 0.155;
  const guideY = height * 0.17;
  const dancerX = width * 0.57;
  const dancerY = horizon - height * 0.12;

  // The cover's cobalt field opens into a nearly black mirror sea. Phase three
  // deliberately splits that field into black and white before color returns.
  const cobalt = ctx.createRadialGradient(width * 0.48, height * 0.28, 0, width * 0.48, height * 0.28, width * 0.82);
  cobalt.addColorStop(0, storyCanvasColor([41, 92, 211], 0.25 + energy * 0.14));
  cobalt.addColorStop(0.55, storyCanvasColor([13, 44, 123], 0.15 + phaseLift * 0.08));
  cobalt.addColorStop(1, storyCanvasColor(palette.deep, 0.42));
  ctx.fillStyle = cobalt;
  ctx.fillRect(0, 0, width, height);

  if (phase === 3) {
    ctx.fillStyle = 'rgba(238, 241, 236, 0.085)';
    ctx.fillRect(width * 0.5, 0, width * 0.5, height);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
    ctx.fillRect(0, 0, width * 0.5, height);
    const cutX = width * (0.5 + Math.sin(audioTime * 0.22) * 0.012);
    ctx.fillStyle = `rgba(197, 35, 48, ${0.2 + onset * 0.24 + beat.pulse * 0.12})`;
    ctx.fillRect(cutX - dpr * 1.6, 0, dpr * 3.2, height);
  }

  // Sparse witnesses from the cover remain almost still, making the central
  // dancer's motion read clearly instead of competing with a particle field.
  const witnessCount = solo ? 9 : 6;
  for (let index = 0; index < witnessCount; index++) {
    const x = width * (0.07 + index * 0.105);
    const y = horizon - height * (0.025 + (index % 3) * 0.014);
    const radius = dpr * (8 + index % 4 * 2.5);
    ctx.beginPath();
    ctx.arc(x, y - radius * 1.7, radius * 0.78, 0, Math.PI * 2);
    ctx.fillStyle = storyCanvasColor([4, 9, 27], 0.34 + phaseLift * 0.16);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(x, y + radius * 0.55, radius * 1.25, radius * 2.15, 0, Math.PI, 0);
    ctx.fill();
  }

  // The guide star is the one stable landmark through every chapter.
  const starPulse = 0.72 + Math.sin(audioTime * 0.8) * 0.13 + beat.pulse * phaseLift * 0.15;
  const starGlow = ctx.createRadialGradient(guideX, guideY, 0, guideX, guideY, width * (0.055 + phaseLift * 0.025));
  starGlow.addColorStop(0, storyCanvasColor(palette.secondary, 0.24 + starPulse * 0.2));
  starGlow.addColorStop(0.28, storyCanvasColor(palette.primary, 0.11 + energy * 0.1));
  starGlow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = starGlow;
  ctx.fillRect(0, 0, width, height * 0.48);
  drawStorySpark(ctx, guideX, guideY, dpr * (5.5 + starPulse * 2.5), palette.secondary, 0.62 + phaseLift * 0.2, audioTime * 0.025);

  // Long, slow mirror bands preserve motion in quiet passages without making
  // the horizon twitch. The high-energy phases widen and brighten the wake.
  ctx.fillStyle = storyCanvasColor([1, 5, 18], phase === 8 ? 0.62 : 0.48);
  ctx.fillRect(0, horizon, width, height - horizon);
  const waveCount = solo ? 11 : 8;
  for (let wave = 0; wave < waveCount; wave++) {
    const depth = wave / Math.max(1, waveCount - 1);
    const baseY = horizon + depth * (height - horizon) * 0.84;
    const amplitude = dpr * (1.2 + energy * 4.8 + phaseLift * 2.5) * (0.4 + depth * 0.8);
    ctx.beginPath();
    for (let point = 0; point <= 56; point++) {
      const progress = point / 56;
      const x = progress * width;
      const y = baseY + Math.sin(progress * Math.PI * (3.4 + wave * 0.21) + audioTime * (0.17 + wave * 0.012)) * amplitude;
      point ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    ctx.strokeStyle = storyCanvasColor(wave % 3 ? [61, 110, 213] : palette.primary, 0.035 + energy * 0.055 + phaseLift * 0.035);
    ctx.lineWidth = dpr * (0.75 + depth * 0.8 + beat.pulse * phaseLift * 0.45);
    ctx.stroke();
  }

  const drawDancer = (x, y, scale, alpha, reflected = false) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, reflected ? -scale * 0.58 : scale);
    ctx.globalAlpha *= alpha;
    const sway = reflected ? 0 : Math.sin(audioTime * 0.48) * 0.08 + beat.pulse * phaseLift * 0.025;
    ctx.rotate(sway);
    ctx.strokeStyle = storyCanvasColor(palette.accent, reflected ? 0.22 : 0.72);
    ctx.fillStyle = storyCanvasColor([7, 14, 43], reflected ? 0.3 : 0.82);
    ctx.lineWidth = dpr * 1.35;
    ctx.beginPath(); ctx.arc(0, -dpr * 27, dpr * 7.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -dpr * 19); ctx.quadraticCurveTo(-dpr * 4, -dpr * 7, 0, dpr * 1); ctx.stroke();
    const armLift = Math.sin(audioTime * 0.62) * dpr * 3 + beat.pulse * phaseLift * dpr * 3;
    ctx.beginPath(); ctx.moveTo(-dpr * 2, -dpr * 15); ctx.quadraticCurveTo(-dpr * 14, -dpr * 10 - armLift, -dpr * 18, -dpr * 1 - armLift); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(dpr * 2, -dpr * 15); ctx.quadraticCurveTo(dpr * 13, -dpr * 11 + armLift, dpr * 17, -dpr * 3 + armLift); ctx.stroke();
    for (let petal = 0; petal < 8; petal++) {
      const angle = petal * Math.PI / 4 + Math.sin(audioTime * 0.34) * 0.05;
      ctx.save(); ctx.rotate(angle);
      ctx.fillStyle = storyCanvasColor(petal % 2 ? palette.primary : palette.secondary, reflected ? 0.22 : 0.62 + energy * 0.16);
      ctx.beginPath(); ctx.ellipse(0, dpr * 8, dpr * 4.2, dpr * 11.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    }
    ctx.restore();
  };

  // During the solos, full dancer snapshots linger behind the present pose.
  // They are time-offset silhouettes rather than continuously retracting rings.
  if (solo) {
    const echoes = phase === 6 ? 4 : 2;
    for (let echo = echoes; echo >= 1; echo--) {
      const offset = width * 0.026 * echo * (phase === 6 ? 1 : -1);
      drawDancer(dancerX - offset, dancerY + Math.sin(audioTime * 0.36 - echo) * height * 0.01, 1 + echo * 0.025, 0.07 + energy * 0.035);
    }
  }
  drawDancer(dancerX, dancerY, 1, phase === 0 ? 0.25 : 0.62 + phaseLift * 0.19);
  drawDancer(dancerX, horizon + (horizon - dancerY) * 0.52, 1, phase === 0 ? 0.08 : 0.2, true);

  // The molten-gold cord is the scene's main motion language. Its broad arcs
  // retain the cover's silhouette while audio energy controls wake and glow.
  const cordAmp = height * (0.07 + phaseLift * 0.055 + energy * 0.035);
  const cordStartX = guideX + width * 0.025;
  const cordEndX = phase === 2 ? width * 0.78 : dancerX + width * 0.035;
  const trailCount = solo ? (phase === 6 ? 5 : 3) : 2;
  for (let trail = trailCount - 1; trail >= 0; trail--) {
    const lag = trail * 0.23;
    const wave = Math.sin((audioTime - lag) * (solo ? 0.62 : 0.32));
    ctx.beginPath();
    ctx.moveTo(cordStartX, guideY + dpr * 8);
    ctx.bezierCurveTo(
      width * 0.3, height * 0.12 + wave * cordAmp,
      width * 0.34, horizon - cordAmp * (0.8 + wave * 0.2),
      cordEndX, dancerY + dpr * (phase === 2 ? 28 : -3)
    );
    const alpha = trail === 0 ? 0.32 + energy * 0.24 + beat.pulse * phaseLift * 0.13 : (0.08 + energy * 0.05) * (1 - trail / (trailCount + 1));
    ctx.strokeStyle = storyCanvasColor(trail % 2 ? palette.secondary : palette.primary, alpha);
    ctx.lineWidth = dpr * (trail === 0 ? 2.2 + energy * 2.3 + onset * 1.8 : 1.1);
    ctx.stroke();
  }

  // A bright bead travels along the cord once per beat, giving the fast rock
  // arrangement a precise pulse without flashing the entire viewport.
  const beadProgress = beat.phase;
  const beadX = cordStartX + (cordEndX - cordStartX) * beadProgress;
  const beadY = guideY + (dancerY - guideY) * beadProgress + Math.sin(beadProgress * Math.PI * 2 + audioTime * 0.32) * cordAmp;
  ctx.fillStyle = storyCanvasColor(palette.secondary, 0.3 + beat.pulse * 0.48 + energy * 0.15);
  ctx.beginPath(); ctx.arc(beadX, beadY, dpr * (1.8 + phaseLift * 1.4), 0, Math.PI * 2); ctx.fill();

  if (phase === 2) {
    // The compass is visibly below the horizon and breaks into four fragments.
    const compassX = width * 0.76;
    const compassY = horizon + height * 0.095;
    const radius = Math.min(width, height) * 0.085;
    for (let fragment = 0; fragment < 4; fragment++) {
      const start = fragment * Math.PI / 2 + audioTime * 0.025;
      ctx.beginPath(); ctx.arc(compassX, compassY, radius + fragment % 2 * dpr * 5, start, start + Math.PI * 0.34);
      ctx.strokeStyle = storyCanvasColor(fragment % 2 ? palette.accent : palette.primary, 0.32 + energy * 0.24);
      ctx.lineWidth = dpr * (1.5 + onset * 2); ctx.stroke();
    }
    ctx.beginPath(); ctx.moveTo(compassX, compassY); ctx.lineTo(compassX + Math.sin(audioTime * 0.7) * radius * 0.62, compassY + radius * 0.55);
    ctx.strokeStyle = storyCanvasColor([207, 45, 55], 0.52 + onset * 0.25); ctx.lineWidth = dpr * 2; ctx.stroke();
  }

  if (phase === 4) {
    const radius = Math.min(width, height) * 0.13;
    const needleAngle = -Math.PI / 2 + Math.sin(audioTime * 0.16) * 0.025;
    ctx.beginPath(); ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.strokeStyle = storyCanvasColor(palette.secondary, 0.18 + energy * 0.18); ctx.lineWidth = dpr * 1.4; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - Math.cos(needleAngle) * radius * 0.52, cy - Math.sin(needleAngle) * radius * 0.52); ctx.lineTo(cx + Math.cos(needleAngle) * radius * 0.82, cy + Math.sin(needleAngle) * radius * 0.82);
    ctx.strokeStyle = storyCanvasColor(palette.primary, 0.68 + beat.pulse * 0.22); ctx.lineWidth = dpr * (2.1 + onset * 1.8); ctx.stroke();
  }

  if (solo) {
    drawStoryKineticPass(ctx, width, height, palette, audioTime, beat, energy, onset, phase === 6 ? 0.96 : 0.72, phase === 6 ? 1 : -1);
    const streaks = phase === 6 ? 18 : 10;
    for (let streak = 0; streak < streaks; streak++) {
      const travel = ((audioTime * (0.07 + streak % 4 * 0.006) + seededUnit(streak * 17.4)) % 1.35) - 0.16;
      const x = travel * width;
      const y = height * (0.08 + seededUnit(streak * 47.1) * 0.74);
      const length = width * (0.035 + energy * 0.055 + streak % 3 * 0.012);
      ctx.beginPath(); ctx.moveTo(x - length, y + length * 0.12); ctx.lineTo(x, y);
      ctx.strokeStyle = storyCanvasColor(streak % 4 ? palette.primary : [218, 75, 137], 0.04 + energy * 0.1 + beat.pulse * 0.07);
      ctx.lineWidth = dpr * (0.8 + onset * 2); ctx.stroke();
    }
  }

  if (phase === 7) {
    // Four independent tide walls follow the four isolated vocal calls. Each
    // wave completes even when the next arrives, so the coda can overlap cleanly.
    const calls = [196.6, 201.44, 206.56, 212.06];
    calls.forEach((start, index) => {
      const age = audioTime - start;
      if (age < 0 || age > 6.4) return;
      const progress = age / 6.4;
      const life = Math.sin(progress * Math.PI);
      const tideY = horizon - height * 0.28 * life + index * dpr * 3;
      ctx.beginPath();
      for (let point = 0; point <= 48; point++) {
        const x = point / 48 * width;
        const y = tideY + Math.sin(point * 0.58 + age * 1.1) * dpr * (3 + life * 7);
        point ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      }
      ctx.strokeStyle = storyCanvasColor(index % 2 ? palette.accent : palette.secondary, life * (0.18 + energy * 0.18));
      ctx.lineWidth = dpr * (1.2 + life * 3.2); ctx.stroke();
    });
  }

  if (phase === 8) {
    const still = ctx.createLinearGradient(0, horizon, 0, height);
    still.addColorStop(0, storyCanvasColor(palette.secondary, 0.08));
    still.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = still; ctx.fillRect(0, horizon, width, height - horizon);
  }
}

function drawCelebrationTheaterFx(ctx, width, height, dpr, palette, audioTime, beat, energy, onset, phase, isPeakPhase) {
  const sphereX = width * 0.55;
  const sphereY = height * 0.34;
  const sphereRadius = Math.min(width, height) * (0.105 + energy * 0.012);
  const horizon = height * 0.72;
  const lift = [0.22, 0.42, 0.92, 0.76, 0.4, 0.56, 0.98, 0.82, 1][phase] ?? 0.35;
  const chorus = phase === 2 || phase === 6 || phase === 8;

  // The official cover's orange field becomes a physical room whose walls
  // open wider during each refrain. Cyan is reserved for mirrored light.
  const room = ctx.createRadialGradient(sphereX, sphereY, sphereRadius * 0.2, sphereX, sphereY, width * 0.78);
  room.addColorStop(0, storyCanvasColor([255, 179, 31], 0.18 + energy * 0.13 + beat.pulse * lift * 0.08));
  room.addColorStop(0.42, storyCanvasColor([235, 71, 5], 0.12 + lift * 0.08));
  room.addColorStop(1, storyCanvasColor([64, 8, 15], 0.44));
  ctx.fillStyle = room; ctx.fillRect(0, 0, width, height);

  // Beat-locked wall panels create hyperpop lateral motion without moving text.
  const panelCount = chorus ? 10 : 6;
  for (let panel = 0; panel < panelCount; panel++) {
    const lane = panel / Math.max(1, panelCount - 1);
    const x = lane * width + Math.sin(audioTime * 0.18 + panel) * width * 0.012;
    const panelWidth = width * (0.025 + beat.pulse * lift * 0.018);
    const gradient = ctx.createLinearGradient(x - panelWidth, 0, x + panelWidth, 0);
    gradient.addColorStop(0, 'rgba(255,255,255,0)');
    gradient.addColorStop(0.5, storyCanvasColor(panel % 3 ? palette.primary : palette.secondary, 0.018 + lift * 0.035 + beat.pulse * lift * 0.05));
    gradient.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(x - panelWidth, 0, panelWidth * 2, height);
  }

  // Perspective floor lines make the chorus feel like the room physically
  // expands rather than merely becoming brighter.
  ctx.fillStyle = storyCanvasColor([45, 7, 13], 0.34);
  ctx.fillRect(0, horizon, width, height - horizon);
  const vanishingX = sphereX;
  for (let ray = 0; ray < (chorus ? 18 : 10); ray++) {
    const targetX = ray / Math.max(1, (chorus ? 17 : 9)) * width;
    ctx.beginPath(); ctx.moveTo(vanishingX, horizon); ctx.lineTo(targetX, height);
    ctx.strokeStyle = storyCanvasColor(ray % 3 ? palette.primary : palette.secondary, 0.04 + energy * 0.055 + beat.pulse * lift * 0.05);
    ctx.lineWidth = dpr * (0.7 + onset * 0.8); ctx.stroke();
  }
  for (let row = 0; row < 7; row++) {
    const progress = row / 6;
    const y = horizon + (height - horizon) * progress ** 1.8;
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y);
    ctx.strokeStyle = storyCanvasColor(row % 2 ? palette.primary : palette.secondary, 0.025 + energy * 0.04 + beat.pulse * lift * 0.04);
    ctx.lineWidth = dpr; ctx.stroke();
  }

  // The hanging chain is intentionally still; it anchors all the faster motion.
  ctx.beginPath(); ctx.moveTo(sphereX, 0); ctx.lineTo(sphereX, sphereY - sphereRadius);
  ctx.strokeStyle = storyCanvasColor(palette.accent, 0.28); ctx.lineWidth = dpr * 1.2; ctx.stroke();
  for (let link = 0; link < 12; link++) {
    const y = (sphereY - sphereRadius) * link / 12;
    ctx.beginPath(); ctx.ellipse(sphereX, y, dpr * 2.2, dpr * 4, 0, 0, Math.PI * 2);
    ctx.strokeStyle = storyCanvasColor(link % 2 ? palette.accent : palette.secondary, 0.22 + energy * 0.08); ctx.lineWidth = dpr * 0.8; ctx.stroke();
  }

  const sphereGlow = ctx.createRadialGradient(sphereX, sphereY, sphereRadius * 0.18, sphereX, sphereY, sphereRadius * 2.6);
  sphereGlow.addColorStop(0, storyCanvasColor(palette.accent, 0.2 + energy * 0.16));
  sphereGlow.addColorStop(0.32, storyCanvasColor(palette.secondary, 0.12 + beat.pulse * lift * 0.12));
  sphereGlow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = sphereGlow; ctx.fillRect(sphereX - sphereRadius * 3, sphereY - sphereRadius * 3, sphereRadius * 6, sphereRadius * 6);

  // Mirror-ball facets rotate inside a fixed silhouette. A white starburst
  // lands on the beat, matching the single hard flare in the artwork.
  ctx.save();
  ctx.beginPath(); ctx.arc(sphereX, sphereY, sphereRadius, 0, Math.PI * 2); ctx.clip();
  const ball = ctx.createLinearGradient(sphereX - sphereRadius, sphereY - sphereRadius, sphereX + sphereRadius, sphereY + sphereRadius);
  ball.addColorStop(0, storyCanvasColor([212, 247, 255], 0.96));
  ball.addColorStop(0.42, storyCanvasColor([36, 191, 229], 0.92));
  ball.addColorStop(1, storyCanvasColor([8, 83, 151], 0.96));
  ctx.fillStyle = ball; ctx.fillRect(sphereX - sphereRadius, sphereY - sphereRadius, sphereRadius * 2, sphereRadius * 2);
  for (let latitude = -4; latitude <= 4; latitude++) {
    const y = sphereY + latitude * sphereRadius / 5 + Math.sin(audioTime * 0.35 + latitude) * dpr;
    ctx.beginPath(); ctx.ellipse(sphereX, y, sphereRadius * Math.sqrt(Math.max(0.08, 1 - (latitude / 5) ** 2)), sphereRadius * 0.11, 0, 0, Math.PI * 2);
    ctx.strokeStyle = storyCanvasColor(latitude % 2 ? palette.accent : palette.secondary, 0.16 + energy * 0.11); ctx.lineWidth = dpr; ctx.stroke();
  }
  for (let longitude = 0; longitude < 9; longitude++) {
    const angle = longitude * Math.PI / 9 + audioTime * 0.05;
    ctx.beginPath(); ctx.ellipse(sphereX, sphereY, sphereRadius * Math.abs(Math.cos(angle)), sphereRadius, angle * 0.08, 0, Math.PI * 2);
    ctx.strokeStyle = storyCanvasColor(longitude % 3 ? palette.accent : palette.primary, 0.12 + onset * 0.1); ctx.lineWidth = dpr * 0.8; ctx.stroke();
  }
  ctx.restore();
  ctx.beginPath(); ctx.arc(sphereX, sphereY, sphereRadius, 0, Math.PI * 2);
  ctx.strokeStyle = storyCanvasColor(palette.accent, 0.5 + beat.pulse * 0.24); ctx.lineWidth = dpr * (1.4 + onset * 2); ctx.stroke();

  const flare = 0.35 + beat.pulse * lift * 0.65 + onset * 0.25;
  for (let arm = 0; arm < 8; arm++) {
    const angle = arm * Math.PI / 4;
    const length = sphereRadius * (0.45 + flare * (arm % 2 ? 0.75 : 1.45));
    ctx.beginPath(); ctx.moveTo(sphereX + sphereRadius * 0.48, sphereY - sphereRadius * 0.42);
    ctx.lineTo(sphereX + sphereRadius * 0.48 + Math.cos(angle) * length, sphereY - sphereRadius * 0.42 + Math.sin(angle) * length);
    ctx.strokeStyle = storyCanvasColor(arm % 2 ? palette.secondary : palette.accent, 0.08 + flare * 0.24);
    ctx.lineWidth = dpr * (arm % 2 ? 0.8 : 1.6); ctx.stroke();
  }

  // Complete outbound beat rings can overlap; none contract back into the ball.
  const period = 60 / (supportedLyricsData?.bpm || 122.03);
  for (let echo = 0; echo < 5; echo++) {
    const age = (beat.phase + echo) * period;
    const progress = age / 1.55;
    if (progress >= 1) continue;
    const eased = 1 - (1 - progress) ** 2.1;
    const life = Math.sin(progress * Math.PI);
    ctx.beginPath(); ctx.arc(sphereX, sphereY, sphereRadius + eased * Math.min(width, height) * (0.3 + chorus * 0.15), 0, Math.PI * 2);
    ctx.strokeStyle = storyCanvasColor(echo % 2 ? palette.secondary : palette.primary, life * (0.05 + energy * 0.09 + lift * 0.08));
    ctx.lineWidth = dpr * (0.9 + onset * 2.1 + beat.pulse * lift); ctx.stroke();
  }

  // Creation symbols orbit in the opening and return as Biblical texture in
  // the finales: sun, moon, sea, bird, cross, and three unified circles.
  const symbols = 6;
  for (let symbol = 0; symbol < symbols; symbol++) {
    const angle = audioTime * (0.08 + symbol * 0.006) + symbol * Math.PI * 2 / symbols;
    const orbitX = sphereX + Math.cos(angle) * width * (0.2 + chorus * 0.06);
    const orbitY = sphereY + Math.sin(angle) * height * (0.17 + chorus * 0.04);
    const alpha = 0.08 + energy * 0.12 + (phase === 0 || phase >= 6 ? 0.12 : 0.02) + beat.pulse * lift * 0.08;
    ctx.strokeStyle = storyCanvasColor(symbol % 2 ? palette.accent : palette.secondary, alpha);
    ctx.lineWidth = dpr * (1.1 + onset * 1.2);
    if (symbol === 0 || symbol === 1) {
      ctx.beginPath(); ctx.arc(orbitX, orbitY, dpr * (symbol ? 5 : 7), symbol ? -Math.PI * 0.7 : 0, Math.PI * 2); ctx.stroke();
    } else if (symbol === 2) {
      ctx.beginPath(); ctx.moveTo(orbitX - dpr * 8, orbitY); ctx.quadraticCurveTo(orbitX - dpr * 4, orbitY - dpr * 5, orbitX, orbitY); ctx.quadraticCurveTo(orbitX + dpr * 4, orbitY + dpr * 5, orbitX + dpr * 8, orbitY); ctx.stroke();
    } else if (symbol === 3) {
      ctx.beginPath(); ctx.moveTo(orbitX - dpr * 7, orbitY + dpr * 2); ctx.quadraticCurveTo(orbitX - dpr * 3, orbitY - dpr * 5, orbitX, orbitY); ctx.quadraticCurveTo(orbitX + dpr * 3, orbitY - dpr * 5, orbitX + dpr * 7, orbitY + dpr * 2); ctx.stroke();
    } else if (symbol === 4) {
      ctx.beginPath(); ctx.moveTo(orbitX, orbitY - dpr * 9); ctx.lineTo(orbitX, orbitY + dpr * 9); ctx.moveTo(orbitX - dpr * 6, orbitY - dpr * 2); ctx.lineTo(orbitX + dpr * 6, orbitY - dpr * 2); ctx.stroke();
    } else {
      for (let circle = 0; circle < 3; circle++) {
        const a = circle * Math.PI * 2 / 3 - Math.PI / 2;
        ctx.beginPath(); ctx.arc(orbitX + Math.cos(a) * dpr * 5, orbitY + Math.sin(a) * dpr * 5, dpr * 5, 0, Math.PI * 2); ctx.stroke();
      }
    }
  }

  if (phase === 3 || phase === 7) {
    const crowd = phase === 7 ? 18 : 10;
    for (let person = 0; person < crowd; person++) {
      const x = width * (0.04 + person / Math.max(1, crowd - 1) * 0.92);
      const jump = Math.sin(beat.phase * Math.PI) * height * (0.012 + (person % 4) * 0.003);
      const y = horizon - jump;
      ctx.beginPath(); ctx.arc(x, y - dpr * 7, dpr * 3.2, 0, Math.PI * 2);
      ctx.fillStyle = storyCanvasColor([36, 7, 18], 0.45); ctx.fill();
      ctx.beginPath(); ctx.moveTo(x, y - dpr * 3); ctx.lineTo(x, y + dpr * 12); ctx.moveTo(x, y); ctx.lineTo(x - dpr * 7, y - dpr * (5 + beat.pulse * 5)); ctx.moveTo(x, y); ctx.lineTo(x + dpr * 7, y - dpr * (5 + beat.pulse * 5));
      ctx.strokeStyle = storyCanvasColor(person % 3 ? palette.accent : palette.secondary, 0.11 + energy * 0.13 + beat.pulse * 0.12); ctx.lineWidth = dpr * 1.4; ctx.stroke();
    }
  }

  if (isPeakPhase) {
    drawStoryKineticPass(ctx, width, height, palette, audioTime, beat, energy, onset, chorus ? 1.05 : 0.68, phase % 2 ? -1 : 1);
    const shards = chorus ? 28 : 15;
    for (let shard = 0; shard < shards; shard++) {
      const angle = seededUnit(shard * 13.7) * Math.PI * 2 + audioTime * (0.04 + shard % 5 * 0.004);
      const distance = sphereRadius * 1.2 + seededUnit(shard * 41.2) * Math.min(width, height) * 0.36;
      const x = sphereX + Math.cos(angle) * distance;
      const y = sphereY + Math.sin(angle) * distance * 0.72;
      ctx.save(); ctx.translate(x, y); ctx.rotate(angle + beat.pulse * 0.12);
      ctx.fillStyle = storyCanvasColor(shard % 3 ? palette.secondary : palette.accent, 0.04 + energy * 0.12 + beat.pulse * lift * 0.1);
      ctx.fillRect(-dpr * 3, -dpr, dpr * (6 + shard % 4 * 2), dpr * 2); ctx.restore();
    }
  }
}

function drawPsalmTheaterFx(ctx, width, height, dpr, palette, audioTime, beat, energy, onset, phase, isPeakPhase) {
  const horizon = height * 0.72;
  const centerX = width * 0.52;
  const liftByPhase = [0.25, 0.34, 0.7, 0.92, 0.48, 0.9, 1, 0.82, 1, 0.24];
  const lift = liftByPhase[phase] ?? 0.34;
  const praise = isPeakPhase ? 1 : 0.22;

  // Keep the cover-art field steady while the firmament becomes the stage.
  const sky = ctx.createLinearGradient(0, 0, 0, horizon);
  sky.addColorStop(0, storyCanvasColor([181, 198, 204], 0.98));
  sky.addColorStop(0.52, storyCanvasColor([145, 169, 180], 0.96));
  sky.addColorStop(1, storyCanvasColor([218, 174, 116], 0.86));
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, horizon);

  const glow = ctx.createRadialGradient(centerX, horizon * 0.9, 0, centerX, horizon * 0.9, width * 0.68);
  glow.addColorStop(0, storyCanvasColor(palette.primary, 0.12 + energy * 0.11 + beat.pulse * lift * 0.1));
  glow.addColorStop(0.48, storyCanvasColor(palette.secondary, 0.04 + praise * 0.045));
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = storyCanvasColor([63, 76, 77], 0.66);
  ctx.beginPath();
  ctx.moveTo(0, horizon * 0.89);
  for (let ridge = 0; ridge <= 16; ridge++) {
    ctx.lineTo(ridge / 16 * width, horizon * (0.87 + seededUnit(ridge * 31.7) * 0.08));
  }
  ctx.lineTo(width, horizon);
  ctx.lineTo(0, horizon);
  ctx.closePath();
  ctx.fill();

  const field = ctx.createLinearGradient(0, horizon, 0, height);
  field.addColorStop(0, storyCanvasColor([109, 91, 65], 0.98));
  field.addColorStop(1, storyCanvasColor([31, 26, 24], 1));
  ctx.fillStyle = field;
  ctx.fillRect(0, horizon, width, height - horizon);
  for (let row = 0; row < 6; row++) {
    const depth = row / 5;
    const y = horizon + (height - horizon) * depth ** 1.65;
    ctx.beginPath();
    for (let blade = 0; blade <= 28; blade++) {
      const x = blade / 28 * width + Math.sin(blade * 1.31 + audioTime * 0.12 + row) * dpr * (1 + depth * 3);
      blade ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    ctx.strokeStyle = storyCanvasColor(row % 3 ? palette.primary : palette.secondary, 0.025 + depth * 0.045 + energy * 0.035);
    ctx.lineWidth = dpr * (0.6 + depth * 0.8);
    ctx.stroke();
  }

  // A celestial chart keeps the verses visually alive. These threads behave
  // like Compass's navigational lines, but remain rooted in creation imagery:
  // horizon-to-heaven paths, orbital measures, and flowing firmament bands.
  const firmamentCount = isPeakPhase ? 13 : 8;
  for (let thread = 0; thread < firmamentCount; thread++) {
    const startX = width * ((thread + 0.5) / firmamentCount);
    const destinationX = centerX + (thread - (firmamentCount - 1) / 2) * width * 0.018;
    const sway = Math.sin(audioTime * (0.16 + thread * 0.007) + thread) * width * (0.012 + praise * 0.014);
    ctx.beginPath();
    ctx.moveTo(startX, 0);
    ctx.bezierCurveTo(
      startX + sway, height * 0.25,
      destinationX - sway * 0.45, height * 0.52,
      destinationX, horizon
    );
    ctx.strokeStyle = storyCanvasColor(thread % 4 ? palette.secondary : palette.primary, 0.026 + energy * 0.055 + praise * 0.06 + beat.pulse * praise * 0.045);
    ctx.lineWidth = dpr * (0.65 + (thread % 4 === 0 ? onset * 2.2 : 0));
    ctx.stroke();
  }

  const heavenWaveCount = isPeakPhase ? 9 : 5;
  for (let wave = 0; wave < heavenWaveCount; wave++) {
    const baseY = height * (0.12 + wave * 0.075);
    ctx.beginPath();
    for (let point = 0; point <= 44; point++) {
      const progress = point / 44;
      const x = progress * width;
      const y = baseY
        + Math.sin(progress * Math.PI * (2.2 + wave * 0.17) + audioTime * (0.5 + wave * 0.035)) * height * (0.013 + praise * 0.024 + energy * 0.012)
        + Math.sin(progress * Math.PI * 7 - audioTime * 0.21) * height * 0.004;
      point ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    ctx.strokeStyle = storyCanvasColor(wave % 3 ? palette.accent : palette.primary, 0.035 + energy * 0.07 + praise * 0.075 + beat.pulse * praise * 0.06);
    ctx.lineWidth = dpr * (0.75 + (wave % 3 === 0 ? onset * 2.4 : 0));
    ctx.stroke();
  }

  const chartX = width * 0.86;
  const chartY = height * 0.37;
  const chartRadius = Math.min(width, height) * (0.075 + praise * 0.012);
  ctx.save();
  ctx.translate(chartX, chartY);
  ctx.rotate(audioTime * 0.018);
  for (let orbit = 0; orbit < 4; orbit++) {
    ctx.beginPath();
    ctx.ellipse(0, 0, chartRadius * (0.55 + orbit * 0.3), chartRadius * (0.28 + orbit * 0.18), orbit * 0.36, 0, Math.PI * 2);
    ctx.strokeStyle = storyCanvasColor(orbit % 2 ? palette.secondary : palette.primary, 0.055 + energy * 0.065 + praise * 0.065 + beat.pulse * praise * 0.07);
    ctx.lineWidth = dpr * (0.7 + (orbit === 0 ? onset * 1.7 : 0));
    ctx.stroke();
  }
  ctx.restore();

  // Each 120 BPM vault completes its outward journey; several can overlap.
  const period = 60 / (supportedLyricsData?.bpm || 120.045);
  for (let echo = 0; echo < 5; echo++) {
    const progress = ((beat.phase + echo) * period) / 1.65;
    if (progress >= 1) continue;
    const eased = 1 - (1 - progress) ** 2.2;
    const life = Math.sin(progress * Math.PI);
    const radius = Math.min(width, height) * (0.1 + eased * (0.62 + praise * 0.18));
    ctx.beginPath();
    ctx.arc(centerX, horizon, radius, Math.PI, Math.PI * 2);
    ctx.strokeStyle = storyCanvasColor(echo % 2 ? palette.secondary : palette.primary, life * (0.045 + energy * 0.08 + praise * 0.085));
    ctx.lineWidth = dpr * (0.9 + onset * 2.2 + beat.pulse * praise * 0.8);
    ctx.stroke();
  }

  // Sun, moon, and stars directly answer the creation language in the lyric.
  const moonX = width * 0.78;
  const moonY = height * 0.18;
  const moonRadius = Math.min(width, height) * 0.045;
  ctx.beginPath();
  ctx.arc(moonX, moonY, moonRadius, -Math.PI * 0.7, Math.PI * 0.72);
  ctx.strokeStyle = storyCanvasColor(palette.accent, 0.42 + energy * 0.22 + beat.pulse * praise * 0.16);
  ctx.lineWidth = dpr * (1.5 + onset * 1.6);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(width * 0.2, height * 0.22, moonRadius * 0.62, 0, Math.PI * 2);
  ctx.strokeStyle = storyCanvasColor(palette.primary, 0.18 + energy * 0.14);
  ctx.lineWidth = dpr * 1.1;
  ctx.stroke();

  const starCount = isPeakPhase ? 58 : 31;
  const starPoints = [];
  for (let index = 0; index < starCount; index++) {
    const x = seededUnit(index * 18.9) * width;
    const y = height * (0.07 + seededUnit(index * 53.2) * 0.49);
    const twinkle = 0.5 + Math.sin(audioTime * (0.34 + index % 6 * 0.035) + index) * 0.5;
    starPoints.push([x, y]);
    drawStorySpark(ctx, x, y, dpr * (1 + index % 3 + beat.pulse * praise), index % 5 ? palette.accent : palette.secondary, 0.07 + twinkle * (0.1 + energy * 0.16) + beat.pulse * praise * 0.06, index * 0.3);
  }
  for (let link = 0; link < (isPeakPhase ? 16 : 5); link++) {
    const a = starPoints[(link * 3) % starPoints.length];
    const b = starPoints[(link * 3 + 7) % starPoints.length];
    ctx.beginPath();
    ctx.moveTo(a[0], a[1]);
    ctx.lineTo(b[0], b[1]);
    ctx.strokeStyle = storyCanvasColor(link % 2 ? palette.secondary : palette.primary, 0.025 + energy * 0.05 + beat.pulse * praise * 0.055);
    ctx.lineWidth = dpr * 0.8;
    ctx.stroke();
  }

  // A crown of glory materializes only during praise sections.
  if (isPeakPhase) {
    const crownY = height * 0.24;
    ctx.beginPath();
    ctx.moveTo(centerX - width * 0.08, crownY + height * 0.035);
    ctx.lineTo(centerX - width * 0.055, crownY);
    ctx.lineTo(centerX, crownY + height * 0.025);
    ctx.lineTo(centerX + width * 0.055, crownY);
    ctx.lineTo(centerX + width * 0.08, crownY + height * 0.035);
    ctx.strokeStyle = storyCanvasColor(palette.primary, 0.13 + energy * 0.19 + beat.pulse * 0.17);
    ctx.lineWidth = dpr * (1.2 + onset * 2);
    ctx.stroke();
  }

  // Human scale remains small like the cover. Psalm 8:2 adds two children.
  const drawWitness = (x, y, scale, armsRaised, alpha) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.strokeStyle = storyCanvasColor([17, 18, 20], alpha);
    ctx.fillStyle = storyCanvasColor([17, 18, 20], alpha);
    ctx.lineWidth = dpr * 2;
    ctx.beginPath();
    ctx.arc(0, -dpr * 24, dpr * 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(0, -dpr * 18); ctx.lineTo(0, dpr * 6);
    ctx.moveTo(0, dpr * 6); ctx.lineTo(-dpr * 6, dpr * 22);
    ctx.moveTo(0, dpr * 6); ctx.lineTo(dpr * 6, dpr * 22);
    if (armsRaised) {
      const rise = dpr * (12 + beat.pulse * praise * 3);
      ctx.moveTo(0, -dpr * 12); ctx.lineTo(-dpr * 10, -rise);
      ctx.moveTo(0, -dpr * 12); ctx.lineTo(dpr * 10, -rise);
    } else {
      ctx.moveTo(0, -dpr * 12); ctx.lineTo(-dpr * 7, dpr);
      ctx.moveTo(0, -dpr * 12); ctx.lineTo(dpr * 7, dpr);
    }
    ctx.stroke();
    ctx.restore();
  };
  drawWitness(centerX, horizon + height * 0.09, 1.05, phase >= 2, 0.92);
  if (phase === 4) {
    drawWitness(centerX - width * 0.045, horizon + height * 0.095, 0.66, true, 0.76);
    drawWitness(centerX + width * 0.045, horizon + height * 0.095, 0.58, true, 0.76);
  }

  // Praise adds lateral shutters, comet trails, and a beat-bright cross.
  if (isPeakPhase) {
    drawStoryKineticPass(ctx, width, height, palette, audioTime, beat, energy, onset, phase === 8 ? 1.12 : 0.82, phase % 2 ? 1 : -1);
    for (let shutter = 0; shutter < (phase === 8 ? 14 : 9); shutter++) {
      const side = shutter % 2 ? 1 : -1;
      const y = height * (0.1 + seededUnit(shutter * 24.2) * 0.55);
      const length = width * (0.035 + energy * 0.045 + shutter % 3 * 0.015);
      const x = side > 0 ? width : 0;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x - side * length * (0.7 + beat.pulse * 0.55), y + side * length * 0.08);
      ctx.strokeStyle = storyCanvasColor(shutter % 3 ? palette.secondary : palette.primary, 0.05 + energy * 0.1 + beat.pulse * 0.08);
      ctx.lineWidth = dpr * (0.8 + onset * 2.2);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(centerX, horizon - height * 0.13);
    ctx.lineTo(centerX, horizon - height * 0.035);
    ctx.moveTo(centerX - width * 0.025, horizon - height * 0.095);
    ctx.lineTo(centerX + width * 0.025, horizon - height * 0.095);
    ctx.strokeStyle = storyCanvasColor(palette.accent, 0.1 + energy * 0.16 + beat.pulse * 0.2);
    ctx.lineWidth = dpr * (1.3 + onset * 2.8);
    ctx.shadowColor = storyCanvasColor(palette.primary, 0.28);
    ctx.shadowBlur = dpr * (5 + beat.pulse * 12);
    ctx.stroke();
    ctx.shadowBlur = 0;
  }
}

function drawDustyTheaterFx(ctx, width, height, dpr, palette, audioTime, beat, energy, onset, phase, isPeakPhase) {
  const horizon = height * 0.69;
  const spineX = width * 0.53;
  const chorus = isPeakPhase ? 1 : 0;
  const chapterLift = [0.2, 0.32, 0.42, 0.96, 0.25, 0.54, 1, 0.38, 0.58, 1, 0.18][phase] ?? 0.3;

  // Mt. Zion's powder-blue sky and rust canyon replace the old chapel scene.
  const sky = ctx.createLinearGradient(0, 0, 0, horizon);
  sky.addColorStop(0, storyCanvasColor([177, 210, 231], 1));
  sky.addColorStop(0.58, storyCanvasColor([142, 186, 215], 0.98));
  sky.addColorStop(1, storyCanvasColor([237, 192, 137], 0.9));
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, horizon);

  // The cover's huge orange letterforms become modular stage slabs. Their
  // openings widen on the chorus beat without putting decorative text onscreen.
  const slabGap = width * (0.018 + chorus * (0.02 + beat.pulse * 0.018));
  const slabHeight = height * (0.075 + chorus * 0.025);
  for (let slab = 0; slab < 5; slab++) {
    const x = width * (0.018 + slab * 0.205) + (slab - 2) * slabGap;
    const slabWidth = width * (slab === 2 ? 0.17 : 0.185);
    ctx.fillStyle = storyCanvasColor(palette.primary, 0.63 + energy * 0.16 + beat.pulse * chorus * 0.12);
    ctx.fillRect(x, height * 0.025 + (slab % 2) * height * 0.012, slabWidth, slabHeight);
    ctx.fillStyle = storyCanvasColor(palette.accent, 0.055 + onset * 0.06);
    ctx.fillRect(x + dpr * 4, height * 0.03 + (slab % 2) * height * 0.012, slabWidth - dpr * 8, dpr * 1.2);
  }

  const canyonOpen = width * (0.035 + chorus * (0.045 + beat.pulse * 0.018));
  const drawCliff = (side, color, depth) => {
    const edgeX = spineX + side * canyonOpen;
    ctx.beginPath();
    ctx.moveTo(side < 0 ? 0 : width, horizon);
    ctx.lineTo(side < 0 ? 0 : width, height * 0.34);
    for (let point = 0; point <= 11; point++) {
      const progress = point / 11;
      const x = side < 0
        ? edgeX * (1 - progress) + width * 0.02 * progress
        : edgeX + (width - edgeX) * progress;
      const peak = Math.sin(progress * Math.PI) * height * (0.26 + depth * 0.04);
      const notch = seededUnit((point + 1) * (side < 0 ? 19.3 : 27.1)) * height * 0.06;
      ctx.lineTo(x, horizon - peak + notch);
    }
    ctx.closePath();
    ctx.fillStyle = storyCanvasColor(color, 0.9 - depth * 0.16);
    ctx.fill();
  };
  drawCliff(-1, [116, 55, 38], 0);
  drawCliff(1, [92, 44, 35], 0.18);

  // Contour lines make the rock behave like a fast graphic equalizer while
  // remaining anchored to the canyon silhouette.
  for (let contour = 0; contour < 10; contour++) {
    const y = horizon - height * (0.035 + contour * 0.028);
    const spread = width * (0.12 + contour * 0.032 + chorus * beat.pulse * 0.012);
    ctx.beginPath();
    ctx.moveTo(spineX - canyonOpen - spread, y);
    ctx.quadraticCurveTo(spineX - spread * 0.38, y - height * 0.035, spineX - canyonOpen, y + height * 0.018);
    ctx.moveTo(spineX + canyonOpen + spread, y);
    ctx.quadraticCurveTo(spineX + spread * 0.38, y - height * 0.035, spineX + canyonOpen, y + height * 0.018);
    ctx.strokeStyle = storyCanvasColor(contour % 3 ? palette.primary : palette.accent, 0.035 + energy * 0.055 + chorus * beat.pulse * 0.045);
    ctx.lineWidth = dpr * (0.7 + onset * 0.9);
    ctx.stroke();
  }

  const ground = ctx.createLinearGradient(0, horizon, 0, height);
  ground.addColorStop(0, storyCanvasColor([91, 65, 43], 0.96));
  ground.addColorStop(1, storyCanvasColor([29, 18, 17], 1));
  ctx.fillStyle = ground;
  ctx.fillRect(0, horizon, width, height - horizon);

  // A luminous open Bible is the vanishing point. Its pages spread farther in
  // refrains, turning the canyon walls themselves into an opened book.
  const bookY = horizon + height * 0.09;
  const bookWidth = width * (0.13 + chorus * 0.035);
  const bookHeight = height * 0.075;
  const pageLift = height * (0.012 + beat.pulse * chapterLift * 0.018);
  ctx.beginPath();
  ctx.moveTo(spineX, bookY + pageLift);
  ctx.quadraticCurveTo(spineX - bookWidth * 0.45, bookY - bookHeight - pageLift, spineX - bookWidth, bookY - bookHeight * 0.56);
  ctx.lineTo(spineX - bookWidth, bookY + bookHeight * 0.25);
  ctx.quadraticCurveTo(spineX - bookWidth * 0.45, bookY - bookHeight * 0.2, spineX, bookY + bookHeight * 0.2);
  ctx.quadraticCurveTo(spineX + bookWidth * 0.45, bookY - bookHeight * 0.2, spineX + bookWidth, bookY + bookHeight * 0.25);
  ctx.lineTo(spineX + bookWidth, bookY - bookHeight * 0.56);
  ctx.quadraticCurveTo(spineX + bookWidth * 0.45, bookY - bookHeight - pageLift, spineX, bookY + pageLift);
  ctx.closePath();
  const pageGlow = ctx.createLinearGradient(spineX - bookWidth, bookY, spineX + bookWidth, bookY);
  pageGlow.addColorStop(0, storyCanvasColor(palette.primary, 0.34 + energy * 0.16));
  pageGlow.addColorStop(0.5, storyCanvasColor(palette.accent, 0.84 + beat.pulse * chapterLift * 0.12));
  pageGlow.addColorStop(1, storyCanvasColor(palette.secondary, 0.32 + energy * 0.14));
  ctx.fillStyle = pageGlow;
  ctx.fill();
  ctx.strokeStyle = storyCanvasColor(palette.accent, 0.42 + onset * 0.24);
  ctx.lineWidth = dpr * (1.1 + onset * 1.5);
  ctx.stroke();
  ctx.beginPath(); ctx.moveTo(spineX, bookY - bookHeight * 0.72); ctx.lineTo(spineX, bookY + bookHeight * 0.18);
  ctx.strokeStyle = storyCanvasColor([64, 33, 26], 0.48); ctx.lineWidth = dpr; ctx.stroke();

  // The narrow way and lamp are specific to the corrected verse lyric.
  ctx.beginPath();
  ctx.moveTo(spineX - dpr * 3, bookY + bookHeight * 0.2);
  ctx.lineTo(spineX - width * 0.035, height);
  ctx.moveTo(spineX + dpr * 3, bookY + bookHeight * 0.2);
  ctx.lineTo(spineX + width * 0.035, height);
  ctx.strokeStyle = storyCanvasColor(palette.accent, 0.1 + energy * 0.12 + chapterLift * 0.08);
  ctx.lineWidth = dpr * (1.1 + beat.pulse * chapterLift);
  ctx.stroke();
  if (phase === 5 || phase === 8) {
    const lampX = spineX - width * 0.11;
    const lampY = horizon + height * 0.055;
    ctx.beginPath(); ctx.moveTo(lampX, lampY - dpr * 8); ctx.lineTo(lampX, lampY + dpr * 8); ctx.lineTo(lampX - dpr * 5, lampY + dpr * 13); ctx.lineTo(lampX + dpr * 5, lampY + dpr * 13); ctx.closePath();
    ctx.strokeStyle = storyCanvasColor(palette.accent, 0.4 + energy * 0.25); ctx.lineWidth = dpr * 1.2; ctx.stroke();
    const lampGlow = ctx.createRadialGradient(lampX, lampY, 0, lampX, lampY, width * 0.12);
    lampGlow.addColorStop(0, storyCanvasColor(palette.primary, 0.18 + beat.pulse * 0.12));
    lampGlow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = lampGlow; ctx.fillRect(lampX - width * 0.12, lampY - width * 0.12, width * 0.24, width * 0.24);
  }

  // Phone frames crowd the verses. In choruses they crack and fly away while
  // complete page-waves continue outward on every measured beat.
  const phoneCount = chorus ? 8 : 5;
  for (let phone = 0; phone < phoneCount; phone++) {
    const side = phone % 2 ? 1 : -1;
    const lane = Math.floor(phone / 2);
    const baseX = spineX + side * width * (0.2 + lane * 0.09);
    const x = baseX + side * chorus * beat.pulse * width * (0.035 + lane * 0.008);
    const y = height * (0.26 + (phone % 3) * 0.13) + Math.sin(audioTime * 0.14 + phone) * height * 0.008;
    const phoneWidth = width * 0.032;
    const phoneHeight = height * 0.09;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(side * (0.025 + chorus * onset * 0.12));
    ctx.strokeStyle = storyCanvasColor(phone % 3 ? palette.secondary : palette.primary, 0.08 + energy * 0.12 + chorus * 0.12);
    ctx.lineWidth = dpr * (1 + onset * chorus * 1.8);
    ctx.strokeRect(-phoneWidth / 2, -phoneHeight / 2, phoneWidth, phoneHeight);
    ctx.beginPath();
    ctx.moveTo(-phoneWidth * 0.36, phoneHeight * 0.28);
    ctx.lineTo(phoneWidth * 0.28, -phoneHeight * 0.26);
    if (chorus) {
      ctx.moveTo(0, 0); ctx.lineTo(side * phoneWidth * 0.72, -phoneHeight * 0.6);
      ctx.moveTo(0, 0); ctx.lineTo(-side * phoneWidth * 0.62, phoneHeight * 0.68);
    }
    ctx.stroke();
    ctx.restore();
  }

  const period = 60 / (supportedLyricsData?.bpm || 103.02);
  for (let echo = 0; echo < 4; echo++) {
    const progress = ((beat.phase + echo) * period) / 1.7;
    if (progress >= 1) continue;
    const eased = 1 - (1 - progress) ** 2;
    const life = Math.sin(progress * Math.PI);
    ctx.beginPath();
    ctx.ellipse(spineX, bookY, bookWidth + eased * width * (0.28 + chorus * 0.12), bookHeight + eased * height * (0.2 + chorus * 0.08), 0, Math.PI, Math.PI * 2);
    ctx.strokeStyle = storyCanvasColor(echo % 2 ? palette.secondary : palette.primary, life * (0.04 + energy * 0.08 + chorus * 0.09));
    ctx.lineWidth = dpr * (0.8 + onset * 2 + beat.pulse * chapterLift);
    ctx.stroke();
  }

  if (isPeakPhase) {
    drawStoryKineticPass(ctx, width, height, palette, audioTime, beat, energy, onset, phase === 9 ? 1.16 : 0.88, phase % 2 ? -1 : 1);
    const fragments = phase === 9 ? 24 : 16;
    for (let fragment = 0; fragment < fragments; fragment++) {
      const side = fragment % 2 ? 1 : -1;
      const angle = seededUnit(fragment * 17.8) * Math.PI * 0.7 - Math.PI * 0.35;
      const distance = width * (0.08 + seededUnit(fragment * 44.1) * 0.4);
      const x = spineX + side * distance;
      const y = bookY - Math.sin(angle) * height * 0.12 - seededUnit(fragment * 33.7) * height * 0.28;
      ctx.save(); ctx.translate(x, y); ctx.rotate(angle + side * beat.pulse * 0.08);
      ctx.strokeStyle = storyCanvasColor(fragment % 4 ? palette.accent : palette.secondary, 0.06 + energy * 0.12 + beat.pulse * 0.09);
      ctx.lineWidth = dpr * (0.7 + onset * 1.5);
      ctx.strokeRect(-dpr * (4 + fragment % 3 * 2), -dpr * 2, dpr * (8 + fragment % 3 * 4), dpr * 4);
      ctx.restore();
    }

    // A cross is revealed by the negative space between the opened pages.
    ctx.beginPath();
    ctx.moveTo(spineX, horizon - height * 0.13); ctx.lineTo(spineX, horizon - height * 0.03);
    ctx.moveTo(spineX - width * 0.025, horizon - height * 0.095); ctx.lineTo(spineX + width * 0.025, horizon - height * 0.095);
    ctx.strokeStyle = storyCanvasColor(palette.accent, 0.1 + energy * 0.16 + beat.pulse * 0.2);
    ctx.lineWidth = dpr * (1.3 + onset * 2.5);
    ctx.stroke();
  }
}

function drawVioletTheaterFx(ctx, width, height, dpr, palette, audioTime, beat, energy, onset, phase, isPeakPhase) {
  const intensityBase = [0.22, 0.42, 0.96, 0.58, 1.12, 0.14, 0.54, 1.05, 0.4][phase] ?? 0.35;
  const intensity = clamp(0, 1.35, intensityBase + energy * 0.24 + onset * 0.18 + (isPeakPhase ? beat.pulse * 0.2 : 0));
  const ice = palette.accent;
  const silver = [185, 191, 210];
  const gold = [214, 173, 104];
  const reverse = phase >= 6 ? -1 : 1;

  if (phase === 5) {
    const voidBase = ctx.createLinearGradient(0, 0, width, height);
    voidBase.addColorStop(0, 'rgb(185,181,198)');
    voidBase.addColorStop(0.5, 'rgb(239,235,243)');
    voidBase.addColorStop(1, 'rgb(139,135,155)');
    ctx.fillStyle = voidBase;
    ctx.fillRect(0, 0, width, height);
  } else {
    const leftGlow = ctx.createRadialGradient(width * 0.16, height * 0.48, 0, width * 0.16, height * 0.48, width * 0.56);
    leftGlow.addColorStop(0, storyCanvasColor(phase >= 6 ? ice : palette.primary, 0.07 + intensity * (isPeakPhase ? 0.19 : 0.11)));
    leftGlow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = leftGlow;
    ctx.fillRect(0, 0, width, height);
    const rightGlow = ctx.createRadialGradient(width * 0.84, height * 0.5, 0, width * 0.84, height * 0.5, width * 0.58);
    rightGlow.addColorStop(0, storyCanvasColor(phase >= 6 ? palette.primary : palette.secondary, 0.065 + intensity * (isPeakPhase ? 0.2 : 0.12)));
    rightGlow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = rightGlow;
    ctx.fillRect(0, 0, width, height);

    // Opposing full-screen wave fields make the two timelines visibly diverge.
    const lineCount = isPeakPhase ? 17 : 11;
    for (let side = -1; side <= 1; side += 2) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(side < 0 ? 0 : width * 0.485, 0, width * 0.515, height);
      ctx.clip();
      for (let lane = 0; lane < lineCount; lane++) {
        ctx.beginPath();
        for (let point = 0; point <= 52; point++) {
          const progress = point / 52;
          const x = progress * width;
          const direction = reverse * side;
          const primary = Math.sin(progress * Math.PI * (2.1 + lane * 0.13) + audioTime * (0.58 + lane * 0.03) * direction + lane * 0.9);
          const overtone = Math.sin(progress * Math.PI * 6.4 - audioTime * 0.23 * direction + lane) * 0.26;
          let y = height * (0.15 + lane * 0.066) + (primary + overtone) * height * (0.025 + intensity * 0.034);
          if (side > 0) y = height - y;
          y += side * Math.exp(-Math.pow((progress - 0.5) / 0.16, 2)) * height * 0.052 * intensity * reverse;
          if (!point) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        const color = (lane + (side > 0 ? 1 : 0)) % 3 === 0 ? ice : side < 0 ? palette.primary : palette.secondary;
        ctx.strokeStyle = storyCanvasColor(color, 0.038 + intensity * (isPeakPhase ? 0.09 : 0.05) + energy * 0.075 + beat.pulse * (isPeakPhase ? 0.065 : 0.012));
        ctx.lineWidth = dpr * (0.75 + (lane % 4 === 0 ? onset * 2.5 + beat.pulse : 0));
        ctx.stroke();
      }
      ctx.restore();
    }

    // Smooth lateral weather keeps verses moving and becomes violent at peaks.
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    for (let band = 0; band < 6; band++) {
      const bandWidth = width * (0.32 + seededUnit(band * 8.7) * 0.24);
      const travel = width + bandWidth * 2;
      const direction = band % 2 ? -1 : 1;
      const x = (audioTime * (9 + band * 1.6) * direction + seededUnit(band * 12.1) * travel) % travel - bandWidth;
      const y = height * (0.08 + band * 0.075) + Math.sin(audioTime * 0.12 + band) * height * 0.018;
      const cloud = ctx.createRadialGradient(x, y, 0, x, y, bandWidth * 0.58);
      cloud.addColorStop(0, storyCanvasColor(band % 3 ? palette.primary : silver, 0.018 + intensity * 0.018 + energy * 0.025));
      cloud.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = cloud;
      ctx.fillRect(x - bandWidth, y - height * 0.14, bandWidth * 2, height * 0.28);
    }
    const rainCount = isPeakPhase ? 58 : 34;
    for (let drop = 0; drop < rainCount; drop++) {
      const speed = 56 + seededUnit(drop * 4.3) * 88;
      const x = ((seededUnit(drop * 11.7) * (width + 200) + audioTime * speed * 0.28) % (width + 200)) - 100;
      const y = ((seededUnit(drop * 21.1) * (height + 160) + audioTime * speed) % (height + 160)) - 80;
      const length = 12 + seededUnit(drop * 2.9) * (isPeakPhase ? 42 : 25);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x - length * (0.38 + intensity * 0.23), y + length);
      ctx.strokeStyle = storyCanvasColor(drop % 5 ? ice : palette.primary, 0.02 + intensity * 0.022 + onset * 0.07);
      ctx.lineWidth = dpr * (drop % 9 === 0 ? 1.25 : 0.6);
      ctx.stroke();
    }
    ctx.restore();

    const horizon = height * (0.75 + Math.sin(audioTime * 0.08) * 0.006);
    const moor = ctx.createLinearGradient(0, horizon - height * 0.08, 0, height);
    moor.addColorStop(0, 'rgba(127,97,168,' + (0.08 + intensity * 0.04) + ')');
    moor.addColorStop(0.35, 'rgba(41,50,38,0.72)');
    moor.addColorStop(1, 'rgba(3,1,8,0.96)');
    ctx.beginPath();
    ctx.moveTo(0, height);
    ctx.lineTo(0, horizon);
    for (let point = 0; point <= 36; point++) {
      const progress = point / 36;
      ctx.lineTo(progress * width, horizon
        + Math.sin(progress * Math.PI * 2.3 + audioTime * 0.055) * height * 0.024
        + Math.sin(progress * Math.PI * 7.1 - audioTime * 0.035) * height * 0.009);
    }
    ctx.lineTo(width, height);
    ctx.closePath();
    ctx.fillStyle = moor;
    ctx.fill();

    // Mirrored windows and deliberate Catherine/Heathcliff silhouettes.
    for (let side = -1; side <= 1; side += 2) {
      const frameWidth = Math.min(width * 0.17, height * 0.28);
      const frameHeight = frameWidth * 1.35;
      const frameX = width * (side < 0 ? 0.17 : 0.83) + Math.sin(audioTime * 0.13 + side) * width * 0.012;
      const frameY = height * (0.43 + Math.cos(audioTime * 0.095 + side) * 0.018);
      ctx.save();
      ctx.translate(frameX, frameY);
      ctx.rotate(side * (0.012 + Math.sin(audioTime * 0.08) * 0.009));
      ctx.strokeStyle = storyCanvasColor(side < 0 ? silver : gold, 0.045 + intensity * 0.045 + energy * 0.045);
      ctx.lineWidth = dpr * (1 + (isPeakPhase ? beat.pulse * 1.5 : onset * 0.7));
      ctx.strokeRect(-frameWidth / 2, -frameHeight / 2, frameWidth, frameHeight);
      ctx.beginPath();
      ctx.moveTo(0, -frameHeight / 2); ctx.lineTo(0, frameHeight / 2);
      ctx.moveTo(-frameWidth / 2, 0); ctx.lineTo(frameWidth / 2, 0);
      ctx.stroke();
      ctx.restore();
    }
    const separation = width * (0.046 + (isPeakPhase ? (1 - beat.pulse) * 0.016 : 0.012));
    for (let side = -1; side <= 1; side += 2) {
      const x = width * 0.5 + side * separation + Math.sin(audioTime * 0.16 + side) * dpr * 2;
      const figureHeight = height * (side < 0 ? 0.105 : 0.092);
      const headY = horizon - figureHeight;
      ctx.beginPath();
      ctx.arc(x, headY, figureHeight * 0.115, 0, Math.PI * 2);
      ctx.fillStyle = storyCanvasColor(side < 0 ? silver : gold, 0.075 + intensity * 0.055 + energy * 0.06);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(x, headY + figureHeight * 0.14);
      ctx.quadraticCurveTo(x + side * figureHeight * 0.2, horizon - figureHeight * 0.48, x + side * figureHeight * 0.32, horizon);
      ctx.lineTo(x - side * figureHeight * 0.22, horizon);
      ctx.quadraticCurveTo(x - side * figureHeight * 0.06, horizon - figureHeight * 0.58, x, headY + figureHeight * 0.14);
      ctx.fillStyle = storyCanvasColor(side < 0 ? palette.primary : palette.secondary, 0.06 + intensity * 0.045 + energy * 0.05);
      ctx.fill();
    }

    const orbitX = width * (phase >= 6 ? 0.7 : 0.3);
    const orbitY = height * 0.52;
    const orbitCount = isPeakPhase ? 15 : 9;
    for (let orbit = 0; orbit < orbitCount; orbit++) {
      const radiusX = width * (0.055 + orbit * 0.033);
      const radiusY = height * (0.03 + orbit * 0.021);
      const direction = orbit % 2 ? -1 : 1;
      const rotation = audioTime * 0.023 * direction + orbit * 0.31;
      const sweep = Math.PI * (0.72 + (orbit % 4) * 0.2 + (isPeakPhase ? beat.pulse * 0.18 : 0));
      ctx.beginPath();
      ctx.ellipse(orbitX, orbitY, radiusX, radiusY, rotation * 0.3, rotation, rotation + sweep);
      ctx.strokeStyle = storyCanvasColor(orbit % 2 ? palette.secondary : orbit % 3 ? palette.primary : ice, 0.042 + intensity * 0.045 + energy * 0.065 + onset * 0.075);
      ctx.lineWidth = dpr * (0.75 + (orbit % 4 === 0 ? beat.pulse * 2.4 : 0));
      ctx.stroke();
    }
  }

  if (phase !== 5) {
    // Fate-thread accessories make the world recognizable even outside drops.
    // They tie mirrored anchors together, then bloom into thorned violet sigils.
    const anchors = [];
    const anchorCount = isPeakPhase ? 16 : 10;
    for (let anchor = 0; anchor < anchorCount; anchor++) {
      const side = anchor % 2 ? 1 : -1;
      const x = width * (side < 0 ? 0.08 + seededUnit(anchor * 9.4) * 0.28 : 0.64 + seededUnit(anchor * 9.4) * 0.28);
      const y = height * (0.1 + seededUnit(anchor * 17.2) * 0.72) + Math.sin(audioTime * 0.2 + anchor) * height * 0.012;
      anchors.push([x, y]);
      ctx.beginPath();
      ctx.arc(x, y, dpr * (1.4 + onset * 2.2 + (anchor % 4 === 0 ? beat.pulse * 2.4 : 0)), 0, Math.PI * 2);
      ctx.fillStyle = storyCanvasColor(anchor % 3 ? palette.primary : palette.secondary, 0.08 + intensity * 0.06 + onset * 0.08);
      ctx.fill();
    }
    for (let link = 0; link < anchors.length; link++) {
      const a = anchors[link];
      const b = anchors[(link * 3 + 5) % anchors.length];
      ctx.beginPath();
      ctx.moveTo(a[0], a[1]);
      ctx.quadraticCurveTo(width * 0.5 + Math.sin(audioTime * 0.15 + link) * width * 0.06, height * (0.35 + (link % 4) * 0.1), b[0], b[1]);
      ctx.strokeStyle = storyCanvasColor(link % 3 ? ice : palette.secondary, 0.025 + intensity * 0.045 + energy * 0.045 + (isPeakPhase ? beat.pulse * 0.055 : 0));
      ctx.lineWidth = dpr * (0.65 + (link % 5 === 0 ? onset * 1.9 : 0));
      ctx.stroke();
    }

    for (let sigil = 0; sigil < 2; sigil++) {
      const x = width * (sigil ? 0.9 : 0.1);
      const y = height * (sigil ? 0.76 : 0.24);
      const radius = Math.min(width, height) * (0.038 + intensity * 0.007 + beat.pulse * (isPeakPhase ? 0.01 : 0.002));
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate((sigil ? -1 : 1) * audioTime * 0.035);
      for (let petal = 0; petal < 6; petal++) {
        ctx.rotate(Math.PI / 3);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(radius * 0.7, -radius * 0.28, radius, 0);
        ctx.quadraticCurveTo(radius * 0.7, radius * 0.28, 0, 0);
        ctx.strokeStyle = storyCanvasColor(petal % 2 ? palette.primary : palette.secondary, 0.055 + intensity * 0.08 + onset * 0.07);
        ctx.lineWidth = dpr * (0.7 + beat.pulse * (isPeakPhase ? 1.6 : 0.3));
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.moveTo(0, radius * 0.35);
      ctx.lineTo(0, radius * 1.75);
      for (let thorn = 0; thorn < 3; thorn++) {
        const thornY = radius * (0.72 + thorn * 0.32);
        ctx.moveTo(0, thornY);
        ctx.lineTo((thorn % 2 ? -1 : 1) * radius * 0.34, thornY - radius * 0.18);
      }
      ctx.stroke();
      ctx.restore();
    }
  }

  // Multiple full-frame radial fractures can coexist between close beats.
  const echoCount = isPeakPhase ? 8 : 4;
  const period = 60 / (supportedLyricsData?.bpm || 161.499);
  for (let echo = 0; echo < echoCount; echo++) {
    const progress = (beat.phase + echo) * period / (isPeakPhase ? 1.42 : 1.05);
    if (progress >= 1) continue;
    const eased = 1 - Math.pow(1 - progress, 2.3);
    const life = Math.sin(progress * Math.PI);
    const radiusX = width * (0.035 + eased * (isPeakPhase ? 0.56 : 0.34));
    const radiusY = height * (0.03 + eased * (isPeakPhase ? 0.46 : 0.28));
    ctx.save();
    ctx.translate(width * 0.5 + (echo % 2 ? -1 : 1) * width * 0.05 * eased, height * 0.5);
    ctx.rotate((echo % 2 ? -1 : 1) * (0.05 + progress * 0.18));
    ctx.beginPath();
    ctx.moveTo(0, -radiusY); ctx.lineTo(radiusX, 0); ctx.lineTo(0, radiusY); ctx.lineTo(-radiusX, 0); ctx.closePath();
    ctx.strokeStyle = storyCanvasColor(echo % 3 ? palette.primary : palette.secondary, life * (0.035 + intensity * (isPeakPhase ? 0.105 : 0.07) + onset * 0.09));
    ctx.lineWidth = dpr * (0.8 + onset * 2.1 + (echo === 0 ? beat.pulse * 2 : 0));
    ctx.stroke();
    ctx.restore();
  }

  if (isPeakPhase) {
    const bloom = ctx.createRadialGradient(width * 0.5, height * 0.5, 0, width * 0.5, height * 0.5, Math.max(width, height) * 0.66);
    bloom.addColorStop(0, storyCanvasColor(phase === 4 ? [247, 245, 255] : palette.secondary, 0.12 + beat.pulse * 0.16 + onset * 0.08));
    bloom.addColorStop(0.38, storyCanvasColor(palette.primary, 0.055 + intensity * 0.07));
    bloom.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = bloom;
    ctx.fillRect(0, 0, width, height);
    for (let beam = 0; beam < 9; beam++) {
      const angle = reverse * (-Math.PI * 0.72 + beam * Math.PI * 1.44 / 8) + Math.sin(audioTime * 0.31) * 0.035;
      const halfWidth = 0.014 + beat.pulse * 0.01;
      const length = Math.hypot(width, height) * (0.58 + intensity * 0.1);
      ctx.beginPath();
      ctx.moveTo(width * 0.5, height * 0.5);
      ctx.lineTo(width * 0.5 + Math.cos(angle - halfWidth) * length, height * 0.5 + Math.sin(angle - halfWidth) * length);
      ctx.lineTo(width * 0.5 + Math.cos(angle + halfWidth) * length, height * 0.5 + Math.sin(angle + halfWidth) * length);
      ctx.closePath();
      ctx.fillStyle = storyCanvasColor(beam % 3 ? palette.primary : ice, 0.035 + beat.pulse * 0.065 + energy * 0.028);
      ctx.fill();
    }
  }

  if (phase === 4) {
    for (let lane = 0; lane < 12; lane++) {
      const reach = width * (0.2 + beat.pulse * 0.48 + onset * 0.2);
      ctx.fillStyle = storyCanvasColor(lane % 3 ? palette.secondary : ice, 0.025 + beat.pulse * 0.07 + onset * 0.045);
      ctx.fillRect(lane % 2 ? 0 : width - reach, height * (0.07 + lane * 0.077), reach, dpr * (1 + (lane % 4 === 0 ? 2 : 0)));
    }
    ctx.save();
    ctx.font = '700 ' + Math.max(10, width * 0.009) + 'px Avenir Next, sans-serif';
    ctx.textAlign = 'center';
    for (let row = 0; row < 5; row++) {
      for (let column = 0; column < 7; column++) {
        ctx.fillStyle = storyCanvasColor(column % 3 ? palette.primary : palette.secondary, 0.012 + onset * 0.06 + beat.pulse * 0.025);
        ctx.fillText('DELETE', width * (0.1 + column * 0.13) + Math.sin(audioTime * 1.1 + row) * dpr * 8, height * (0.22 + row * 0.13));
      }
    }
    ctx.restore();
  }

  // One thread survives every world and turns black inside the white void.
  const split = isPeakPhase ? width * (0.012 + intensity * 0.018 + beat.pulse * 0.012) : width * 0.004;
  for (let echo = 3; echo >= 0; echo--) {
    ctx.beginPath();
    for (let point = 0; point <= 48; point++) {
      const progress = point / 48;
      const y = progress * height;
      const wave = Math.sin(point * 1.24 + audioTime * 0.65 - echo * 0.35) * width * (phase === 5 ? 0.002 : 0.004 + onset * 0.006);
      const x = width * 0.5 + wave + Math.sin(progress * Math.PI) * split * (point % 2 ? 1 : -1) + reverse * echo * dpr * 2;
      if (!point) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = phase === 5
      ? 'rgba(26,23,32,' + (0.28 - echo * 0.045) + ')'
      : storyCanvasColor(palette.secondary, 0.16 + intensity * 0.13 - echo * 0.025);
    ctx.lineWidth = dpr * (0.8 + (3 - echo) * 0.6 + (isPeakPhase ? beat.pulse * 2.8 : onset * 1.5));
    ctx.stroke();
  }

  if (phase !== 5) {
    const radius = Math.min(width, height) * (0.055 + (isPeakPhase ? beat.pulse * 0.008 : 0));
    ctx.save();
    ctx.translate(width * 0.86, height * 0.17);
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.strokeStyle = storyCanvasColor(silver, 0.08 + intensity * 0.055 + onset * 0.08);
    ctx.lineWidth = dpr * (1.1 + (isPeakPhase ? beat.pulse * 1.8 : 0));
    ctx.stroke();
    ctx.font = '600 ' + Math.max(9, radius * 0.23) + 'px ui-monospace, SFMono-Regular, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = storyCanvasColor(silver, 0.14 + intensity * 0.07);
    ctx.fillText('C', -radius * 0.48, 0);
    ctx.fillText('H', radius * 0.48, 0);
    ctx.restore();
  }
}

function windowViewSceneryAt(time, sections) {
  const clock = Math.max(0, time);
  const weights = Array(8).fill(0);
  let phase = 0;
  for (let i = 1; i < sections.length; i++) {
    if (clock >= sections[i].start) phase = Math.min(7, i);
  }
  weights[phase] = 1;
  for (let i = 1; i < Math.min(8, sections.length); i++) {
    const progress = (clock - sections[i].start + 3) / 6;
    if (progress <= 0 || progress >= 1) continue;
    const blend = progress * progress * (3 - 2 * progress);
    weights.fill(0);
    weights[i - 1] = 1 - blend;
    weights[i] = blend;
    break;
  }
  return {
    weights,
    phase: weights.reduce((sum, weight, i) => sum + i * weight, 0),
    // Absolute track distance must never be multiplied by live energy. Doing
    // that teleports the world farther on each loudness change as time grows.
    distance: clock * 0.13,
    city: weights.reduce((sum, weight, i) => sum + ((i === 0 || i === 3 || i >= 5) ? weight : 0), 0),
    water: weights[2] + weights[4],
    dusk: weights[5] + weights[6] + weights[7],
    night: weights[6] + weights[7],
    peak: weights[2] + weights[5]
  };
}

function drawWindowViewTheaterFx(ctx, width, height, dpr, palette, audioTime, beat, energy, onset, phase, isPeakPhase) {
  const phaseColors = [
    [[182, 224, 236], [244, 198, 166], [50, 76, 88]],
    [[151, 211, 198], [233, 226, 178], [37, 75, 65]],
    [[142, 214, 235], [250, 226, 177], [54, 102, 121]],
    [[236, 181, 146], [253, 220, 166], [95, 53, 62]],
    [[173, 211, 223], [229, 215, 191], [62, 82, 95]],
    [[117, 124, 178], [245, 152, 135], [39, 39, 73]],
    [[39, 50, 91], [230, 102, 138], [13, 21, 44]],
    [[28, 38, 61], [168, 190, 197], [8, 14, 25]]
  ];
  const scenery = windowViewSceneryAt(audioTime, supportedLyricsData?.sections || []);
  const colors = [0, 1, 2].map(band => [0, 1, 2].map(channel =>
    phaseColors.reduce((sum, color, i) => sum + color[band][channel] * scenery.weights[i], 0)));
  const intensity = 0.32 + energy * 0.22;
  const distance = width * scenery.distance;
  const horizon = height * (0.52 + Math.sin(audioTime * 0.055) * 0.008);

  const sky = ctx.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, storyCanvasColor(colors[0]));
  sky.addColorStop(0.62, storyCanvasColor(colors[1]));
  sky.addColorStop(1, storyCanvasColor(colors[2]));
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);

  const sunX = width * (0.78 - scenery.phase * 0.055);
  const sunY = height * (0.2 + scenery.phase * 0.035);
  const sun = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, width * 0.34);
  sun.addColorStop(0, storyCanvasColor([255 - scenery.night * 11, 247 - scenery.night * 33, 202 + scenery.night * 23], 0.34));
  sun.addColorStop(0.18, storyCanvasColor(colors[1], 0.16));
  sun.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = sun;
  ctx.fillRect(0, 0, width, height);

  // The far world moves slowly enough to establish distance.
  for (let ridge = 0; ridge < 3; ridge++) {
    ctx.beginPath();
    ctx.moveTo(-20, height);
    for (let x = -20; x <= width + 20; x += width / 48) {
      const drift = distance * (0.035 + ridge * 0.012);
      const y = horizon - height * (0.03 + ridge * 0.035)
        + Math.sin((x + drift) / width * Math.PI * (2.2 + ridge * 0.7) + ridge) * height * (0.025 + ridge * 0.008);
      ctx.lineTo(x, y);
    }
    ctx.lineTo(width + 20, height);
    ctx.closePath();
    ctx.fillStyle = storyCanvasColor(ridge === 0 ? colors[2] : palette.secondary, 0.18 + ridge * 0.07);
    ctx.fill();
  }

  const ground = ctx.createLinearGradient(0, horizon, 0, height);
  ground.addColorStop(0, storyCanvasColor(colors[2], 0.56));
  ground.addColorStop(1, storyCanvasColor([12, 21, 29], 0.94));
  ctx.fillStyle = ground;
  ctx.fillRect(0, horizon, width, height - horizon);

  if (scenery.water > 0) {
    ctx.save();
    ctx.globalAlpha = scenery.water;
    // Open water and almost-nothing passages give the eye somewhere to rest.
    const water = ctx.createLinearGradient(0, horizon, 0, height);
    water.addColorStop(0, storyCanvasColor(palette.accent, 0.16));
    water.addColorStop(1, storyCanvasColor(colors[2], 0.72));
    ctx.fillStyle = water;
    ctx.fillRect(0, horizon, width, height - horizon);
    for (let line = 0; line < 18; line++) {
      const y = horizon + (line / 18) ** 1.45 * height * 0.45;
      const offset = -(distance * (0.08 + line * 0.006)) % (width * 0.22);
      ctx.beginPath();
      for (let x = -width * 0.22 + offset; x < width + width * 0.22; x += width * 0.22) {
        ctx.moveTo(x, y);
        ctx.lineTo(x + width * (0.07 + line * 0.002), y + Math.sin(audioTime * 0.7 + line) * dpr * 2);
      }
      ctx.strokeStyle = storyCanvasColor(line % 3 ? palette.accent : palette.primary, 0.045 + intensity * 0.045);
      ctx.lineWidth = dpr * (0.7 + line / 18);
      ctx.stroke();
    }
    ctx.restore();
  }

  if (scenery.city > 0) {
    ctx.save();
    ctx.globalAlpha = scenery.city;
    const slot = width * 0.12;
    for (let index = 0; index < 12; index++) {
      const span = slot * 12;
      const wrappedX = ((index * slot - distance * 0.32) % span + span) % span - slot * 2;
      const buildingWidth = slot * (0.62 + seededUnit(index * 3.71) * 0.6);
      const buildingHeight = height * (0.1 + seededUnit(index * 9.17) * (0.2 + scenery.dusk * 0.12));
      const y = horizon - buildingHeight;
      ctx.fillStyle = storyCanvasColor(colors[2], 0.48 + seededUnit(index) * 0.2);
      ctx.fillRect(wrappedX, y, buildingWidth, buildingHeight);
      const rows = Math.max(2, Math.floor(buildingHeight / (dpr * 18)));
      for (let row = 0; row < rows; row++) {
        for (let column = 0; column < 3; column++) {
          if (seededUnit(index * 71 + row * 11 + column) < 0.48) continue;
          ctx.fillStyle = storyCanvasColor([247, 230 - scenery.dusk * 20, 211 - scenery.dusk * 73], 0.22 + scenery.dusk * 0.12);
          ctx.fillRect(wrappedX + buildingWidth * (0.16 + column * 0.27), y + 8 * dpr + row * 15 * dpr, buildingWidth * 0.11, 5 * dpr);
        }
      }
    }
    ctx.restore();
  }
  if (scenery.city < 1) {
    ctx.save();
    ctx.globalAlpha = 1 - scenery.city;
    for (let index = 0; index < 18; index++) {
      const spacing = width * 0.085;
      const span = spacing * 18;
      const x = ((index * spacing - distance * 0.48) % span + span) % span - spacing * 2;
      const trunkHeight = height * (0.16 + seededUnit(index * 2.7) * 0.17);
      ctx.strokeStyle = storyCanvasColor([31, 60, 49], 0.55);
      ctx.lineWidth = dpr * (2 + seededUnit(index) * 3);
      ctx.beginPath(); ctx.moveTo(x, horizon); ctx.lineTo(x, horizon - trunkHeight); ctx.stroke();
      ctx.fillStyle = storyCanvasColor(index % 3 ? [48, 104, 76] : palette.secondary, 0.35 + intensity * 0.12);
      ctx.beginPath();
      ctx.ellipse(x, horizon - trunkHeight, width * (0.025 + seededUnit(index * 4.1) * 0.025), height * 0.08, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // All depth layers share the same steady journey, at different parallax rates.
  ctx.fillStyle = storyCanvasColor([9, 14, 21], 0.78);
  ctx.fillRect(0, height * 0.78, width, height * 0.22);
  for (let rail = 0; rail < 4; rail++) {
    const y = height * (0.81 + rail * 0.052);
    ctx.strokeStyle = storyCanvasColor(rail % 2 ? [155, 174, 177] : [72, 90, 96], 0.26 + energy * 0.11);
    ctx.lineWidth = dpr * (1.2 + rail * 0.6);
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y); ctx.stroke();
  }
  const sleeperOffset = -(distance * 1.4) % (width * 0.09);
  for (let x = -width * 0.1 + sleeperOffset; x < width * 1.1; x += width * 0.09) {
    ctx.strokeStyle = storyCanvasColor([174, 154, 127], 0.2);
    ctx.lineWidth = dpr * 3;
    ctx.beginPath(); ctx.moveTo(x, height * 0.79); ctx.lineTo(x - width * 0.035, height); ctx.stroke();
  }

  // Sparse trackside poles pass the window; reflections and frame stay calm.
  for (let index = 0; index < 4; index++) {
    const spacing = width * 0.42;
    const span = spacing * 4;
    const x = ((index * spacing - distance * 1.05) % span + span) % span - spacing;
    ctx.fillStyle = storyCanvasColor([20, 29, 36], 0.5);
    ctx.fillRect(x, 0, dpr * 3, height);
    const streak = ctx.createLinearGradient(x - width * 0.08, 0, x + dpr * 5, 0);
    streak.addColorStop(0, 'rgba(0,0,0,0)');
    streak.addColorStop(1, storyCanvasColor([20, 29, 36], 0.08));
    ctx.fillStyle = streak;
    ctx.fillRect(x - width * 0.08, 0, width * 0.08, height);
  }

  // Reflections belong to the glass, so they move independently of scenery.
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (let reflection = 0; reflection < 5; reflection++) {
    const x = (((audioTime * (0.018 + reflection * 0.002) + reflection * 0.23) % 1.45) - 0.22) * width;
    ctx.save();
    ctx.translate(x, height * 0.45);
    ctx.rotate(-0.18);
    const sheen = ctx.createLinearGradient(-width * 0.035, 0, width * 0.035, 0);
    sheen.addColorStop(0, 'rgba(255,255,255,0)');
    sheen.addColorStop(0.5, storyCanvasColor(reflection % 2 ? palette.secondary : palette.accent, 0.025 + intensity * 0.03));
    sheen.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = sheen;
    ctx.fillRect(-width * 0.04, -height, width * 0.08, height * 2);
    ctx.restore();
  }
  ctx.restore();

  // Carriage architecture stays fixed while everything beyond it moves.
  const frameColor = storyCanvasColor([9, 15, 23], 0.86);
  ctx.fillStyle = frameColor;
  ctx.fillRect(0, 0, width, height * 0.045);
  ctx.fillRect(0, height * 0.95, width, height * 0.05);
  ctx.fillRect(width * 0.115, 0, width * 0.018, height);
  ctx.fillRect(width * 0.865, 0, width * 0.018, height);
  ctx.strokeStyle = storyCanvasColor([226, 239, 235], 0.16);
  ctx.lineWidth = dpr;
  ctx.strokeRect(width * 0.13, height * 0.045, width * 0.735, height * 0.905);

  for (let strap = 0; strap < 4; strap++) {
    const x = width * (0.28 + strap * 0.15);
    ctx.strokeStyle = storyCanvasColor(palette.accent, 0.09 + energy * 0.03);
    ctx.lineWidth = dpr * 2;
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, height * 0.13); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(x - width * 0.018, height * 0.13, width * 0.036, height * 0.055, 8 * dpr); ctx.stroke();
  }

  if (scenery.peak > 0) {
    const bloom = ctx.createLinearGradient(0, 0, width, 0);
    bloom.addColorStop(0, 'rgba(255,255,255,0)');
    bloom.addColorStop(0.48, storyCanvasColor(palette.primary, scenery.peak * (0.025 + beat.pulse * 0.025)));
    bloom.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = bloom;
    ctx.fillRect(0, 0, width, height);
  }
}

function drawStoryTheaterFx(levels, audioTime) {
  const canvas = $('story-fx');
  const theater = $('story-theater');
  if (!canvas || !theater || !storyTheaterSceneActive) return;
  const rect = theater.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return;
  const dpr = adaptiveCanvasDpr(rect);
  const width = Math.max(320, Math.floor(rect.width * dpr));
  const height = Math.max(240, Math.floor(rect.height * dpr));
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }
  const ctx = canvas.getContext('2d', { alpha: false });
  const variant = storyTheaterVariant();
  const palette = STORY_PALETTES[variant] || STORY_PALETTES.waiting;
  const recorded = storyTheaterAnalysisAt(audioTime);
  const energy = clamp(0, 1, Math.max(recorded.energy, (levels.glow || 0) * 0.52));
  const onset = clamp(0, 1, Math.max(recorded.onset, (levels.rise || 0) * 0.58));
  const beat = storyTheaterBeatAt(audioTime);
  const phase = Number(theater.dataset.phase || 0);
  const isPeakPhase = !!STORY_PEAK_PHASES[variant]?.includes(phase);
  const peak = isPeakPhase ? 1 : 0.3;
  const motion = clamp(0, 1.3, energy * 0.7 + onset * 0.65 + beat.pulse * peak * 0.4);
  theater.style.setProperty('--story-primary', `rgb(${palette.primary.join(', ')})`);
  theater.style.setProperty('--story-secondary', `rgb(${palette.secondary.join(', ')})`);
  theater.style.setProperty('--story-accent', `rgb(${palette.accent.join(', ')})`);
  theater.style.setProperty('--story-energy', energy.toFixed(3));
  theater.style.setProperty('--story-onset', onset.toFixed(3));
  theater.style.setProperty('--story-beat', beat.pulse.toFixed(3));

  const base = ctx.createLinearGradient(0, 0, width, height);
  base.addColorStop(0, storyCanvasColor(palette.bg));
  base.addColorStop(1, storyCanvasColor(palette.deep));
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, width, height);

  const controlRect = $('story-play')?.getBoundingClientRect();
  const cx = controlRect ? (controlRect.left + controlRect.width / 2 - rect.left) * dpr : width * 0.82;
  const cy = controlRect ? (controlRect.top + controlRect.height / 2 - rect.top) * dpr : height * 0.54;

  if (variant.startsWith('window-')) {
    drawWindowViewTheaterFx(ctx, width, height, dpr, palette, audioTime, beat, energy, onset, phase, isPeakPhase);
  } else if (variant === 'waiting') {
    const chorus = isPeakPhase;
    const chorusLift = chorus ? clamp(0, 1, 0.48 + energy * 0.34 + beat.pulse * 0.28) : 0;
    const verseMotion = clamp(0, 1, 0.34 + energy * 0.36 + onset * 0.24 + beat.pulse * 0.18);
    const morning = clamp(0, 1, audioTime / Math.max(1, supportedLyricsData?.duration || 162));
    const sky = ctx.createRadialGradient(width * 0.78, height * 0.16, 0, width * 0.78, height * 0.16, width * 0.7);
    sky.addColorStop(0, storyCanvasColor([255, 247, 204], 0.28 + morning * 0.3 + energy * 0.12));
    sky.addColorStop(0.45, storyCanvasColor(palette.secondary, 0.08 + morning * 0.14));
    sky.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, width, height);

    const windowX = width * 0.785;
    const windowY = height * 0.34;

    // Broken orbital tracks make the window read as a large clock face. Their
    // slow counter-rotation is visible in verses without borrowing the refrain star.
    for (let orbit = 0; orbit < 6; orbit++) {
      const radiusX = width * (0.105 + orbit * 0.052);
      const radiusY = height * (0.105 + orbit * 0.043);
      const rotation = audioTime * (orbit % 2 ? -0.018 : 0.014) + orbit * 0.21;
      const arcStart = rotation + orbit * 0.47;
      const arcLength = Math.PI * (0.72 + (orbit % 3) * 0.18);
      ctx.beginPath();
      ctx.ellipse(windowX, windowY, radiusX, radiusY, rotation * 0.12, arcStart, arcStart + arcLength);
      ctx.strokeStyle = storyCanvasColor(orbit % 2 ? palette.secondary : palette.primary, 0.07 + verseMotion * 0.065 + chorusLift * 0.045);
      ctx.lineWidth = dpr * (orbit % 3 === 0 ? 1.8 : 1);
      ctx.stroke();
    }

    // Two time ribbons travel toward tomorrow from opposite sides of the room.
    // Their curves continually breathe with the measured recording energy.
    for (let ribbonIndex = 0; ribbonIndex < 2; ribbonIndex++) {
      const direction = ribbonIndex ? -1 : 1;
      const baseY = height * (ribbonIndex ? 0.7 : 0.24);
      const wave = height * (0.035 + verseMotion * 0.025 + chorusLift * 0.02);
      ctx.beginPath();
      for (let point = 0; point <= 40; point++) {
        const progress = point / 40;
        const x = direction > 0 ? progress * width : width - progress * width;
        const y = baseY
          + Math.sin(progress * Math.PI * 3.2 + audioTime * (0.42 + ribbonIndex * 0.08)) * wave
          + (windowY - baseY) * progress * 0.28;
        if (!point) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = storyCanvasColor(ribbonIndex ? palette.primary : palette.secondary, 0.1 + verseMotion * 0.1 + chorusLift * 0.08);
      ctx.lineWidth = dpr * (1.4 + energy * 2.2 + beat.pulse * 1.2);
      ctx.shadowColor = storyCanvasColor(ribbonIndex ? palette.primary : palette.secondary, 0.2 + verseMotion * 0.12);
      ctx.shadowBlur = dpr * (4 + verseMotion * 8);
      ctx.stroke();
      ctx.shadowBlur = 0;
    }

    // A moving clock corridor gives every section a sense of forward travel.
    // Refrains open it into the existing daybreak star instead of replacing it.
    for (let spoke = 0; spoke < 12; spoke++) {
      const angle = spoke * Math.PI / 6 + Math.sin(audioTime * 0.12) * 0.025;
      const inner = Math.min(width, height) * (0.055 + beat.pulse * 0.012);
      const outer = Math.hypot(width, height) * (0.48 + chorusLift * 0.1);
      ctx.beginPath();
      ctx.moveTo(windowX + Math.cos(angle) * inner, windowY + Math.sin(angle) * inner);
      ctx.lineTo(windowX + Math.cos(angle) * outer, windowY + Math.sin(angle) * outer);
      ctx.strokeStyle = storyCanvasColor(spoke % 3 ? palette.secondary : palette.primary, 0.045 + verseMotion * 0.055 + chorusLift * 0.055);
      ctx.lineWidth = dpr * (spoke % 3 === 0 ? 1.4 : 0.7);
      ctx.stroke();
    }

    const beatPeriod = 60 / (supportedLyricsData?.bpm || 143.555);
    for (let echo = 0; echo < 5; echo++) {
      const age = (beat.phase + echo) * beatPeriod;
      const progress = age / 1.65;
      if (progress >= 1) continue;
      const eased = 1 - (1 - progress) ** 2.2;
      const life = Math.sin(progress * Math.PI);
      const frameWidth = width * (0.08 + eased * 0.82);
      const frameHeight = height * (0.08 + eased * 0.7);
      ctx.strokeStyle = storyCanvasColor(echo % 2 ? palette.secondary : palette.primary, life * (0.055 + verseMotion * 0.085 + chorusLift * 0.075));
      ctx.lineWidth = dpr * (0.8 + beat.pulse * 1.4 + chorusLift * 0.8);
      ctx.strokeRect(windowX - frameWidth / 2, windowY - frameHeight / 2, frameWidth, frameHeight);
    }

    // Thin measured sweeps cross the whole room on successive beats. They stay
    // calm in verses but make the non-chorus scene visibly alive.
    for (let sweep = 0; sweep < 3; sweep++) {
      const progress = (beat.phase + sweep) / 3;
      const x = (-0.16 + progress * 1.34) * width;
      const span = width * (0.055 + chorusLift * 0.035);
      const sweepGradient = ctx.createLinearGradient(x - span, 0, x + span, 0);
      sweepGradient.addColorStop(0, 'rgba(255,255,255,0)');
      sweepGradient.addColorStop(0.5, storyCanvasColor(sweep % 2 ? palette.secondary : palette.accent, 0.025 + verseMotion * 0.045 + chorusLift * 0.075));
      sweepGradient.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.save();
      ctx.translate(x, height * 0.5);
      ctx.rotate(-0.16 + sweep * 0.1);
      ctx.fillStyle = sweepGradient;
      ctx.fillRect(-span, -height, span * 2, height * 2);
      ctx.restore();
    }

    // Slow cloud ribbons keep the verses alive without turning them into refrains.
    for (let band = 0; band < 6; band++) {
      const travel = ((audioTime * (0.012 + band * 0.0015) + seededUnit(band * 18.7)) % 1.35) - 0.18;
      const y = height * (0.14 + band * 0.105) + Math.sin(audioTime * 0.16 + band) * height * 0.012;
      const cloudWidth = width * (0.24 + seededUnit(band * 33.9) * 0.18);
      const cloud = ctx.createLinearGradient(travel * width, y, travel * width + cloudWidth, y);
      cloud.addColorStop(0, 'rgba(255,255,255,0)');
      cloud.addColorStop(0.5, storyCanvasColor(chorus ? palette.accent : palette.secondary, 0.055 + verseMotion * 0.06 + chorusLift * 0.085));
      cloud.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = cloud;
      ctx.beginPath();
      ctx.ellipse(travel * width + cloudWidth * 0.5, y, cloudWidth * 0.5, height * (0.018 + band % 2 * 0.008), 0, 0, Math.PI * 2);
      ctx.fill();
    }

    if (chorus) {
      const refrainWash = ctx.createLinearGradient(0, height, width, 0);
      refrainWash.addColorStop(0, storyCanvasColor([102, 22, 55], 0.26 + chorusLift * 0.2));
      refrainWash.addColorStop(0.52, storyCanvasColor(palette.primary, 0.2 + chorusLift * 0.18));
      refrainWash.addColorStop(1, storyCanvasColor([80, 30, 67], 0.28 + chorusLift * 0.17));
      ctx.fillStyle = refrainWash;
      ctx.fillRect(0, 0, width, height);

      // The window becomes a daybreak source: broad rays move smoothly on the beat.
      const rayX = windowX;
      const rayY = windowY;
      const rayCount = 14;
      for (let ray = 0; ray < rayCount; ray++) {
        const angle = -Math.PI * 0.92 + ray * (Math.PI * 1.84 / (rayCount - 1)) + Math.sin(audioTime * 0.24) * 0.035;
        const halfWidth = 0.018 + beat.pulse * 0.012;
        const length = Math.hypot(width, height) * (0.52 + energy * 0.12);
        ctx.beginPath();
        ctx.moveTo(rayX, rayY);
        ctx.lineTo(rayX + Math.cos(angle - halfWidth) * length, rayY + Math.sin(angle - halfWidth) * length);
        ctx.lineTo(rayX + Math.cos(angle + halfWidth) * length, rayY + Math.sin(angle + halfWidth) * length);
        ctx.closePath();
        ctx.fillStyle = storyCanvasColor(ray % 3 ? palette.accent : palette.secondary, 0.018 + chorusLift * 0.032 + beat.pulse * 0.045);
        ctx.fill();
      }

      for (let sweep = 0; sweep < 4; sweep++) {
        const sweepX = (((audioTime * (0.055 + sweep * 0.004)) + sweep * 0.31) % 1.45 - 0.22) * width;
        ctx.save();
        ctx.translate(sweepX, height * 0.5);
        ctx.rotate(-0.24 + sweep * 0.12);
        const ribbon = ctx.createLinearGradient(-width * 0.08, 0, width * 0.08, 0);
        ribbon.addColorStop(0, 'rgba(255,255,255,0)');
        ribbon.addColorStop(0.5, storyCanvasColor(sweep % 2 ? palette.secondary : palette.accent, 0.035 + chorusLift * 0.075));
        ribbon.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = ribbon;
        ctx.fillRect(-width * 0.08, -height, width * 0.16, height * 2);
        ctx.restore();
      }
    }

    ctx.strokeStyle = storyCanvasColor(palette.deep, 0.13);
    ctx.lineWidth = dpr * 2;
    ctx.strokeRect(width * 0.63, height * 0.08, width * 0.31, height * 0.54);
    ctx.beginPath();
    ctx.moveTo(width * 0.785, height * 0.08); ctx.lineTo(width * 0.785, height * 0.62);
    ctx.moveTo(width * 0.63, height * 0.34); ctx.lineTo(width * 0.94, height * 0.34); ctx.stroke();

    // Time marks orbit the window throughout the song; the active beat lights
    // the next mark without forcing the entire scene to flash.
    const markRadiusX = width * 0.19;
    const markRadiusY = height * 0.25;
    for (let mark = 0; mark < 24; mark++) {
      const angle = mark * Math.PI / 12 - Math.PI / 2;
      const activeDistance = (mark - beat.index % 24 + 24) % 24;
      const active = activeDistance === 0 ? beat.pulse : 0;
      const x = windowX + Math.cos(angle) * markRadiusX;
      const y = windowY + Math.sin(angle) * markRadiusY;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.fillStyle = storyCanvasColor(mark % 4 ? palette.deep : palette.primary, 0.055 + verseMotion * 0.06 + active * 0.3 + chorusLift * 0.08);
      ctx.fillRect(-dpr * (1 + active * 1.8), -dpr * (2.5 + active * 4), dpr * (2 + active * 3.6), dpr * (5 + active * 8));
      ctx.restore();
    }

    const petalCount = chorus ? 52 : 27;
    for (let index = 0; index < petalCount; index++) {
      const drift = (seededUnit(index * 19.2) + audioTime * (0.008 + index % 4 * 0.0017)) % 1;
      const x = (0.04 + seededUnit(index * 41.7) * 0.92 + Math.sin(audioTime * 0.22 + index) * 0.018) * width;
      const y = (0.08 + drift * 0.86) * height;
      const trailLength = dpr * (4 + energy * 7 + chorusLift * 12);
      ctx.beginPath();
      ctx.moveTo(x - trailLength, y - trailLength * 0.32);
      ctx.lineTo(x, y);
      ctx.strokeStyle = storyCanvasColor(index % 3 ? palette.primary : palette.secondary, 0.025 + energy * 0.045 + chorusLift * 0.07);
      ctx.lineWidth = dpr * (0.7 + chorusLift * 0.5);
      ctx.stroke();
      ctx.save(); ctx.translate(x, y); ctx.rotate(audioTime * 0.15 + index);
      ctx.fillStyle = storyCanvasColor(index % 3 ? palette.primary : [232, 177, 129], 0.065 + energy * 0.12 + chorusLift * 0.13 + beat.pulse * peak * 0.07);
      ctx.beginPath(); ctx.ellipse(0, 0, dpr * (3 + index % 4), dpr * (1.5 + index % 2), 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    }
    for (let hand = 0; hand < 2; hand++) {
      const angle = audioTime * (hand ? 0.12 : 0.035) - Math.PI / 2;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(angle) * width * (hand ? 0.07 : 0.11), cy + Math.sin(angle) * width * (hand ? 0.07 : 0.11));
      ctx.strokeStyle = storyCanvasColor(palette.deep, 0.18 + energy * 0.16); ctx.lineWidth = dpr * (hand ? 2.2 : 1.2); ctx.stroke();
    }
  } else if (variant === 'violet') {
    drawVioletTheaterFx(ctx, width, height, dpr, palette, audioTime, beat, energy, onset, phase, isPeakPhase);
  } else if (variant === 'compass') {
    drawCompassTheaterFx(ctx, width, height, dpr, palette, audioTime, beat, energy, onset, phase, cx, cy);
  } else if (variant === 'celebration') {
    drawCelebrationTheaterFx(ctx, width, height, dpr, palette, audioTime, beat, energy, onset, phase, isPeakPhase);
  } else if (variant === 'psalm') {
    drawPsalmTheaterFx(ctx, width, height, dpr, palette, audioTime, beat, energy, onset, phase, isPeakPhase);
  } else if (variant === 'dusty') {
    drawDustyTheaterFx(ctx, width, height, dpr, palette, audioTime, beat, energy, onset, phase, isPeakPhase);
  }

  if (!variant.startsWith('window-')) {
    drawStoryPulseRings(ctx, cx, cy, width, height, palette, audioTime, energy, onset, isPeakPhase ? (variant === 'waiting' ? 1.75 : 1.35) : 0.36);
  }
  const vignette = ctx.createRadialGradient(width * 0.5, height * 0.48, width * 0.08, width * 0.5, height * 0.48, width * 0.72);
  vignette.addColorStop(0, 'rgba(0,0,0,0)');
  vignette.addColorStop(1, variant === 'waiting' ? 'rgba(66,35,38,0.16)' : variant.startsWith('window-') ? 'rgba(3,9,18,0.2)' : 'rgba(0,0,0,0.48)');
  ctx.fillStyle = vignette; ctx.fillRect(0, 0, width, height);
}

function drawTrickHeartSymbol(ctx, x, y, size, color, alpha, rotation = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.scale(size, size);
  ctx.beginPath();
  ctx.moveTo(0, 0.34);
  ctx.bezierCurveTo(-0.12, 0.18, -0.48, -0.04, -0.48, -0.3);
  ctx.bezierCurveTo(-0.48, -0.58, -0.16, -0.7, 0, -0.44);
  ctx.bezierCurveTo(0.16, -0.7, 0.48, -0.58, 0.48, -0.3);
  ctx.bezierCurveTo(0.48, -0.04, 0.12, 0.18, 0, 0.34);
  ctx.closePath();
  ctx.fillStyle = `rgba(${color},${alpha})`;
  ctx.fill();
  ctx.restore();
}

// Trick Heart's 3D music video (trick-heart-mv.js), made on first use. Without WebGL2,
// after a shader failure or a lost GPU context, the flat 2D stage below draws instead.
let trickHeartMusicVideoInstance = null;
let trickHeartMusicVideoFailed = false;
let trickHeartVideoLines = { source: null, lines: null };

function trickHeartMusicVideo() {
  if (trickHeartMusicVideoFailed || !window.TrickHeartMv) return null;
  if (trickHeartMusicVideoInstance?.lost()) {
    trickHeartMusicVideoInstance = null;
    trickHeartMusicVideoFailed = true;
    return null;
  }
  if (!trickHeartMusicVideoInstance) {
    const canvas = $('trick-heart-gl');
    try {
      trickHeartMusicVideoInstance = canvas ? window.TrickHeartMv.create(canvas) : null;
    } catch (error) {
      console.warn('Trick Heart music video:', error);
      trickHeartMusicVideoInstance = null;
    }
    if (!trickHeartMusicVideoInstance) trickHeartMusicVideoFailed = true;
  }
  return trickHeartMusicVideoInstance;
}

/** Draws the 3D video; returns false when the 2D stage should draw instead. */
function drawTrickHeart3d(audioTime) {
  const data = supportedLyricsData;
  const musicVideo = data?.lines ? trickHeartMusicVideo() : null;
  const canvas = $('trick-heart-gl');
  if (!musicVideo || !canvas) return false;
  const rect = canvas.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return false;
  const dpr = adaptiveCanvasDpr(rect, 1.25);
  const width = Math.max(1, Math.floor(rect.width * dpr));
  const height = Math.max(1, Math.floor(rect.height * dpr));
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }
  if (trickHeartVideoLines.source !== data.lines) {
    trickHeartVideoLines = { source: data.lines, lines: window.TrickHeartMv.linesFromPhrases(data.lines) };
  }
  try {
    return !!musicVideo.draw({
      time: audioTime,
      duration: effectiveDuration() || data.duration || 157.05,
      sections: data.sections || [],
      bpm: data.bpm || 150,
      beatOffset: data.beatOffset || 0,
      lyrics: { lines: trickHeartVideoLines.lines, offset: 0, language: 'jp' },
      reducedMotion: prefersReducedMotion(),
      width,
      height
    });
  } catch (error) {
    console.warn('Trick Heart music video:', error);
    trickHeartMusicVideoFailed = true;
    musicVideo.dispose();
    trickHeartMusicVideoInstance = null;
    return false;
  }
}

function drawTrickHeartFx(levels, audioTime) {
  const canvas = $('teto-fx');
  if (!canvas) return;
  const in3d = drawTrickHeart3d(audioTime);
  document.body.classList.toggle('trick-heart-3d-active', in3d);
  if (in3d) return;
  const ctx = canvas.getContext('2d', { alpha: true });
  const width = canvas.width;
  const height = canvas.height;
  const section = supportedLyricsData?.sections?.find(item => audioTime >= item.start && audioTime < item.end);
  const intensity = clamp(0.24, 1, Number(section?.intensity || 0.48));
  const chorus = section?.chorus ? 1 : 0;
  const beatPeriod = 60 / Number(supportedLyricsData?.bpm || 150);
  const beatPosition = Math.max(0, (audioTime - Number(supportedLyricsData?.beatOffset || 0.19)) / beatPeriod);
  const beatPhase = beatPosition - Math.floor(beatPosition);
  const beat = Math.pow(1 - beatPhase, 5.4);
  const halfPhase = (beatPosition * 2) % 1;
  const halfBeat = Math.pow(1 - halfPhase, 7);
  const bar = Math.floor(beatPosition / 4);
  const energy = clamp(0, 1, levels.glow * 0.72 + levels.motion * 0.28);
  const impact = clamp(0, 1, beat * (0.42 + intensity * 0.58) + levels.rise * 0.42);
  const cream = '255,243,216';
  const gold = '255,211,107';
  const red = '207,40,84';
  const wine = '104,21,43';
  const ink = '36,15,34';
  const blue = '127,156,223';

  // The canvas owns a real color stage instead of tinting a dark photograph.
  // Its opposing rose and blue fields make the song's emotional sleight of hand
  // readable even before the high-energy sections arrive.
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, `rgba(39,7,34,${0.58 + energy * 0.1})`);
  bg.addColorStop(0.48, `rgba(${wine},${0.48 + intensity * 0.18})`);
  bg.addColorStop(1, `rgba(18,36,78,${0.52 + chorus * 0.12})`);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const roseField = ctx.createRadialGradient(
    width * (0.18 + Math.sin(audioTime * 0.16) * 0.08),
    height * (0.28 + Math.cos(audioTime * 0.13) * 0.1), 0,
    width * 0.24, height * 0.32, width * 0.58
  );
  roseField.addColorStop(0, `rgba(${red},${0.16 + energy * 0.15 + chorus * 0.1})`);
  roseField.addColorStop(1, `rgba(${red},0)`);
  ctx.fillStyle = roseField;
  ctx.fillRect(0, 0, width, height);
  const blueField = ctx.createRadialGradient(
    width * (0.82 + Math.cos(audioTime * 0.14) * 0.07),
    height * (0.68 + Math.sin(audioTime * 0.11) * 0.09), 0,
    width * 0.78, height * 0.66, width * 0.54
  );
  blueField.addColorStop(0, `rgba(${blue},${0.12 + energy * 0.12 + chorus * 0.11})`);
  blueField.addColorStop(1, `rgba(${blue},0)`);
  ctx.fillStyle = blueField;
  ctx.fillRect(0, 0, width, height);
  ctx.restore();

  // A heartbeat occupies two musical beats: a stronger contraction followed
  // by a smaller echo. Audio time keeps pause and seek deterministic.
  const heartPhase = (beatPosition % 2) / 2;
  const lobe = (phase, center, spread) => Math.exp(-Math.pow((phase - center) / spread, 2));
  const heartbeat = lobe(heartPhase, 0.13, 0.075) + 0.62 * lobe(heartPhase, 0.36, 0.09);
  const strength = (0.68 + energy * 0.42) * (chorus ? 1 : 0.68);
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const light = ctx.createRadialGradient(width * 0.5, height * 0.42, 0,
    width * 0.5, height * 0.42, Math.hypot(width, height) * 0.7);
  light.addColorStop(0, `rgba(${cream},${heartbeat * strength * 0.4})`);
  light.addColorStop(0.38, `rgba(${red},${heartbeat * strength * 0.32})`);
  light.addColorStop(1, `rgba(${gold},${heartbeat * strength * 0.11})`);
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, width, height);

  // Reconstruct overlapping waves from their birth times; none retract or reset.
  const cycle = Math.floor(beatPosition / 2);
  for (let previous = 0; previous < 3; previous++) {
    for (const echo of [0.13, 0.36]) {
      const born = (cycle - previous + echo) * 2;
      const age = beatPosition - born;
      if (born < 0 || age < 0 || age > 3) continue;
      const progress = age / 3;
      const radius = Math.hypot(width, height) * (0.04 + progress * 0.72);
      const alpha = Math.sin(Math.min(1, age / 0.18) * Math.PI / 2)
        * Math.pow(1 - progress, 2) * strength * (echo === 0.13 ? 0.38 : 0.2);
      ctx.beginPath();
      ctx.ellipse(width * 0.5, height * 0.42, radius, radius * 0.68, 0, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${gold},${alpha})`;
      ctx.lineWidth = Math.max(2, width * 0.008) * (1 - progress * 0.7);
      ctx.stroke();
    }
  }
  ctx.restore();

  // Two five-line melody ribbons replace the indistinct rails. Notes travel
  // along them, so the background visibly performs instead of merely glowing.
  const staffScale = Math.max(1, canvas.width / 1500);
  for (let staff = 0; staff < 2; staff++) {
    const baseY = height * (staff ? 0.68 : 0.32);
    const direction = staff ? -1 : 1;
    const wave = Math.sin(audioTime * 0.58 + staff * 2.2) * height * 0.055;
    for (let line = 0; line < 5; line++) {
      const y = baseY + (line - 2) * height * 0.018 + wave;
      ctx.beginPath();
      ctx.moveTo(-width * 0.05, y);
      ctx.bezierCurveTo(width * 0.27, y - direction * height * 0.12,
        width * 0.7, y + direction * height * 0.1, width * 1.05, y - direction * height * 0.025);
      ctx.strokeStyle = `rgba(${staff ? blue : gold},${0.14 + intensity * 0.09 + chorus * 0.12})`;
      ctx.lineWidth = staffScale * (1.25 + chorus * 0.55);
      ctx.stroke();
    }
    const notes = chorus ? 6 : 4;
    for (let note = 0; note < notes; note++) {
      const travel = (audioTime * (chorus ? 0.16 : 0.09) + note / notes + staff * 0.37) % 1.12;
      const x = (travel - 0.06) * width;
      const curveY = baseY + wave + Math.sin(travel * Math.PI * 2 + staff * Math.PI) * height * 0.075;
      const noteSize = Math.min(width, height) * (0.012 + impact * 0.004);
      ctx.save();
      ctx.translate(x, curveY);
      ctx.rotate(-0.28 * direction);
      ctx.fillStyle = `rgba(${staff ? cream : gold},${0.3 + intensity * 0.22 + chorus * 0.2})`;
      ctx.beginPath();
      ctx.ellipse(0, 0, noteSize * 1.25, noteSize * 0.82, -0.24, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(noteSize * 0.88, -noteSize * 3.8, staffScale * 2.2, noteSize * 3.8);
      ctx.restore();
    }
  }

  // Four cream cards use separate flight paths and strong silhouettes. Their
  // suits make them readable instantly instead of looking like pale rectangles.
  const cards = [
    { x: 0.1, y: 0.22, speed: 0.062, tilt: -0.2 },
    { x: 0.68, y: 0.18, speed: -0.052, tilt: 0.14 },
    { x: 0.84, y: 0.7, speed: 0.048, tilt: -0.12 },
    { x: 0.3, y: 0.76, speed: -0.043, tilt: 0.18 }
  ];
  cards.forEach((card, index) => {
    const drift = Math.sin(audioTime * card.speed * Math.PI * 2 + index * 2.1);
    const x = width * (card.x + drift * (chorus ? 0.055 : 0.026));
    const y = height * (card.y + Math.cos(audioTime * 0.19 + index) * 0.022);
    const cardWidth = Math.min(width, height) * (0.09 + chorus * 0.02);
    const cardHeight = cardWidth * 1.42;
    const flip = 0.2 + Math.abs(Math.cos(audioTime * (chorus ? 1.05 : 0.52) + index)) * 0.8;
    const rotation = card.tilt + Math.sin(audioTime * 0.31 + index) * 0.08;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.scale(flip, 1);
    ctx.fillStyle = `rgba(${cream},${0.16 + intensity * 0.12 + chorus * 0.12})`;
    ctx.strokeStyle = `rgba(${index % 2 ? blue : gold},${0.44 + chorus * 0.18 + impact * 0.1})`;
    ctx.lineWidth = Math.max(1.5, canvas.width / 1400) * 1.8;
    ctx.fillRect(-cardWidth / 2, -cardHeight / 2, cardWidth, cardHeight);
    ctx.strokeRect(-cardWidth / 2, -cardHeight / 2, cardWidth, cardHeight);
    drawTrickHeartSymbol(ctx, 0, 0, cardWidth * 0.38, index % 2 ? blue : red, 0.68 + chorus * 0.18, 0);
    ctx.restore();
    if (impact > 0.48) {
      ctx.save();
      ctx.translate(x - width * 0.018 * impact, y);
      ctx.rotate(rotation);
      ctx.strokeStyle = `rgba(${cream},${impact * 0.1})`;
      ctx.strokeRect(-cardWidth / 2, -cardHeight / 2, cardWidth, cardHeight);
      ctx.restore();
    }
  });

  // The formerly ambiguous middle shape is now a stable split heart. A blue
  // half, rose half, gold seam, and orbiting card make the trick explicit.
  const anchorX = width * 0.51;
  const anchorY = height * 0.46;
  const anchorSize = Math.min(width, height) * (0.17 + heartbeat * 0.018 + chorus * 0.025);
  ctx.save();
  ctx.beginPath(); ctx.rect(0, 0, anchorX, height); ctx.clip();
  drawTrickHeartSymbol(ctx, anchorX, anchorY, anchorSize, red, 0.38 + intensity * 0.18 + impact * 0.16, 0);
  ctx.restore();
  ctx.save();
  ctx.beginPath(); ctx.rect(anchorX, 0, width - anchorX, height); ctx.clip();
  drawTrickHeartSymbol(ctx, anchorX, anchorY, anchorSize, blue, 0.34 + intensity * 0.17 + impact * 0.14, 0);
  ctx.restore();
  ctx.save();
  ctx.translate(anchorX, anchorY);
  ctx.scale(anchorSize, anchorSize);
  ctx.beginPath();
  ctx.moveTo(0, 0.34);
  ctx.bezierCurveTo(-0.12, 0.18, -0.48, -0.04, -0.48, -0.3);
  ctx.bezierCurveTo(-0.48, -0.58, -0.16, -0.7, 0, -0.44);
  ctx.bezierCurveTo(0.16, -0.7, 0.48, -0.58, 0.48, -0.3);
  ctx.bezierCurveTo(0.48, -0.04, 0.12, 0.18, 0, 0.34);
  ctx.closePath();
  ctx.strokeStyle = `rgba(${cream},${0.5 + impact * 0.28})`;
  ctx.lineWidth = Math.max(0.02, width / anchorSize / 720);
  ctx.stroke();
  ctx.restore();
  ctx.beginPath();
  ctx.moveTo(anchorX, anchorY - anchorSize * 0.5);
  ctx.lineTo(anchorX, anchorY + anchorSize * 0.32);
  ctx.strokeStyle = `rgba(${gold},${0.46 + impact * 0.32})`;
  ctx.lineWidth = Math.max(2, width * 0.0024);
  ctx.stroke();

  // Top-hat aperture in the upper-right: a stable piece of song symbolism.
  const hatX = width * 0.82;
  const hatY = height * 0.24;
  const hatWidth = Math.min(width, height) * 0.2;
  ctx.save();
  ctx.translate(hatX, hatY);
  ctx.rotate(-0.06 + Math.sin(audioTime * 0.22) * 0.03);
  ctx.beginPath();
  ctx.moveTo(-hatWidth * 0.34, hatWidth * 0.12);
  ctx.lineTo(-hatWidth * 0.29, -hatWidth * 0.32);
  ctx.quadraticCurveTo(0, -hatWidth * 0.42, hatWidth * 0.29, -hatWidth * 0.32);
  ctx.lineTo(hatWidth * 0.34, hatWidth * 0.12);
  ctx.closePath();
  ctx.fillStyle = `rgba(${ink},${0.62 + intensity * 0.14})`;
  ctx.fill();
  ctx.strokeStyle = `rgba(${cream},${0.42 + chorus * 0.18})`;
  ctx.lineWidth = Math.max(1.5, width * 0.0018);
  ctx.stroke();
  ctx.fillStyle = `rgba(${gold},${0.32 + chorus * 0.18 + beat * 0.12})`;
  ctx.fillRect(-hatWidth * 0.34, hatWidth * 0.02, hatWidth * 0.68, hatWidth * 0.08);
  ctx.beginPath();
  ctx.ellipse(0, hatWidth * 0.15, hatWidth * 0.55, hatWidth * 0.13, 0, 0, Math.PI * 2);
  ctx.fillStyle = `rgba(${ink},${0.72 + intensity * 0.12})`;
  ctx.fill();
  ctx.strokeStyle = `rgba(${cream},${0.48 + chorus * 0.2})`;
  ctx.stroke();
  ctx.restore();

  // Chorus accents brighten the entire frame without introducing abstract
  // shapes that could be mistaken for parts of the song's iconography.
  if (chorus) {
    const wipe = width * (0.018 + beat * 0.08 + levels.rise * 0.04);
    ctx.fillStyle = `rgba(${cream},${0.035 + impact * 0.09})`;
    ctx.fillRect(0, 0, wipe, height);
    ctx.fillRect(width - wipe, 0, wipe, height);
  }

  // A brief frame inversion on the strongest downbeats produces hyperpop
  // impact while keeping every moving element large and intentional.
  if (halfBeat > 0.72 && intensity > 0.68) {
    const flashAlpha = (halfBeat - 0.72) * (chorus ? 0.16 : 0.07);
    ctx.strokeStyle = `rgba(${cream},${flashAlpha})`;
    ctx.lineWidth = Math.max(2, width * 0.004);
    ctx.strokeRect(width * 0.018, height * 0.025, width * 0.964, height * 0.95);
  }
}

function drawMagicMaidStar(ctx, x, y, outer, inner, rotation, color, alpha) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const angle = -Math.PI / 2 + i * Math.PI / 4;
    const radius = i % 2 ? inner : outer;
    const px = Math.cos(angle) * radius;
    const py = Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = `rgba(${color},${alpha})`;
  ctx.fill();
  ctx.restore();
}

function drawMagicMaidCup(ctx, x, y, size, colors, alpha, tilt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(tilt);
  ctx.strokeStyle = `rgba(${colors.cream},${alpha})`;
  ctx.fillStyle = `rgba(${colors.wine},${alpha * 0.72})`;
  ctx.lineWidth = Math.max(2, size * 0.035);
  ctx.beginPath();
  ctx.moveTo(-size * 0.44, -size * 0.18);
  ctx.quadraticCurveTo(-size * 0.38, size * 0.34, 0, size * 0.36);
  ctx.quadraticCurveTo(size * 0.38, size * 0.34, size * 0.44, -size * 0.18);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(0, -size * 0.18, size * 0.44, size * 0.13, 0, 0, Math.PI * 2);
  ctx.fillStyle = `rgba(${colors.gold},${alpha * 0.54})`;
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(size * 0.45, size * 0.02, size * 0.22, -Math.PI * 0.55, Math.PI * 0.55);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(0, size * 0.43, size * 0.62, size * 0.11, 0, 0, Math.PI * 2);
  ctx.strokeStyle = `rgba(${colors.rose},${alpha * 0.72})`;
  ctx.stroke();
  ctx.restore();
}

function drawMagicMaidBow(ctx, x, y, size, colors, alpha, rotation = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.fillStyle = `rgba(${colors.rose},${alpha})`;
  ctx.strokeStyle = `rgba(${colors.cream},${alpha * 0.82})`;
  ctx.lineWidth = Math.max(2, size * 0.028);
  ctx.beginPath();
  ctx.moveTo(-size * 0.08, 0);
  ctx.bezierCurveTo(-size * 0.42, -size * 0.36, -size * 0.72, -size * 0.28, -size * 0.58, size * 0.12);
  ctx.bezierCurveTo(-size * 0.48, size * 0.4, -size * 0.2, size * 0.25, -size * 0.06, size * 0.08);
  ctx.closePath();
  ctx.fill(); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(size * 0.08, 0);
  ctx.bezierCurveTo(size * 0.42, -size * 0.36, size * 0.72, -size * 0.28, size * 0.58, size * 0.12);
  ctx.bezierCurveTo(size * 0.48, size * 0.4, size * 0.2, size * 0.25, size * 0.06, size * 0.08);
  ctx.closePath();
  ctx.fill(); ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, size * 0.14, 0, Math.PI * 2);
  ctx.fillStyle = `rgba(${colors.gold},${alpha})`;
  ctx.fill(); ctx.stroke();
  ctx.restore();
}

function drawMagicMaidFx(levels, audioTime) {
  const clock = supportedLyricTrackForSong();
  audioTime = Math.max(0, (audioTime - (clock?.timelineOffset || 0)) / (clock?.timelineScale || 1));
  const canvas = $('teto-fx');
  if (!canvas) return;
  const ctx = canvas.getContext('2d', { alpha: true });
  const width = canvas.width;
  const height = canvas.height;
  const profile = MAGIC_MAID_EFFECT_PROFILE;
  const section = effectSectionAt(profile, audioTime);
  const intensity = clamp(0.18, 1.08, Number(section?.intensity || 0.34) * Number(section?.fadeLevel ?? 1));
  const chorus = section?.chorus ? 1 : 0;
  const beats = Math.max(0, (audioTime - profile.beatOffset) * profile.bpm / 60);
  const beatPhase = beats - Math.floor(beats);
  const beat = Math.pow(1 - beatPhase, 5.2);
  const halfBeat = Math.pow(1 - ((beats * 2) % 1), 7.2);
  const barPhase = (beats % 4) / 4;
  const barPulse = Math.pow(1 - barPhase, 4);
  const energy = clamp(0, 1, levels.glow * 0.68 + levels.motion * 0.32);
  const rise = clamp(0, 1, Number(tetoRiseEnergy) || 0);
  const impact = clamp(0, 1, beat * (0.34 + intensity * 0.5) + rise * 0.62);
  const colors = {
    cream: '255,242,218',
    parchment: '222,194,160',
    wine: '87,18,46',
    rose: '231,59,119',
    gold: '247,190,91',
    midnight: '23,26,58',
    blue: '92,143,204',
  };
  const hero = getHeroFxAnchor(canvas);
  const cx = hero?.cx ?? width * 0.53;
  const cy = hero?.cy ?? height * 0.47;
  const radius = hero?.radius ?? Math.min(width, height) * 0.12;

  // The room begins as an antique parlor and turns into a midnight stage.
  const room = ctx.createLinearGradient(0, 0, width, height);
  room.addColorStop(0, `rgba(${colors.midnight},${0.93 - chorus * 0.08})`);
  room.addColorStop(0.48, `rgba(${colors.wine},${0.82 + intensity * 0.08})`);
  room.addColorStop(1, `rgba(35,20,42,${0.94 - chorus * 0.06})`);
  ctx.fillStyle = room;
  ctx.fillRect(0, 0, width, height);

  // Tall window panes drift laterally, making the whole room visibly travel.
  const paneShift = Math.sin(audioTime * 0.24) * width * 0.028;
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (let pane = 0; pane < 5; pane++) {
    const x = width * (0.12 + pane * 0.2) + paneShift * (pane % 2 ? -1 : 1);
    const paneWidth = width * 0.145;
    const paneGlow = ctx.createLinearGradient(x, height * 0.06, x, height * 0.78);
    paneGlow.addColorStop(0, `rgba(${colors.blue},${0.035 + chorus * 0.08 + energy * 0.05})`);
    paneGlow.addColorStop(0.55, `rgba(${colors.cream},${0.025 + intensity * 0.045})`);
    paneGlow.addColorStop(1, 'rgba(255,242,218,0)');
    ctx.fillStyle = paneGlow;
    ctx.fillRect(x - paneWidth / 2, height * 0.04, paneWidth, height * 0.74);
    ctx.strokeStyle = `rgba(${colors.parchment},${0.08 + chorus * 0.08})`;
    ctx.lineWidth = Math.max(1, width * 0.0012);
    ctx.strokeRect(x - paneWidth / 2, height * 0.04, paneWidth, height * 0.74);
  }
  ctx.restore();

  // Perspective floor bends toward the play control as the room becomes a stage.
  const horizon = height * 0.69;
  ctx.save();
  ctx.strokeStyle = `rgba(${colors.gold},${0.08 + intensity * 0.08 + impact * 0.06})`;
  ctx.lineWidth = Math.max(1, width * 0.001);
  for (let lane = -6; lane <= 6; lane++) {
    ctx.beginPath();
    ctx.moveTo(width * 0.5 + lane * width * 0.025, horizon);
    ctx.lineTo(width * 0.5 + lane * width * 0.13, height);
    ctx.stroke();
  }
  for (let row = 0; row < 7; row++) {
    const p = row / 6;
    const y = horizon + Math.pow(p, 1.75) * (height - horizon);
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y); ctx.stroke();
  }
  ctx.restore();

  // Velvet curtains pull wider for choruses and breathe gently between them.
  const opening = 0.29 + chorus * 0.17 + energy * 0.025;
  const curtainEdge = width * opening;
  for (const side of [-1, 1]) {
    ctx.save();
    if (side > 0) { ctx.translate(width, 0); ctx.scale(-1, 1); }
    const curtain = ctx.createLinearGradient(0, 0, curtainEdge, 0);
    curtain.addColorStop(0, `rgba(42,7,25,${0.98 - chorus * 0.08})`);
    curtain.addColorStop(0.55, `rgba(${colors.wine},${0.86 - chorus * 0.1})`);
    curtain.addColorStop(1, `rgba(${colors.rose},${0.38 + impact * 0.16})`);
    ctx.fillStyle = curtain;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(curtainEdge, 0);
    ctx.bezierCurveTo(curtainEdge * (0.9 + impact * 0.03), height * 0.28,
      curtainEdge * 0.7, height * 0.72, curtainEdge * (0.9 - chorus * 0.22), height);
    ctx.lineTo(0, height);
    ctx.closePath(); ctx.fill();
    for (let fold = 1; fold < 6; fold++) {
      const fx = curtainEdge * fold / 6;
      ctx.beginPath();
      ctx.moveTo(fx, 0);
      ctx.bezierCurveTo(fx * 0.94, height * 0.38, fx * 0.72, height * 0.7, fx * 0.88, height);
      ctx.strokeStyle = `rgba(${colors.cream},${0.075 + impact * 0.055})`;
      ctx.lineWidth = Math.max(1, width * 0.0012); ctx.stroke();
    }
    ctx.restore();
  }

  // Broad spell ribbons sweep edge-to-edge; their paths are smooth and repeatable.
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (let ribbon = 0; ribbon < (chorus ? 4 : 2); ribbon++) {
    const phase = audioTime * (0.28 + ribbon * 0.025) + ribbon * 1.7;
    const y = height * (0.22 + ribbon * 0.17) + Math.sin(phase) * height * (0.045 + chorus * 0.025);
    ctx.beginPath();
    ctx.moveTo(-width * 0.08, y);
    ctx.bezierCurveTo(width * 0.24, y - height * (0.18 + chorus * 0.07) * Math.sin(phase * 0.7),
      width * 0.7, y + height * (0.16 + chorus * 0.08) * Math.cos(phase * 0.6),
      width * 1.08, y - height * 0.04);
    const ribbonColor = ribbon % 2 ? colors.blue : colors.gold;
    ctx.strokeStyle = `rgba(${ribbonColor},${0.2 + intensity * 0.11 + impact * 0.12})`;
    ctx.lineWidth = Math.max(3, width * (0.003 + chorus * 0.0015));
    ctx.lineCap = 'round'; ctx.stroke();
  }
  ctx.restore();

  // Large tea-service silhouettes cross the room instead of tiny confetti.
  const cupTravel = 0.08 + ((audioTime * (chorus ? 0.055 : 0.028)) % 0.84);
  drawMagicMaidCup(ctx, width * cupTravel, height * (0.76 + Math.sin(audioTime * 0.5) * 0.018),
    Math.min(width, height) * (0.13 + chorus * 0.025), colors, 0.42 + intensity * 0.22, -0.06);
  const cupTravelBack = 0.92 - ((audioTime * (chorus ? 0.043 : 0.022) + 0.45) % 0.84);
  drawMagicMaidCup(ctx, width * cupTravelBack, height * 0.2,
    Math.min(width, height) * 0.095, colors, 0.3 + intensity * 0.15, 0.08);

  // A persistent silver cloche keeps the service motif readable at every instant.
  const clocheX = width * 0.82;
  const clocheY = height * 0.73;
  const clocheSize = Math.min(width, height) * (0.17 + chorus * 0.025);
  ctx.save();
  ctx.translate(clocheX, clocheY + Math.sin(audioTime * 0.42) * height * 0.012);
  ctx.strokeStyle = `rgba(${colors.cream},${0.34 + intensity * 0.28})`;
  ctx.fillStyle = `rgba(${colors.blue},${0.12 + intensity * 0.12})`;
  ctx.lineWidth = Math.max(2, clocheSize * 0.025);
  ctx.beginPath();
  ctx.arc(0, 0, clocheSize * 0.5, Math.PI, Math.PI * 2);
  ctx.lineTo(clocheSize * 0.5, clocheSize * 0.08);
  ctx.lineTo(-clocheSize * 0.5, clocheSize * 0.08);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(0, clocheSize * 0.12, clocheSize * 0.68, clocheSize * 0.1, 0, 0, Math.PI * 2);
  ctx.strokeStyle = `rgba(${colors.gold},${0.42 + intensity * 0.22})`;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, -clocheSize * 0.51, clocheSize * 0.09, 0, Math.PI * 2);
  ctx.fillStyle = `rgba(${colors.rose},${0.48 + impact * 0.24})`;
  ctx.fill();
  ctx.restore();

  // A maid bow is the visual refrain; it opens and leaves a brief positional echo.
  const bowSize = Math.min(width, height) * (0.16 + chorus * 0.035 + beat * 0.01);
  const bowX = width * (0.18 + Math.sin(audioTime * 0.19) * 0.018);
  const bowY = height * (0.68 + Math.cos(audioTime * 0.17) * 0.018);
  if (impact > 0.42) {
    drawMagicMaidBow(ctx, bowX - width * 0.012 * impact, bowY + height * 0.008,
      bowSize * 1.04, colors, impact * 0.13, -0.08);
  }
  drawMagicMaidBow(ctx, bowX, bowY, bowSize, colors, 0.34 + intensity * 0.28, -0.08);

  // The play button becomes a magic service seal with emitted, never-retracting rings.
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const glow = ctx.createRadialGradient(cx, cy, radius * 0.2, cx, cy, radius * (2.8 + chorus * 1.4));
  glow.addColorStop(0, `rgba(${colors.cream},${0.1 + impact * 0.18})`);
  glow.addColorStop(0.35, `rgba(${colors.rose},${0.08 + intensity * 0.1})`);
  glow.addColorStop(1, 'rgba(231,59,119,0)');
  ctx.fillStyle = glow; ctx.fillRect(0, 0, width, height);
  for (let ago = 0; ago < (chorus ? 5 : 3); ago++) {
    const age = beatPhase + ago;
    const progress = age / (chorus ? 5 : 3);
    if (progress > 1) continue;
    const ringRadius = radius * (1.02 + progress * (chorus ? 5.2 : 3.4));
    ctx.beginPath();
    ctx.arc(cx, cy, ringRadius, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(${ago % 2 ? colors.gold : colors.rose},${(1 - progress) * (0.08 + intensity * 0.14)})`;
    ctx.lineWidth = Math.max(2, width * 0.0026) * (1 - progress * 0.65);
    ctx.stroke();
  }
  ctx.restore();

  // Stage stars are sparse, large, and placed on the musical grid.
  const starCount = chorus ? 9 : 4;
  for (let star = 0; star < starCount; star++) {
    const lane = (star * 0.61803398875 + Math.floor(beats / 4) * 0.073) % 1;
    const x = width * (0.1 + lane * 0.8);
    const yPhase = ((star * 0.37 + Math.sin(audioTime * 0.09)) % 0.72 + 0.72) % 0.72;
    const y = height * (0.1 + yPhase);
    const twinkle = 0.45 + 0.55 * Math.sin(audioTime * 1.2 + star * 2.1);
    const size = Math.min(width, height) * (0.014 + (star % 3) * 0.006 + impact * 0.008);
    drawMagicMaidStar(ctx, x, y, size, size * 0.28, audioTime * 0.16 + star,
      star % 3 === 1 ? colors.blue : colors.gold,
      (0.2 + intensity * 0.17 + chorus * 0.14) * twinkle);
  }

  // Choruses lift the room into a luminous proscenium on strong beats.
  if (chorus) {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    for (let beam = 0; beam < 3; beam++) {
      const origin = width * (0.22 + beam * 0.28);
      const sweep = Math.sin(audioTime * (0.36 + beam * 0.04) + beam * 1.8);
      const beamWidth = width * (0.05 + impact * 0.04);
      const beamGradient = ctx.createLinearGradient(origin, 0, origin + sweep * width * 0.25, height);
      beamGradient.addColorStop(0, `rgba(${beam % 2 ? colors.blue : colors.cream},${0.06 + impact * 0.12})`);
      beamGradient.addColorStop(1, 'rgba(255,242,218,0)');
      ctx.fillStyle = beamGradient;
      ctx.beginPath();
      ctx.moveTo(origin - beamWidth, 0);
      ctx.lineTo(origin + beamWidth, 0);
      ctx.lineTo(origin + sweep * width * 0.25 + beamWidth * 2, height);
      ctx.lineTo(origin + sweep * width * 0.25 - beamWidth * 2, height);
      ctx.closePath(); ctx.fill();
    }
    ctx.fillStyle = `rgba(${colors.cream},${barPulse * 0.035 + halfBeat * impact * 0.018})`;
    ctx.fillRect(0, 0, width, height);
    ctx.restore();
  }

  // Scalloped lace frames the stage without competing with the controls.
  ctx.save();
  ctx.strokeStyle = `rgba(${colors.cream},${0.13 + intensity * 0.13})`;
  ctx.lineWidth = Math.max(2, width * 0.0014);
  const scallop = width / 18;
  for (let i = 0; i < 18; i++) {
    ctx.beginPath();
    ctx.arc((i + 0.5) * scallop, 0, scallop * 0.46, 0, Math.PI);
    ctx.stroke();
  }
  ctx.restore();
}

function drawTetoFx(level) {
  const canvas = $('teto-fx');
  const view = $('view-now');
  if (!canvas || !view) return;
  if (!fxSizeKey) resizeFxCanvas(true);
  const ctx = canvas.getContext('2d', { alpha: true });
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);
  const levels = smoothTetoFxLevels(level);
  const theme = activeFxTheme();
  updateFxState(levels.glow);
  if (theme === 'off') return;
  if (document.body.classList.contains('song-motion-fx-active')) {
    window.SongMotionFx?.draw(ctx, w, h, { time: currentCalibratedTime(), energy: levels.glow });
    return;
  }
  if (theme === 'trick-heart') {
    drawTrickHeartFx(levels, currentCalibratedTime());
    return;
  }
  if (theme === 'magic-maid') {
    drawMagicMaidFx(levels, currentCalibratedTime());
    return;
  }
  if (theme === 'omb') {
    drawOneMoreBiteFx(levels, currentCalibratedTime());
    return;
  }
  if (theme === 'hero-story') {
    drawHeroStoryFx(levels, currentCalibratedTime());
    return;
  }
  if (theme === 'encore-dance') {
    drawEncoreDanceFx(levels, currentCalibratedTime());
    return;
  }
  if (theme === 'encore-harp') {
    window.EncoreHarpFx?.draw(ctx, w, h, {
      time: currentCalibratedTime(),
      duration: effectiveDuration() || 144.149,
      ended: !!audio.ended,
      paused: !!audio.paused,
      energy: levels.glow,
      bass: levels.motion,
      highs: levels.rise,
      onset: levels.rise,
      sections: supportedLyricsData?.sections || []
    });
    return;
  }
  if (theme === 'story-theater') {
    drawStoryTheaterFx(levels, currentCalibratedTime());
    return;
  }

  const quietGate = smoothStep(0.12, 0.42, levels.motion);
  const party = smoothStep(0.22, 0.78, levels.motion);
  const profile = effectProfileForSong();
  if (!profile?.constantRings && quietGate <= 0.01 && levels.glow <= 0.02) return;

  // Anchor rings to the real hero play button (progress ring rim), not canvas midpoint
  const hero = getHeroFxAnchor(canvas);
  const fxRect = canvas.getBoundingClientRect();
  const sx = hero?.sx ?? (fxRect.width ? canvas.width / fxRect.width : 1);
  const sy = hero?.sy ?? (fxRect.height ? canvas.height / fxRect.height : 1);
  const cx = hero?.cx ?? w * 0.5;
  const cy = hero?.cy ?? h * 0.5;
  // Radius matches CSS hero-play + ::before progress ring
  const radius = hero?.radius ?? Math.min(w, h) * (0.12 + party * 0.02);
  const t = performance.now() / 1000;
  const fxTime = currentCalibratedTime();
  const section = effectSectionAt(profile, fxTime);
  const sectionPower = profile ? ((section?.intensity || 0.28) * (section?.fadeLevel ?? 1)) : 1;
  const chorusPower = section?.chorus ? sectionPower : 0;
  const beatPulse = beatPulseForProfile(profile, fxTime);

  const protectedRects = ['.now-meta', '.now-queue'].map(selector => {
    const el = document.querySelector(selector);
    if (!el) return null;
    const r = el.getBoundingClientRect();
    const pad = 18;
    return {
      x: (r.left - fxRect.left) * sx - pad * sx,
      y: (r.top - fxRect.top) * sy - pad * sy,
      w: (r.width + pad * 2) * sx,
      h: (r.height + pad * 2) * sy,
    };
  }).filter(Boolean);
  const protectedPoint = (x, y) => protectedRects.some(r =>
    x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h
  );

  if (theme === 'disco') {
    drawDiscoFx(ctx, w, h, cx, cy, levels, profile, fxTime, section, sectionPower, chorusPower, beatPulse, radius);
    return;
  }
  if (theme === 'ddlc') {
    drawDdlcFx(ctx, w, h, cx, cy, levels, profile, fxTime, section, sectionPower, chorusPower, beatPulse, radius);
    return;
  }
  if (theme === 'teto11') {
    drawTeto11Fx(ctx, w, h, cx, cy, levels, profile, fxTime, section, sectionPower, chorusPower, beatPulse, protectedPoint, radius);
    return;
  }

  ctx.save();
  ctx.globalCompositeOperation = 'lighter';

  const glowRadius = Math.max(w, h) * (0.34 + levels.glow * 0.3 + chorusPower * beatPulse * 0.16);
  const glow = ctx.createRadialGradient(cx, cy, radius * 0.18, cx, cy, glowRadius);
  glow.addColorStop(0, `rgba(255, 122, 45, ${0.06 + levels.glow * 0.18 + chorusPower * beatPulse * 0.16})`);
  glow.addColorStop(0.46, `rgba(210, 54, 37, ${0.03 + levels.glow * 0.13 + chorusPower * beatPulse * 0.12})`);
  glow.addColorStop(0.78, `rgba(120, 34, 22, ${0.01 + levels.glow * 0.08 + chorusPower * beatPulse * 0.05})`);
  glow.addColorStop(1, 'rgba(91, 28, 17, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  const cornerGlow = ctx.createRadialGradient(w * 0.08, h * 0.88, 0, w * 0.08, h * 0.88, Math.max(w, h) * 0.5);
  cornerGlow.addColorStop(0, `rgba(255, 83, 48, ${levels.glow * 0.05 + chorusPower * beatPulse * 0.08})`);
  cornerGlow.addColorStop(1, 'rgba(255, 83, 48, 0)');
  ctx.fillStyle = cornerGlow;
  ctx.fillRect(0, 0, w, h);

  const bpmPulse = profile ? beatPulse * (0.3 + sectionPower * 0.7) : 0;
  const pulseLevel = clamp(0, 1, (levels.glow * 0.54 + party * 0.2) * sectionPower + bpmPulse * (0.22 + chorusPower * 0.72));
  const wash = ctx.createLinearGradient(0, 0, w, h);
  wash.addColorStop(0, `rgba(255, 69, 45, ${pulseLevel * (0.06 + chorusPower * 0.07)})`);
  wash.addColorStop(0.48, `rgba(255, 134, 42, ${pulseLevel * (0.06 + chorusPower * 0.06)})`);
  wash.addColorStop(1, `rgba(136, 34, 24, ${pulseLevel * (0.07 + chorusPower * 0.08)})`);
  ctx.fillStyle = wash;
  ctx.fillRect(0, 0, w, h);

  if (chorusPower > 0) {
    const colors = [
      [255, 98, 55],
      [255, 173, 67],
      [111, 211, 255],
      [255, 92, 143],
    ];
    const beamCount = 7;
    for (let j = 0; j < beamCount; j++) {
      const color = colors[j % colors.length];
      const angle = t * (0.16 + chorusPower * 0.05) + j * (Math.PI * 2 / beamCount) + beatPulse * 0.2;
      const width = (0.14 + beatPulse * 0.05) * Math.PI;
      const length = Math.max(w, h) * (0.82 + chorusPower * 0.46);
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle);
      const beam = ctx.createLinearGradient(0, 0, length, 0);
      beam.addColorStop(0, `rgba(${color[0]}, ${color[1]}, ${color[2]}, ${0.05 + chorusPower * 0.1 + beatPulse * 0.12})`);
      beam.addColorStop(0.42, `rgba(${color[0]}, ${color[1]}, ${color[2]}, ${0.025 + chorusPower * 0.07 + beatPulse * 0.08})`);
      beam.addColorStop(1, `rgba(${color[0]}, ${color[1]}, ${color[2]}, 0)`);
      ctx.fillStyle = beam;
      ctx.beginPath();
      ctx.moveTo(radius * 0.4, 0);
      ctx.lineTo(length, Math.sin(width) * length * 0.28);
      ctx.lineTo(length, -Math.sin(width) * length * 0.28);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }

  drawOutboundPulseRings(ctx, {
    theme: 'teto',
    w,
    h,
    cx,
    cy,
    levels,
    profile,
    fxTime,
    sectionPower,
    chorusPower,
    beatPulse,
    palette: [
      [255, 96, 62],
      [255, 153, 54],
      [255, 210, 105],
      [255, 92, 143],
    ],
    // Start at hero progress-ring rim; expand outward from the play button
    baseRadius: radius,
    travelRadius: Math.max(radius * 1.8, Math.min(w, h) * (0.22 + pulseLevel * 0.12 + chorusPower * 0.1)),
    alphaBase: 0.24 + chorusPower * 0.12,
    lineWidth: Math.max(1, (1.15 + pulseLevel * 3.1) * sx),
    life: 0.72,
  });

  const palettes = [
    'rgba(255, 96, 62, 0.6)',
    'rgba(255, 153, 54, 0.52)',
    'rgba(181, 55, 31, 0.44)',
    'rgba(255, 210, 105, 0.4)',
  ];
  TETO_FX_OBJECTS.forEach((obj, i) => {
    const appear = smoothStep(obj.threshold + 0.12, Math.min(1, obj.threshold + 0.58), party * sectionPower + beatPulse * 0.14);
    if (appear <= 0.01) return;
    const pulse = 0.72 + Math.sin(t * (0.72 + (i % 5) * 0.12) + obj.phase) * 0.28;
    const beat = appear * (0.72 + pulse * 0.28);
    const drift = (12 + levels.motion * 30) * sx;
    const x = obj.x * w + Math.sin(t * 0.22 + obj.phase) * drift;
    const y = obj.y * h + Math.cos(t * 0.28 + obj.phase * 0.7) * drift * 0.72;
    if (protectedPoint(x, y)) return;
    const size = obj.size * sx * (0.52 + beat * 1.02);
    const color = palettes[i % palettes.length];
    if (obj.kind === 0) {
      drawDiamond(ctx, x, y, size, t * 0.28 + obj.phase, color, beat * 0.38);
    } else if (obj.kind === 1) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(Math.sin(t * 0.75 + obj.phase) * 0.34);
      ctx.globalAlpha *= beat * 0.36;
      ctx.fillStyle = color;
      const barH = size * (1.25 + party * 1.65);
      roundedBar(ctx, -size * 0.26, -barH / 2, size * 0.52, barH, size * 0.24);
      ctx.restore();
    } else {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(t * 0.28 + obj.phase);
      ctx.globalAlpha *= beat * 0.58;
      ctx.strokeStyle = color;
      ctx.lineWidth = Math.max(1, size * 0.16);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(0, 0, size, -Math.PI * 0.15, Math.PI * (0.75 + party * 0.5));
      ctx.stroke();
      ctx.restore();
    }
  });

  ctx.restore();
}

function drawWaveform(idle = false) {
  if (activeFxTheme() === 'reference-video') return;
  const canvas = $('waveform');
  if (!canvas) return;
  const panel = canvas.closest('.wave-panel') || canvas.parentElement;
  const waveformVisible = !!panel && getComputedStyle(panel).display !== 'none' && panel.offsetParent !== null;
  // Hidden theater waveforms still feed the analyser, but skip all bar painting.
  if (waveformVisible && !waveSizeKey) resizeWaveform(true);
  const ctx = canvas.getContext('2d', { alpha: true });
  const w = canvas.width || 720;
  const h = canvas.height || 120;
  if (!w || !h) return;
  if (waveformVisible) ctx.clearRect(0, 0, w, h);

  waveFrame++;
  const analyseThisFrame = !idle && !audio.paused;

  let gradient = null;
  if (waveformVisible) {
    gradient = ctx.createLinearGradient(0, 0, w, 0);
    if (isDiscoFxActive()) {
      gradient.addColorStop(0, 'rgba(255, 55, 155, 0.42)');
      gradient.addColorStop(0.5, 'rgba(70, 218, 255, 0.95)');
      gradient.addColorStop(1, 'rgba(246, 78, 255, 0.58)');
    } else if (isTeto11FxActive()) {
      gradient.addColorStop(0, 'rgba(255, 91, 54, 0.44)');
      gradient.addColorStop(0.5, 'rgba(70, 218, 255, 0.98)');
      gradient.addColorStop(1, 'rgba(236, 242, 255, 0.58)');
    } else if (isTetoFxActive()) {
      gradient.addColorStop(0, 'rgba(132, 42, 28, 0.32)');
      gradient.addColorStop(0.55, 'rgba(255, 150, 45, 0.98)');
      gradient.addColorStop(1, 'rgba(172, 111, 48, 0.72)');
    } else {
      gradient.addColorStop(0, 'rgba(94, 234, 212, 0.25)');
      gradient.addColorStop(0.5, 'rgba(94, 234, 212, 0.95)');
      gradient.addColorStop(1, 'rgba(253, 230, 138, 0.62)');
    }
  }

  const bins = Math.min(WAVE_BAR_COUNT, Math.max(48, Math.floor(w / 10)));
  ensureWaveBars(bins);
  const isAudible = !!(analyser && waveData && waveTimeData && !audio.paused && analyseThisFrame);
  // Spatial tracks stay on native <audio> (no analyser) — still animate a soft dual-lead viz
  const nativeSpatialViz = !!(spatialActive && prefersNativeAudio() && !analyser && !audio.paused && audio.src);
  if (isAudible) {
    analyser.getFloatFrequencyData(waveData);
    analyser.getByteTimeDomainData(waveTimeData);
  }

  const baseline = h * 0.78;
  const barGap = Math.max(1, Math.round(w / 430));
  const barW = Math.max(3, Math.floor(w / bins) - barGap);
  let rmsEnergy = 0;
  let peakEnergy = 0;
  const bandTargets = new Array(bins).fill(0);
  if (isAudible) {
    // Subsample time-domain for RMS (every 4th sample)
    const step = 4;
    let n = 0;
    for (let i = 0; i < waveTimeData.length; i += step) {
      const centered = (waveTimeData[i] - 128) / 128;
      peakEnergy = Math.max(peakEnergy, Math.abs(centered));
      rmsEnergy += centered * centered;
      n++;
    }
    rmsEnergy = Math.sqrt(rmsEnergy / Math.max(1, n));
    let spectralWeight = 0;
    let spectralSum = 0;
    for (let i = 0; i < bins; i++) {
      const range = waveBandRange(i, bins);
      bandTargets[i] = waveBandEnergyFromRange(range);
      const energy = bandTargets[i] * bandTargets[i];
      spectralWeight += energy;
      spectralSum += range.centerRatio * energy;
    }
    if (spectralWeight > 0.0001) {
      wavePitchFocus = wavePitchFocus * 0.84 + (spectralSum / spectralWeight) * 0.16;
    }
    const targetLevel = normalizedWaveLevel(rmsEnergy, peakEnergy);
    const upwardChange = Math.max(0, targetLevel - lastTetoAmplitude);
    const riseImpulse = smoothStep(0.018, 0.24, upwardChange) * smoothStep(0.1, 0.9, targetLevel);
    tetoRiseEnergy = Math.max(tetoRiseEnergy * 0.9, riseImpulse);
    lastTetoAmplitude = targetLevel;
    const attack = targetLevel > smoothedLevel ? 0.7 : 0.34;
    smoothedLevel = smoothedLevel * (1 - attack) + targetLevel * attack;
  } else if (nativeSpatialViz) {
    // Decorative motion keyed to pose + time — does not touch the audio graph
    const t = currentCalibratedTime();
    const pose = spatialMapCache ? interpolateSpatialPose(spatialMapCache, t) : null;
    const pan = pose ? Math.sin((pose.az * Math.PI) / 180) : 0;
    const elev = pose ? pose.el : 0;
    const pulse = 0.32 + 0.22 * (0.5 + 0.5 * Math.sin(t * 2.4)) + 0.12 * Math.abs(pan) + 0.08 * Math.abs(elev);
    smoothedLevel = smoothedLevel * 0.82 + pulse * 0.18;
    lastTetoAmplitude = pulse;
    tetoRiseEnergy = Math.max(tetoRiseEnergy * 0.88, pulse * 0.35);
    for (let i = 0; i < bins; i++) {
      const x = bins <= 1 ? 0.5 : i / (bins - 1);
      // L-biased female energy + R-biased male shimmer (opposite leads)
      const fWave = 0.55 + 0.45 * Math.sin(t * 3.1 + x * 7 - pan * 1.2);
      const mWave = 0.55 + 0.45 * Math.sin(t * 2.7 + x * 9 + pan * 1.2 + 1.3);
      const side = x < 0.5 ? fWave : mWave;
      bandTargets[i] = clamp(0, 1, (0.22 + 0.55 * Math.abs(side) * pulse) * (0.75 + 0.25 * Math.abs(Math.sin(t + x * 5))));
    }
  } else if (!audio.src) {
    smoothedLevel = smoothedLevel * 0.98 + 0.08 * 0.02;
    tetoRiseEnergy *= 0.86;
    lastTetoAmplitude = 0;
  } else if (audio.paused) {
    tetoRiseEnergy *= 0.86;
  }

  if (waveformVisible) {
    ctx.save();
    ctx.globalAlpha = (!audio.paused && (analyser || nativeSpatialViz)) ? 0.34 + smoothedLevel * 0.22 : 0.18;
    ctx.fillStyle = isTeto11FxActive()
      ? 'rgba(236, 242, 255, 0.42)'
      : isTetoFxActive()
        ? 'rgba(255, 204, 168, 0.36)'
        : 'rgba(235, 235, 240, 0.24)';
    ctx.fillRect(Math.round(w * 0.015), baseline, Math.round(w * 0.97), Math.max(1, Math.round(h * 0.008)));
    ctx.restore();
  }

  const drawAnalysis = isAudible || nativeSpatialViz;
  for (let i = 0; i < bins; i++) {
    if (drawAnalysis) {
      const shape = waveBaseShape(i, bins);
      const center = bandTargets[i];
      const left = bandTargets[Math.max(0, i - 1)];
      const right = bandTargets[Math.min(bins - 1, i + 1)];
      const localAverage = left * 0.25 + center * 0.5 + right * 0.25;
      const localPeak = Math.max(0, center - (left + right) * 0.38);
      const xRatio = bins <= 1 ? 0.5 : i / (bins - 1);
      const pitchProximity = 1 - clamp(0, 1, Math.abs(xRatio - wavePitchFocus) / 0.34);
      const globalGate = smoothStep(0.025, 0.22, smoothedLevel);
      const breathing = Math.pow(smoothedLevel, 0.9);
      const spectrumHeight = center * 0.7 + localAverage * 0.3 + localPeak * 0.5;
      // Native spatial viz is softer so it doesn't look like a fake analyser
      const gain = nativeSpatialViz && !isAudible ? 0.72 : 1;
      const target = (0.006 + breathing * 0.018 + globalGate * spectrumHeight * shape * (1 + pitchProximity * 0.18)) * gain;
      const rate = target > waveBars[i] ? 0.82 : 0.32;
      waveBars[i] = waveBars[i] * (1 - rate) + target * rate;
    } else if (!audio.src) {
      waveBars[i] = waveBars[i] * 0.99 + waveBaseShape(i, bins) * 0.0008;
    }
    if (!waveformVisible) continue;
    const amp = Math.max(0.004, softLimit(Math.max(0, waveBars[i] * WAVE_GAIN), WAVE_SOFT_LIMIT));
    const x = i * (w / bins);
    // Scale bars to baseline (usable height), not full canvas — keeps proportions
    // consistent when the panel is short or tall across songs/layouts.
    const maxBar = Math.max(8, baseline - 2);
    const barH = Math.min(maxBar, Math.max(2, amp * maxBar * 0.92));
    const radius = Math.min(Math.max(2, barW / 2), barH / 2);
    ctx.fillStyle = gradient;
    roundedBar(ctx, x, baseline - barH, barW, barH, radius);
  }

  // Hero level only — do NOT call updatePlaybackVisuals here (was starving the clock)
  const hero = $('hero-play');
  if (hero) hero.style.setProperty('--level', smoothedLevel.toFixed(3));

  // Effects share the throttled visual loop. DDF owns a separate optimized canvas.
  if (
    isNowViewActive()
    && isAnyFxActive()
    && activeFxTheme() !== 'reference-video'
    && !document.body.classList.contains('ddf-theater-active')
  ) {
    drawTetoFx(smoothedLevel);
  }
}

function waveBandEnergyFromRange(range) {
  if (!analyser || !waveData || !range) return 0;
  const {bin0, bin1, centerFreq} = range;
  let sum = 0;
  let peak = 0;
  let count = 0;
  for (let b = bin0; b < bin1; b++) {
    const energy = dbToWaveEnergy(waveData[b]);
    sum += energy;
    peak = Math.max(peak, energy);
    count++;
  }
  const avg = count ? sum / count : 0;
  const peakLift = Math.max(0, peak - avg);
  const presenceBias = centerFreq < 90 ? 0.82
    : centerFreq < 230 ? 1.12
    : centerFreq < 1800 ? 1.02
    : centerFreq < 7200 ? 1.18
    : 0.94;
  return clamp(0, 1, (avg * 0.46 + peak * 0.62 + peakLift * 0.58) * presenceBias);
}

function roundedBar(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.fill();
}

function retryCurrentSongAfterError(el) {
  if (!mediaEventMatchesExpectedSong(el)) return;
  const song = currentSong();
  const attemptSerial = playbackAttemptSerial;
  const intentSerial = playbackIntentSerial;
  const queuedIndex = queueIndex;
  const resumeAt = mediaTransitionPending
    ? pendingMediaStartTime
    : (Number.isFinite(el.currentTime) ? el.currentTime : 0);
  if (playbackRetryCount >= 2) {
    setPlaybackIntent(false);
    playbackFailed = true;
    pauseCalibratedClock(song);
    try {
      el.pause();
      el.removeAttribute('src');
      el.load();
    } catch (_) {}
    mediaTransitionPending = false;
    pendingMediaStartTime = 0;
    resetCalibratedClock(0, song);
    stopProgressClock();
    updatePlaybackVisuals();
    updateFxState();
    showToast('!', `Could not play ${song.title || song.displayName}`);
    return;
  }
  if (!playbackWantsToPlay) return;
  playbackRetryCount++;
  showToast('↻', `Retrying ${song.title || song.displayName} (${playbackRetryCount}/2)`);
  clearTimeout(playbackRetryTimer);
  playbackRetryTimer = setTimeout(() => {
    if (attemptSerial !== playbackAttemptSerial || intentSerial !== playbackIntentSerial || !playbackWantsToPlay
      || queuedIndex !== queueIndex || songClockId() !== songClockId(song) || el !== audio) return;
    const retryUrl = new URL(song.url, window.location.href);
    retryUrl.searchParams.set('_vp_retry', `${Date.now()}-${playbackRetryCount}`);
    try {
      expectMediaForSong(song, retryUrl.href, { pending: true, startTime: resumeAt });
      el.pause();
      el.src = retryUrl.href;
      el.load();
      resetCalibratedClock(resumeAt, song);
      resumeAudioFromCalibratedClock(currentSong(), { preserveIntent: true });
    } catch (err) {
      console.warn('Audio retry setup failed:', err);
    }
  }, 350);
}

function bindAudioElementEvents(el) {
  if (!el || el.dataset.vpBound === '1') return;
  el.dataset.vpBound = '1';
  ['loadstart', 'loadedmetadata', 'canplay', 'play', 'playing', 'pause', 'waiting', 'seeking', 'seeked', 'stalled', 'suspend', 'ended', 'error'].forEach(eventName => {
    el.addEventListener(eventName, () => {
      if (el !== audio) return;
      noteMediaEvent(eventName);
    }, { capture: true });
  });

  // Progress is driven by startProgressClock() while playing — not by visualizer rAF
  // and not only by sparse timeupdate (which feels late under load).
  el.addEventListener('timeupdate', () => {
    if (!audioElementMatchesCurrentSong(el)) return;
    if (!progressTimer) updatePlaybackVisuals();
  });
  el.addEventListener('loadedmetadata', () => {
    if (!mediaEventMatchesExpectedSong(el)) return;
    if (!commitExpectedMedia(el)) syncCalibratedClockToNative();
    updatePlaybackVisuals();
  });
  el.addEventListener('seeking', () => {
    if (!mediaEventMatchesExpectedSong(el)) return;
    syncCalibratedClockToNative(currentSong(), { allowBackward: !!seekTransaction, keepRunning: false });
    syncReferenceVideo(true);
    updatePlaybackVisuals();
  });
  el.addEventListener('seeked', () => {
    if (!mediaEventMatchesExpectedSong(el)) return;
    syncCalibratedClockToNative(currentSong(), { allowBackward: !!seekTransaction, consumePending: true, keepRunning: false });
    syncReferenceVideo(true);
    updatePlaybackVisuals();
    spatialForcePaint = true;
    if (spatialActive) paintSpatialGuide(currentCalibratedTime(), true);
    if (seekTransaction?.finishOnSeeked && Math.abs(nativePlaybackTime() - seekTransaction.targetTime) < 0.1) finishSeekTransaction();
    if (el.paused && isNowViewActive() && (window.SongMotionFx?.track(currentSong())
      || document.body.classList.contains('story-theater-active')
      || document.body.classList.contains('encore-theater-active'))) drawWaveform(true);
  });
  el.addEventListener('ratechange', () => {
    if (!mediaEventMatchesExpectedSong(el)) return;
    pauseCalibratedClock();
    if (!el.paused && !el.seeking && el.readyState >= 3) startCalibratedClock();
  });
  el.addEventListener('waiting', () => {
    if (!mediaEventMatchesExpectedSong(el)) return;
    pauseCalibratedClock();
    syncReferenceVideo();
  });
  el.addEventListener('playing', () => {
    if (!mediaEventMatchesExpectedSong(el)) return;
    startCalibratedClock();
    syncReferenceVideo(true);
  });
  el.addEventListener('ended', () => {
    if (!audioElementMatchesCurrentSong(el)) return;
    pauseCalibratedClock();
    playNext(true);
  });
  el.addEventListener('play', () => {
    if (!mediaEventMatchesExpectedSong(el)) return;
    $('play').textContent = '⏸';
    $('hero-play').classList.add('playing');
    $('hero-play').querySelector('.hero-icon').textContent = '⏸';
    const ddfIcon = $('ddf-play-icon');
    if (ddfIcon) ddfIcon.textContent = '⏸';
    const ombIcon = $('omb-play-icon');
    if (ombIcon) ombIcon.textContent = '⏸';
    const heroStoryIcon = $('hero-story-play-icon');
    if (heroStoryIcon) heroStoryIcon.textContent = '⏸';
    const encoreIcon = $('encore-play-icon');
    if (encoreIcon) encoreIcon.textContent = '⏸';
    const storyIcon = $('story-play-icon');
    if (storyIcon) storyIcon.textContent = '⏸';
    document.body.classList.add('is-playing');
    startProgressClock();
    startWaveform();
    updatePlaybackVisuals();
    updateFxState();
    syncSpatialLoop();
    startDdfFxLoop();
  });
  el.addEventListener('pause', () => {
    if (!mediaEventMatchesExpectedSong(el)) return;
    pauseCalibratedClock();
    $('play').textContent = '▶';
    $('hero-play').classList.remove('playing');
    $('hero-play').querySelector('.hero-icon').textContent = '▶';
    const ddfIcon = $('ddf-play-icon');
    if (ddfIcon) ddfIcon.textContent = '▶';
    const ombIcon = $('omb-play-icon');
    if (ombIcon) ombIcon.textContent = '▶';
    const heroStoryIcon = $('hero-story-play-icon');
    if (heroStoryIcon) heroStoryIcon.textContent = '▶';
    const encoreIcon = $('encore-play-icon');
    if (encoreIcon) encoreIcon.textContent = '▶';
    const storyIcon = $('story-play-icon');
    if (storyIcon) storyIcon.textContent = '▶';
    document.body.classList.remove('is-playing');
    stopProgressClock();
    updatePlaybackVisuals();
    updateFxState();
    drawWaveform(true);
    syncSpatialLoop();
    stopDdfFxLoop();
  });
  el.addEventListener('error', () => {
    if (el !== audio) return;
    console.warn('Audio error for', el.src);
    retryCurrentSongAfterError(el);
  });
}
bindAudioElementEvents(audio);

$('play').addEventListener('click', togglePlay);
$('hero-play').addEventListener('click', togglePlay);
const ddfPlayBtn = $('ddf-play');
if (ddfPlayBtn) ddfPlayBtn.addEventListener('click', togglePlay);
const ombPlayBtn = $('omb-play');
if (ombPlayBtn) ombPlayBtn.addEventListener('click', togglePlay);
const heroStoryPlayBtn = $('hero-story-play');
if (heroStoryPlayBtn) heroStoryPlayBtn.addEventListener('click', togglePlay);
const encorePlayBtn = $('encore-play');
if (encorePlayBtn) encorePlayBtn.addEventListener('click', togglePlay);
const storyPlayBtn = $('story-play');
if (storyPlayBtn) storyPlayBtn.addEventListener('click', togglePlay);
$('next').addEventListener('click', () => playNext(false));
$('prev').addEventListener('click', playPrev);
$('shuffle').addEventListener('click', toggleShuffle);
$('loop').addEventListener('click', cycleLoop);
$('refresh').addEventListener('click', loadLibrary);
bindLibraryActionGuards();

const seekEl = $('seek');
let seekPointerActive = false;

function handleSeekPreview() {
  const targetTime = seekTargetFromControl();
  if (targetTime === null) return;
  previewSeekTarget(targetTime);
}

function handleSeekCommit() {
  if (!seekTransaction) return;
  if (seekTransaction.finishOnSeeked) return;
  commitSeekTransaction(true);
}

function seekTargetFromInitialPointer(event) {
  const duration = effectiveDuration();
  const rect = seekEl.getBoundingClientRect();
  if (!duration || rect.width <= 0 || !Number.isFinite(event.clientX)) return null;
  return clamp(0, duration, ((event.clientX - rect.left) / rect.width) * duration);
}

function beginSeekPointer(event) {
  if (event.button !== undefined && event.button !== 0) return;
  seekPointerActive = true;
  const targetTime = seekTargetFromInitialPointer(event);
  if (targetTime === null) {
    beginSeekTransaction();
    return;
  }
  const duration = effectiveDuration();
  seekEl.value = String((targetTime / duration) * 100);
  previewSeekTarget(targetTime);
}

function finishSeekPointer() {
  if (!seekPointerActive && !seekTransaction) return;
  seekPointerActive = false;
  handleSeekCommit();
}

function cancelSeekPointer() {
  if (!seekPointerActive && !seekTransaction) return;
  seekPointerActive = false;
  handleSeekCommit();
}

seekEl.addEventListener('pointerdown', beginSeekPointer);
seekEl.addEventListener('input', handleSeekPreview);
seekEl.addEventListener('change', handleSeekCommit);
seekEl.addEventListener('pointerup', finishSeekPointer);
seekEl.addEventListener('pointercancel', cancelSeekPointer);
seekEl.addEventListener('blur', cancelSeekPointer);
window.addEventListener('pointerup', finishSeekPointer, true);

function updateVolumeIcon(volume = playerVolume) {
  const iconEl = document.querySelector('.volume span');
  if (!iconEl) return;
  const pct = Math.round(volume * 100);
  iconEl.textContent = pct === 0 ? '🔇' : pct < 50 ? '🔉' : '🔊';
}

function setPlayerVolume(value, notify = false) {
  playerVolume = parseVolume(value, playerVolume);
  writeSetting('vp_volume', playerVolume.toString());
  const volumeEl = $('volume');
  if (volumeEl) volumeEl.value = playerVolume.toString();
  if (outputGain && audioCtx?.state === 'running') {
    outputGain.gain.cancelScheduledValues(audioCtx.currentTime);
    outputGain.gain.setTargetAtTime(playerVolume, audioCtx.currentTime, 0.015);
    audio.volume = 1;
  } else {
    audio.volume = playerVolume;
  }
  updateVolumeIcon(playerVolume);
  updateTimingDebug();
  if (notify) {
    const pct = Math.round(playerVolume * 100);
    const icon = pct === 0 ? '🔇' : pct < 50 ? '🔉' : '🔊';
    showToast(icon, `Volume ${pct}%`);
  }
}

async function resetAudioOutput() {
  const song = currentSong();
  const wasPlaying = playbackWantsToPlay || !audio.paused;
  const wasMuted = audio.muted;
  const volume = playerVolume;
  setPlaybackIntent(wasPlaying);
  audioGraphError = '';
  // Full native restore if graph was attached (also helps spatial HQ path)
  if (audioSource || analyser) recreateAudioElementForNativePath();
  audio.muted = wasMuted;
  setPlayerVolume(volume, false);
  const operation = capturePlaybackOperation();
  const isCurrent = () => playbackOperationIsCurrent(operation);
  try {
    if (song && wasPlaying) {
      const resumed = await resumeAudioFromCalibratedClock(song, { preserveIntent: true });
      if (resumed === false && isCurrent()) throw new Error('Playback could not be restored');
    } else if (song && !usesNativeAudioPath(song)) {
      await primeAudioContextForGesture();
      if (!isCurrent()) return;
      await activateAudioGraphIfPossible(isCurrent);
    }
    if (!isCurrent()) return;
    updateTimingDebug();
    showToast('🔊', audioGraphError && !audioGraphError.startsWith('native-')
      ? 'Audio reset needs attention. See audio diagnostics.' : 'Audio reset');
  } catch (err) {
    if (!isCurrent()) return;
    rememberAudioGraphError(err);
    showToast('!', 'Audio reset failed. Your volume setting was preserved.');
  }
}

const volumeEl = $('volume');
volumeEl.value = playerVolume.toString();
setPlayerVolume(playerVolume, false);
volumeEl.addEventListener('input', (e) => setPlayerVolume(e.target.value, true));
volumeEl.addEventListener('change', (e) => setPlayerVolume(e.target.value, true));
['pointerdown', 'mousedown', 'touchstart', 'click'].forEach(type => {
  volumeEl.addEventListener(type, (e) => e.stopPropagation(), {capture: true});
});

const settingsToggle = $('settings-toggle');
const settingsMenu = $('settings-menu');
const tetoFxCheckbox = $('teto-fx-enabled');
const timingDebugCheckbox = $('timing-debug-enabled');
const audioResetButton = $('audio-reset');
const settingsBackdrop = $('settings-backdrop');
if (tetoFxCheckbox) tetoFxCheckbox.checked = tetoFxEnabled;
if (timingDebugCheckbox) timingDebugCheckbox.checked = timingDebugEnabled;

function setQuickMenuOpen(open) {
  if (!settingsMenu) return;
  settingsMenu.classList.toggle('hidden', !open);
  settingsToggle?.setAttribute('aria-expanded', open ? 'true' : 'false');
}
function quickMenuOpen() {
  return !!settingsMenu && !settingsMenu.classList.contains('hidden');
}
function openSettingsPanel() {
  setQuickMenuOpen(false);
  settingsBackdrop?.classList.remove('hidden');
  $('settings-close')?.focus();
}
function closeSettingsPanel(returnFocus = true) {
  if (!settingsBackdrop || settingsBackdrop.classList.contains('hidden')) return;
  settingsBackdrop.classList.add('hidden');
  if (returnFocus) settingsToggle?.focus();
}

if (settingsToggle && settingsMenu) {
  settingsToggle.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    setQuickMenuOpen(!quickMenuOpen());
  });
  settingsMenu.addEventListener('pointerdown', (e) => e.stopPropagation());
  settingsMenu.addEventListener('click', (e) => e.stopPropagation());
  document.addEventListener('click', (e) => {
    if (quickMenuOpen() && !settingsMenu.contains(e.target) && e.target !== settingsToggle) setQuickMenuOpen(false);
  });
}
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  if (settingsBackdrop && !settingsBackdrop.classList.contains('hidden')) closeSettingsPanel();
  else if (quickMenuOpen()) {
    setQuickMenuOpen(false);
    settingsToggle?.focus();
  } else if (libraryFilterEditing && $('view-library')?.classList.contains('active')) {
    setLibraryFilterEditing(false);
  }
});
$('settings-open')?.addEventListener('click', openSettingsPanel);
$('settings-close')?.addEventListener('click', () => closeSettingsPanel());
settingsBackdrop?.addEventListener('click', (event) => {
  if (event.target === settingsBackdrop) closeSettingsPanel();
});
// Lyric studio replaces the current view, so focus stays with the studio rather than the gear.
$('lyrics-open')?.addEventListener('click', () => closeSettingsPanel(false));

applyAccessibilityOptions();
buildAppearanceControls();
$('appearance-open')?.addEventListener('click', () => {
  // Appearance is the panel's first section, so focusing the current theme is enough.
  openSettingsPanel();
  document.querySelector('input[name="appearance-look"]:checked')?.focus({ preventScroll: true });
});
SYSTEM_REDUCED_MOTION.addEventListener?.('change', () => {
  applyAccessibilityOptions();
  updateFxState();
});
[['a11y-large-text', 'largeText'], ['a11y-reduce-motion', 'motion'], ['a11y-high-contrast', 'highContrast']]
  .forEach(([id, option]) => {
    $(id)?.addEventListener('change', (event) => setAccessibilityOption(option, event.target.checked));
  });

if (tetoFxCheckbox) {
  tetoFxCheckbox.addEventListener('change', () => {
    setTetoFxEnabled(tetoFxCheckbox.checked);
    publishDesktopEffectsState(true);
  });
}
if (timingDebugCheckbox) {
  timingDebugCheckbox.addEventListener('change', () => {
    timingDebugEnabled = timingDebugCheckbox.checked;
    writeSetting('vp_timing_debug_enabled', timingDebugEnabled ? 'true' : 'false');
    updateTimingDebug();
  });
}
if (audioResetButton) audioResetButton.addEventListener('click', resetAudioOutput);

const equalizerOpenButton = $('equalizer-open');
const equalizerBackdrop = $('equalizer-backdrop');
const equalizerCloseButton = $('equalizer-close');
function openEqualizer() {
  setQuickMenuOpen(false);
  equalizerBackdrop?.classList.remove('hidden');
  renderEqualizerUi();
}
function closeEqualizer() {
  equalizerBackdrop?.classList.add('hidden');
}
if (equalizerOpenButton) equalizerOpenButton.addEventListener('click', openEqualizer);
if (equalizerCloseButton) equalizerCloseButton.addEventListener('click', closeEqualizer);
if (equalizerBackdrop) {
  equalizerBackdrop.addEventListener('click', event => {
    if (event.target === equalizerBackdrop) closeEqualizer();
  });
}
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !equalizerBackdrop?.classList.contains('hidden')) closeEqualizer();
});
document.querySelectorAll('[data-eq-mode]').forEach(button => {
  button.addEventListener('click', () => {
    eqEditMode = button.dataset.eqMode;
    renderEqualizerUi();
  });
});
const eqEnabledCheckbox = $('eq-enabled');
if (eqEnabledCheckbox) {
  eqEnabledCheckbox.addEventListener('change', () => {
    updateEditableEqProfile(profile => { profile.enabled = eqEnabledCheckbox.checked; });
  });
}
const eqPresetSelect = $('eq-preset');
if (eqPresetSelect) {
  eqPresetSelect.addEventListener('change', () => {
    const preset = EQ_PRESETS[eqPresetSelect.value];
    if (!preset) return;
    updateEditableEqProfile(profile => {
      profile.enabled = true;
      profile.preamp = preset.preamp;
      profile.gains = preset.gains.slice();
    });
  });
}
const eqResetButton = $('eq-reset');
if (eqResetButton) {
  eqResetButton.addEventListener('click', () => {
    updateEditableEqProfile(profile => {
      profile.enabled = false;
      profile.preamp = 0;
      profile.gains = EQ_BANDS.map(() => 0);
    });
  });
}
buildEqualizerBands();
renderEqualizerUi();

// Force a full page reload with a unique query so iOS/GitHub Pages can't serve stale JS/CSS/images
const forceReloadButton = $('force-reload');
if (forceReloadButton) {
  forceReloadButton.addEventListener('click', () => {
    const u = new URL(window.location.href);
    u.searchParams.set('_vp', String(Date.now()));
    window.location.replace(u.toString());
  });
}
const buildMeta = document.querySelector('meta[name="vp-build"]');
const buildLabel = $('vp-build-label');
if (buildLabel) {
  buildLabel.textContent = buildMeta?.content || 'unknown';
}

$('search').addEventListener('input', (e) => renderLibrary(e.target.value));

document.querySelectorAll('.collection-tab').forEach(button => {
  button.addEventListener('click', () => setActiveCollection(button.dataset.collection));
});

// Saved library filters
$('library-filter-select')?.addEventListener('change', (event) => {
  if (event.target.value === '__new') createLibraryFilter();
  else setActiveLibraryFilter(event.target.value);
});
$('library-filter-edit')?.addEventListener('click', () => setLibraryFilterEditing(!libraryFilterEditing));
$('library-filter-done')?.addEventListener('click', () => setLibraryFilterEditing(false));
$('library-filter-show-all')?.addEventListener('click', () => setListedSongsShown(true));
$('library-filter-hide-all')?.addEventListener('click', () => setListedSongsShown(false));
$('library-filter-delete')?.addEventListener('click', deleteActiveLibraryFilter);
$('library-filter-name')?.addEventListener('input', (event) => {
  const filter = activeLibraryFilter();
  if (!filter) return;
  filter.name = event.target.value.trim().slice(0, 40) || 'Untitled filter';
  saveLibraryFilters();
  renderLibraryFilterControls();
});
$('library-filter-name')?.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') setLibraryFilterEditing(false);
});
$('library-filter-new')?.addEventListener('change', (event) => {
  const filter = activeLibraryFilter();
  if (!filter) return;
  setLibraryFilterNewSongs(filter, event.target.value, librarySongPaths());
  saveLibraryFilters();
});
[['library-filter-notice-show', true], ['library-filter-notice-keep', false]].forEach(([id, shown]) => {
  $(id)?.addEventListener('click', () => {
    const filter = activeLibraryFilter();
    if (!filter) return;
    setLibraryFilterSongs(filter, newSongsHiddenByFilter(filter, librarySongPaths()), shown);
    saveLibraryFilters();
    renderCollectionFilters();
    renderLibrary($('search').value);
  });
});

document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    switchView(tab.dataset.view);
  });
});

$('new-playlist').addEventListener('click', () => createPlaylistFromInput($('new-playlist-name')));
$('new-playlist-name').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') createPlaylistFromInput(e.currentTarget);
});
$('toggle-playlists-collapse').addEventListener('click', () => {
  const names = orderedPlaylistNames();
  const shouldCollapse = names.some(name => !collapsedPlaylists.has(name));
  collapsedPlaylists = shouldCollapse ? new Set(names) : new Set();
  if (shouldCollapse) openPlaylistAdder = null;
  savePlaylistLayout();
  renderPlaylists();
});

function createPlaylistFromInput(input, songToAdd = null) {
  const name = (input?.value || '').trim();
  if (!name) return null;
  deletedDefaultPlaylists.delete(name);
  if (!Object.hasOwn(playlists, name)) {
    playlists[name] = [];
    playlistOrder.push(name);
  }
  if (songToAdd && !playlists[name].some(id => refMatchesSong(id, songToAdd))) {
    playlists[name].push(songRef(songToAdd));
  }
  savePlaylists();
  if (input) input.value = '';
  renderPlaylists();
  renderPlaylistActionPanel();
  return name;
}

function playlistHasSong(name, song) {
  return !!playlists[name]?.some(id => refMatchesSong(id, song));
}

function addSongToPlaylist(name, song) {
  if (!song) return false;
  if (!playlists[name]) {
    playlists[name] = [];
    playlistOrder.push(name);
  }
  if (playlistHasSong(name, song)) return false;
  playlists[name].push(songRef(song));
  savePlaylists();
  renderPlaylists();
  renderPlaylistActionPanel();
  showToast('+', `Added ${song.title || song.displayName}`);
  return true;
}

function reorderPlaylistSong(name, fromIdx, targetIdx) {
  const songs = playlists[name];
  if (!songs || fromIdx < 0 || fromIdx >= songs.length) return false;
  if (targetIdx === fromIdx || targetIdx === fromIdx + 1) return false;
  let insertAt = Math.max(0, Math.min(targetIdx, songs.length));
  const [songId] = songs.splice(fromIdx, 1);
  if (fromIdx < insertAt) insertAt -= 1;
  songs.splice(insertAt, 0, songId);
  savePlaylists();
  renderPlaylists();
  return true;
}

function movePlaylistSong(name, fromIdx, direction) {
  const targetIdx = direction < 0 ? fromIdx - 1 : fromIdx + 2;
  if (reorderPlaylistSong(name, fromIdx, targetIdx)) {
    showToast('↕', pendingStorageWrites.size ? 'Playlist order changed - not saved' : 'Playlist order saved');
  }
}

function reorderPlaylistCard(name, targetIdx) {
  const names = orderedPlaylistNames();
  const fromIdx = names.indexOf(name);
  if (fromIdx < 0 || targetIdx === fromIdx || targetIdx === fromIdx + 1) return false;
  let insertAt = Math.max(0, Math.min(targetIdx, names.length));
  const [moved] = names.splice(fromIdx, 1);
  if (fromIdx < insertAt) insertAt -= 1;
  names.splice(insertAt, 0, moved);
  playlistOrder = names;
  savePlaylistLayout();
  renderPlaylists();
  return true;
}

function movePlaylistCard(name, direction) {
  const names = orderedPlaylistNames();
  const fromIdx = names.indexOf(name);
  const targetIdx = direction < 0 ? fromIdx - 1 : fromIdx + 2;
  if (reorderPlaylistCard(name, targetIdx)) showToast('↕', pendingStorageWrites.size ? 'Playlist order changed - not saved' : 'Playlist order saved');
}

function startAddToPlaylistFlow(libIdx) {
  pendingPlaylistSongIdx = libIdx;
  switchView('playlists');
  renderPlaylistActionPanel();
  setTimeout(() => $('playlist-action-panel')?.scrollIntoView({block: 'nearest'}), 0);
}

function renderPlaylistActionPanel() {
  const panel = $('playlist-action-panel');
  if (!panel) return;
  const song = library[pendingPlaylistSongIdx];
  if (!song) {
    panel.classList.add('hidden');
    return;
  }
  panel.classList.remove('hidden');
  $('playlist-action-title').textContent = songLabel(song);
  const options = $('playlist-action-options');
  options.innerHTML = '';
  const names = orderedPlaylistNames();
  if (names.length === 0) {
    const note = document.createElement('div');
    note.className = 'empty';
    note.style.padding = '6px 0';
    note.style.textAlign = 'left';
    note.textContent = 'No playlists yet. Create one below and this song will be added.';
    options.appendChild(note);
  } else {
    names.forEach(name => {
      const button = document.createElement('button');
      const already = playlists[name].some(id => refMatchesSong(id, song));
      button.type = 'button';
      button.classList.toggle('on', already);
      button.textContent = already ? `✓ ${name}` : `+ ${name}`;
      button.addEventListener('click', () => {
        if (already) {
          playlists[name] = playlists[name].filter(id => !refMatchesSong(id, song));
        } else {
          playlists[name].push(songRef(song));
        }
        savePlaylists();
        renderPlaylists();
        renderPlaylistActionPanel();
      });
      options.appendChild(button);
    });
  }
}

$('playlist-action-create').addEventListener('click', () => {
  const song = library[pendingPlaylistSongIdx];
  createPlaylistFromInput($('playlist-action-name'), song);
});
$('playlist-action-name').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    const song = library[pendingPlaylistSongIdx];
    createPlaylistFromInput(e.currentTarget, song);
  }
});
$('playlist-action-cancel').addEventListener('click', () => {
  pendingPlaylistSongIdx = null;
  renderPlaylistActionPanel();
});

function renderPlaylists() {
  renderPlaylistActionPanel();
  const container = $('playlists-container');
  container.innerHTML = '';
  const names = orderedPlaylistNames();
  const collapseAllButton = $('toggle-playlists-collapse');
  if (collapseAllButton) {
    const allCollapsed = names.length > 0 && names.every(name => collapsedPlaylists.has(name));
    collapseAllButton.textContent = allCollapsed ? 'Expand all' : 'Collapse all';
  }
  if (names.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'empty';
    empty.textContent = 'No playlists yet. Click "+ New playlist" to create one.';
    container.appendChild(empty);
    return;
  }
  names.forEach((name, playlistIndex) => {
    const songs = playlists[name];
    const card = document.createElement('div');
    const isCollapsed = collapsedPlaylists.has(name);
    card.className = `playlist-card${isCollapsed ? ' collapsed' : ''}`;
    card.dataset.playlistName = name;
    card.innerHTML = `
      <div class="playlist-header">
        <button class="playlist-card-handle" draggable="true" title="Drag playlist">☰</button>
        <button class="playlist-collapse" title="${isCollapsed ? 'Expand' : 'Collapse'} playlist" aria-expanded="${isCollapsed ? 'false' : 'true'}">${isCollapsed ? '▸' : '▾'}</button>
        <span class="playlist-name"></span>
        <span class="playlist-count"></span>
        <span class="playlist-card-move">
          <button class="playlist-up" title="Move playlist up" ${playlistIndex === 0 ? 'disabled' : ''}>↑</button>
          <button class="playlist-down" title="Move playlist down" ${playlistIndex === names.length - 1 ? 'disabled' : ''}>↓</button>
        </span>
        <button class="playlist-add">+ Add songs</button>
        <button class="playlist-play">Play</button>
        <button class="playlist-shuffle">Shuffle</button>
        <button class="playlist-delete">Delete</button>
      </div>
      <div class="playlist-body${isCollapsed ? ' hidden' : ''}">
        <div class="playlist-adder hidden">
          <input class="playlist-adder-search" type="text" placeholder="Search library">
          <div class="playlist-adder-results"></div>
        </div>
        <ul class="playlist-songs"></ul>
      </div>
    `;
    card.querySelector('.playlist-name').textContent = name;
    card.querySelector('.playlist-card-handle').setAttribute('aria-label', 'Drag ' + name);
    card.querySelector('.playlist-count').textContent =
      `${songs.length} song${songs.length === 1 ? '' : 's'}`;
    const playButton = card.querySelector('.playlist-play');
    const shuffleButton = card.querySelector('.playlist-shuffle');
    const deleteButton = card.querySelector('.playlist-delete');
    const addButton = card.querySelector('.playlist-add');
    const collapseButton = card.querySelector('.playlist-collapse');
    const cardHandle = card.querySelector('.playlist-card-handle');
    const moveUpButton = card.querySelector('.playlist-up');
    const moveDownButton = card.querySelector('.playlist-down');
    [addButton, playButton, shuffleButton, deleteButton, collapseButton, moveUpButton, moveDownButton].forEach(button => {
      button.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        e.stopPropagation();
      });
    });
    collapseButton.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (collapsedPlaylists.has(name)) collapsedPlaylists.delete(name);
      else collapsedPlaylists.add(name);
      if (collapsedPlaylists.has(name) && openPlaylistAdder === name) openPlaylistAdder = null;
      savePlaylistLayout();
      renderPlaylists();
    });
    moveUpButton.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      movePlaylistCard(name, -1);
    });
    moveDownButton.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      movePlaylistCard(name, 1);
    });
    cardHandle.addEventListener('dragstart', (e) => {
      playlistCardDragState = {name, index: playlistIndex};
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', name);
      requestAnimationFrame(() => card.classList.add('dragging'));
    });
    cardHandle.addEventListener('dragend', () => {
      card.classList.remove('dragging');
      document.querySelectorAll('.playlist-card.drag-over-before, .playlist-card.drag-over-after').forEach(item => {
        item.classList.remove('drag-over-before', 'drag-over-after');
      });
      playlistCardDragState = null;
    });
    card.addEventListener('dragover', (e) => {
      if (!playlistCardDragState || playlistCardDragState.name === name) return;
      e.preventDefault();
      e.dataTransfer.dropEffect = 'move';
      const after = e.clientY > card.getBoundingClientRect().top + card.offsetHeight / 2;
      card.classList.toggle('drag-over-before', !after);
      card.classList.toggle('drag-over-after', after);
    });
    card.addEventListener('dragleave', (e) => {
      if (card.contains(e.relatedTarget)) return;
      card.classList.remove('drag-over-before', 'drag-over-after');
    });
    card.addEventListener('drop', (e) => {
      if (!playlistCardDragState || playlistCardDragState.name === name) return;
      e.preventDefault();
      e.stopPropagation();
      const after = e.clientY > card.getBoundingClientRect().top + card.offsetHeight / 2;
      const targetIdx = after ? playlistIndex + 1 : playlistIndex;
      const movedName = playlistCardDragState.name;
      playlistCardDragState = null;
      if (reorderPlaylistCard(movedName, targetIdx)) showToast('↕', pendingStorageWrites.size ? 'Playlist order changed - not saved' : 'Playlist order saved');
    });
    addButton.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      collapsedPlaylists.delete(name);
      openPlaylistAdder = openPlaylistAdder === name ? null : name;
      savePlaylistLayout();
      renderPlaylists();
    });
    playButton.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      playPlaylist(name, 0, false);
    });
    shuffleButton.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      playPlaylist(name, 0, true);
    });
    deleteButton.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      delete playlists[name];
      if (Object.hasOwn(DEFAULT_PLAYLISTS, name)) deletedDefaultPlaylists.add(name);
      playlistOrder = playlistOrder.filter(item => item !== name);
      collapsedPlaylists.delete(name);
      savePlaylists();
      renderPlaylists();
      renderPlaylistActionPanel();
      showToast('×', `Deleted ${name}`);
    });
    renderPlaylistAdder(card, name);
    const ul = card.querySelector('.playlist-songs');
    ul.addEventListener('dragover', (e) => {
      if (!playlistDragState || playlistDragState.name !== name) return;
      e.preventDefault();
      e.dataTransfer.dropEffect = 'move';
    });
    ul.addEventListener('drop', (e) => {
      if (!playlistDragState || playlistDragState.name !== name) return;
      if (e.target.closest('.playlist-song')) return;
      e.preventDefault();
      if (reorderPlaylistSong(name, playlistDragState.index, songs.length)) {
        showToast('↕', pendingStorageWrites.size ? 'Playlist order changed - not saved' : 'Playlist order saved');
      }
    });
    if (songs.length === 0) {
      const li = document.createElement('li');
      li.style.padding = '8px 10px';
      li.style.color = 'var(--fg-faint)';
      li.style.fontSize = '13px';
      li.textContent = 'Empty. Use Add songs above to build this playlist.';
      ul.appendChild(li);
    } else {
      songs.forEach((songId, i) => {
        const libIdx = findSongIndex(songId);
        const li = document.createElement('li');
        li.className = 'playlist-song';
        li.dataset.playlist = name;
        li.dataset.libIdx = libIdx;
        li.dataset.playlistIdx = i;
        li.draggable = true;
        const missingName = String(songId).split('/').pop();
        li.innerHTML = `
          <span class="drag-handle" title="Drag to reorder">☰</span>
          <span class="col-num">${i + 1}</span>
          <span class="song-art" aria-hidden="true"></span>
          <span class="title song-name"></span>
          <span class="playlist-move">
            <button class="move-up" title="Move up" ${i === 0 ? 'disabled' : ''}>↑</button>
            <button class="move-down" title="Move down" ${i === songs.length - 1 ? 'disabled' : ''}>↓</button>
          </span>
          <button class="remove" title="Remove from playlist">×</button>
        `;
        if (libIdx >= 0) {
          fillSongName(li.querySelector('.title'), library[libIdx]);
          paintSongArt(li.querySelector('.song-art'), library[libIdx]);
        } else {
          li.querySelector('.title').textContent = `${missingName} (missing)`;
          li.querySelector('.title').style.color = 'var(--fg-faint)';
          li.querySelector('.song-art').style.visibility = 'hidden';
        }
        li.addEventListener('click', (e) => {
          if (e.target.closest('button') || e.target.closest('.drag-handle')) return;
          if (libIdx >= 0) playPlaylist(name, i, false);
        });
        li.addEventListener('dragstart', (e) => {
          playlistDragState = {name, index: i};
          e.dataTransfer.effectAllowed = 'move';
          e.dataTransfer.setData('text/plain', `${name}:${i}`);
          requestAnimationFrame(() => li.classList.add('dragging'));
        });
        li.addEventListener('dragend', () => {
          li.classList.remove('dragging');
          li.classList.remove('drag-over');
          playlistDragState = null;
        });
        li.addEventListener('dragover', (e) => {
          if (!playlistDragState || playlistDragState.name !== name) return;
          e.preventDefault();
          e.dataTransfer.dropEffect = 'move';
          li.classList.add('drag-over');
        });
        li.addEventListener('dragleave', () => li.classList.remove('drag-over'));
        li.addEventListener('drop', (e) => {
          if (!playlistDragState || playlistDragState.name !== name) return;
          e.preventDefault();
          e.stopPropagation();
          li.classList.remove('drag-over');
          const rect = li.getBoundingClientRect();
          const after = e.clientY > rect.top + rect.height / 2;
          const targetIdx = after ? i + 1 : i;
          if (reorderPlaylistSong(name, playlistDragState.index, targetIdx)) {
            showToast('↕', pendingStorageWrites.size ? 'Playlist order changed - not saved' : 'Playlist order saved');
          }
        });
        li.querySelectorAll('button').forEach(button => {
          button.addEventListener('pointerdown', (e) => {
            e.preventDefault();
            e.stopPropagation();
          });
        });
        li.querySelector('.move-up').addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          movePlaylistSong(name, i, -1);
        });
        li.querySelector('.move-down').addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          movePlaylistSong(name, i, 1);
        });
        const removeButton = li.querySelector('.remove');
        removeButton.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          songs.splice(i, 1);
          savePlaylists();
          renderPlaylists();
        });
        ul.appendChild(li);
      });
    }
    container.appendChild(card);
  });
}

function renderPlaylistAdder(card, name) {
  const adder = card.querySelector('.playlist-adder');
  const search = card.querySelector('.playlist-adder-search');
  const results = card.querySelector('.playlist-adder-results');
  const isOpen = openPlaylistAdder === name;
  adder.classList.toggle('hidden', !isOpen);
  card.querySelector('.playlist-add').classList.toggle('on', isOpen);
  if (!isOpen) return;

  const query = playlistAdderQueries[name] || '';
  search.value = query;
  search.addEventListener('input', () => {
    playlistAdderQueries[name] = search.value;
    renderPlaylistAdderResults(results, name, search.value);
  });
  renderPlaylistAdderResults(results, name, query);
}

function renderPlaylistAdderResults(results, name, query) {
  const q = query.trim().toLowerCase();
  const candidates = library
    .filter(song => !playlistHasSong(name, song))
    .filter(song => !q || `${song.displayName} ${songLabel(song)} ${song.collectionLabel}`.toLowerCase().includes(q))
    .sort((a, b) => songTitleText(a).localeCompare(songTitleText(b), undefined, { sensitivity: 'base', numeric: true }));

  results.innerHTML = '';
  results.setAttribute('role', 'list');
  results.setAttribute('aria-label', 'Songs to add');
  if (!library.length) {
    const empty = document.createElement('div');
    empty.className = 'playlist-adder-empty';
    empty.textContent = 'Library is still loading.';
    results.appendChild(empty);
    return;
  }
  if (candidates.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'playlist-adder-empty';
    empty.textContent = q ? 'No matching songs left to add.' : 'Every library song is already in this playlist.';
    results.appendChild(empty);
    return;
  }

  // Every match is listed; the box scrolls (it used to stop at 60 songs).
  const count = document.createElement('div');
  count.className = 'playlist-adder-count';
  count.setAttribute('role', 'status');
  count.textContent = `${candidates.length} song${candidates.length === 1 ? '' : 's'}${q ? ' found' : ' to add'}`;
  results.appendChild(count);
  candidates.forEach(song => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'playlist-adder-song';
    button.setAttribute('role', 'listitem');
    button.setAttribute('aria-label', `Add ${songLabel(song)}`);
    button.innerHTML =
      `<span class="song-art" aria-hidden="true"></span>` +
      `<span class="song-name"></span>` +
      `<span class="playlist-adder-song-plus" aria-hidden="true">+</span>`;
    paintSongArt(button.querySelector('.song-art'), song);
    fillSongName(button.querySelector('.song-name'), song);
    button.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      addSongToPlaylist(name, song);
    });
    results.appendChild(button);
  });
}

function playPlaylist(name, startIdx = 0, shuffle = false) {
  const songIds = playlists[name];
  if (!songIds || songIds.length === 0) return;
  const playable = songIds
    .map((id, playlistIdx) => ({ libIdx: findSongIndex(id), playlistIdx }))
    .filter(entry => entry.libIdx >= 0);
  const missingCount = songIds.length - playable.length;
  if (playable.length === 0) {
    showToast('!', 'No playable songs in this playlist.');
    return;
  }
  if (missingCount > 0) {
    showToast('!', `${missingCount} missing playlist ${missingCount === 1 ? 'song' : 'songs'} kept in place`);
  }
  queue = playable.map(entry => entry.libIdx);
  currentPlaylist = name;
  if (shuffle) {
    const orderedQueue = queue.slice();
    for (let i = queue.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [queue[i], queue[j]] = [queue[j], queue[i]];
    }
    queueIndex = 0;
    shuffled = true;
    $('shuffle').classList.add('on');
    unshuffledQueue = orderedQueue;
  } else {
    const targetQueueIndex = playable.findIndex(entry => entry.playlistIdx === startIdx);
    queueIndex = targetQueueIndex >= 0 ? targetQueueIndex : 0;
    shuffled = false;
    $('shuffle').classList.remove('on');
    unshuffledQueue = null;
  }
  playCurrent();
}

document.addEventListener('keydown', (e) => {
  if (['INPUT', 'TEXTAREA', 'BUTTON', 'SELECT'].includes(e.target.tagName)) return;
  if (e.code === 'Space') { e.preventDefault(); togglePlay(); }
  else if (e.code === 'ArrowRight' && e.shiftKey) { e.preventDefault(); playNext(false); }
  else if (e.code === 'ArrowLeft' && e.shiftKey) { e.preventDefault(); playPrev(); }
  else if (e.code === 'KeyL' && !e.metaKey && !e.ctrlKey) { e.preventDefault(); cycleLoop(); }
  else if (e.code === 'KeyS' && !e.metaKey && !e.ctrlKey) { e.preventDefault(); toggleShuffle(); }
});

window.addEventListener('resize', () => {
  scheduleNowLayoutSync();
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) stopDdfFxLoop();
  else startDdfFxLoop();
  syncPlaybackLoopsToVisibility();
});
if (typeof ResizeObserver !== 'undefined') {
  const wavePanel = $('waveform')?.closest('.wave-panel');
  if (wavePanel) new ResizeObserver(() => scheduleNowLayoutSync()).observe(wavePanel);
}
// Initial measure after first paint (DOM may not have final grid sizes yet)
$('storage-retry').addEventListener('click', retryPendingStorageWrites);
$('storage-download').addEventListener('click', downloadStorageRecovery);
renderStorageStatus();
window.LyricWorkbench?.init({
  song: currentSong,
  time: currentCalibratedTime,
  duration: effectiveDuration,
  fxEnabled: () => tetoFxEnabled,
  nowVisible: isNowViewActive,
  open: () => switchView('lyrics'),
  showPreview: () => switchView('now'),
  seek: time => { previewSeekTarget(time); commitSeekTransaction(); },
});
scheduleNowLayoutSync();
updateFxState();
publishDesktopEffectsState(true);
loadSpatialMap(); // embed into cache immediately
preloadSpatialMaps(); // warm jumpy/traveling-voices map
loadSongCovers();
loadLibrary();
