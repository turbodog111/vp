// Music-video scenes: each is a pure function of media time and the recording's
// measured data. Pausing, seeking and replaying reproduce the same frame; the
// drawing work stays bounded; reduced motion holds one still frame per section.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const crypto = require('node:crypto');
const root = path.resolve(__dirname, '..');
const read = file => JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
const kit = require('../mv-kit.js');
const scenes = {
  MesmerizerFx: require('../mesmerizer-fx.js'),
  KuuFx: require('../kuu-fx.js'),
  FreeFx: require('../free-fx.js'),
  DemonsFx: require('../demons-fx.js'),
  JoyFx: require('../joy-fx.js'),
  MyWayFx: require('../my-way-fx.js'),
};

const recordings = [
  { key: 'mesmerizer-original', file: 'songs/32ki feat. Hatsune Miku & Kasane Teto SV - Mesmerizer (Japanese Original).m4a' },
  { key: 'mesmerizer-stetson', file: 'songs/Will Stetson & rachie - Mesmerizer (Official English Version).m4a' },
  { key: 'mesmerizer-artsy', file: 'songs/Artsythesecond feat. Razaplays - Mesmerizer (English Cover).m4a' },
  { key: 'kuu-ni-naru', file: 'songs/MIMI feat. Hatsune Miku & KAFU - Kuu ni Naru.m4a' },
  { key: 'kuu-ni-naru-okosama', file: 'songs/Okosama Lunch - Kuu ni Naru.m4a' },
  { key: 'free', file: 'songs/EJAE & Andrew Choi - Free.m4a', structure: true },
  { key: 'demons', file: 'songs/christian/Josiah Queen - demons.m4a', structure: true, fresh: true },
  { key: 'cant-steal-my-joy', file: "songs/christian/Josiah Queen - Can't Steal My Joy feat. Brandon Lake.m4a", structure: true, fresh: true },
  { key: 'my-way-so-what', file: 'songs/hiroki. feat. Kasane Teto & Hatsune Miku - My Way, So What!.m4a', structure: true, fresh: true },
];

function engine(reduced = false) {
  const sandbox = {
    window: { ...scenes, matchMedia: () => ({ matches: reduced }) },
    AbortController, setTimeout, clearTimeout, console: { warn() {} },
    fetch: async url => ({ ok: true, json: async () => read(url) }),
  };
  vm.runInNewContext(fs.readFileSync(path.join(root, 'song-motion-fx.js'), 'utf8'), sandbox);
  return sandbox.window.SongMotionFx;
}

function render(api, time, w = 1280, h = 720) {
  const calls = [];
  const record = (name, args) => {
    for (const value of args) if (typeof value === 'number') assert.ok(Number.isFinite(value), `${name}: finite geometry`);
    calls.push([name, ...args.map(value => typeof value === 'object' ? 'gradient' : value)]);
  };
  const gradient = name => (...args) => { record(name, args); return { addColorStop: (...stop) => record('stop', stop) }; };
  const ctx = new Proxy({}, {
    set(_, key, value) { record(key, [value]); return true; },
    get(_, key) {
      if (key === 'createLinearGradient' || key === 'createRadialGradient') return gradient(key);
      return (...args) => record(key, args);
    }
  });
  api.draw(ctx, w, h, { time, energy: 0.4 });
  return calls;
}

for (const { key, file, structure, fresh } of recordings) {
  test(`${key}: exact recording and measured data agree`, () => {
    const bytes = fs.readFileSync(path.join(root, file));
    const data = read(`songs/motion/${key}.json`);
    assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'), data.audioSha256);
    const catalog = read(path.dirname(file) + '/manifest.json');
    const entry = catalog.find(row => row.name === path.basename(file));
    assert.ok(entry, 'listed in its manifest');
    assert.equal(entry.size, bytes.length);
    if (structure) {
      assert.ok(data.structure.length >= 4, 'measured sections');
      assert.equal(data.structure[0].start, 0);
      for (let i = 1; i < data.structure.length; i++) assert.equal(data.structure[i].start, data.structure[i - 1].end);
      assert.ok(Math.abs(data.structure.at(-1).end - data.duration) < 0.05);
      assert.ok(data.structure.some(s => s.chorus), 'at least one chorus');
    }
    if (fresh) assert.ok(data.bpm > 60 && data.bpm < 200 && data.energy.length > 1000);
  });

  test(`${key}: deterministic, moving, bounded music video across the whole song`, async () => {
    const api = engine();
    const config = api.track({ path: file });
    assert.ok(config, 'recording has a scene');
    assert.equal(api.track({ path: file.toUpperCase().replace('.M4A', '.MP3') })?.key, config.key);
    await api.activate(config);
    const data = read(`songs/motion/${key}.json`);
    for (let k = 0; k < 14; k++) {
      const time = 1 + (data.duration - 2) * k / 13;
      const frame = render(api, time);
      // Some shots are deliberately simple (a TV test card, the power-off dot), so the
      // floor only proves something is drawn; the ceiling bounds the work per frame.
      assert.ok(frame.length > 20 && frame.length < 3000, `${key} @${time.toFixed(1)}s: ${frame.length} calls`);
      assert.deepEqual(render(api, time), frame, 'same media time, same frame');
      assert.notDeepEqual(render(api, time + 0.2), frame, 'the picture moves');
      assert.ok(render(api, time, 360, 480).length > 20, 'compact sizes still draw');
    }
    const first = render(api, 42);
    render(api, data.duration - 3);
    assert.deepEqual(render(api, 42), first, 'seeking back reconstructs the exact scene');
    await api.activate(null);
    assert.equal(render(api, 42).length, 0, 'FX off tears the scene down');
  });

  test(`${key}: reduced motion holds one still frame per section`, async () => {
    const api = engine(true);
    await api.activate(api.track({ path: file }));
    const data = read(`songs/motion/${key}.json`);
    const list = data.structure?.length ? data.structure : data.sections?.length && !key.startsWith('free') ? data.sections : null;
    const probe = list ? list.find(s => s.end - s.start > 6) : { start: 10, end: 20 };
    if (key.startsWith('mesmerizer')) Object.assign(probe, { start: 123, end: 154 });
    assert.deepEqual(render(api, probe.start + 1), render(api, probe.start + 4), key);
  });
}

test('the toolkit clock: sections, beats, hits and reduced motion', () => {
  const data = { duration: 10, sampleInterval: 0.04, sampleOffset: 0.032, scale: 100, audioSha256: 'x',
    energy: Array(250).fill(50), onset: Array.from({ length: 250 }, (_, i) => i === 100 ? 90 : 10) };
  const list = kit.sections([{ start: 0, end: 4 }, { start: 4, end: 10, chorus: true }], data);
  assert.equal(list[1].chorus, true);
  assert.ok(Math.abs(list[0].level - 0.5) < 1e-9, 'section loudness comes from the recording');
  const F = kit.frame({ time: 5, beats: 9.25, energy: 0.8 }, list);
  assert.equal(F.index, 1); assert.equal(F.chorus, true); assert.equal(F.beatInBar, 1);
  assert.ok(Math.abs(F.phase - 0.25) < 1e-9);
  const still = kit.frame({ time: 9, beats: 17.6, energy: 0.8, reducedMotion: true }, list);
  assert.equal(still.pulse, 0); assert.equal(still.t, kit.frame({ time: 5, reducedMotion: true }, list).t);
  assert.ok(Math.abs(kit.sinceHit(data, 'onset', 4.2, 0.8) - (4.2 - (0.032 + 100 * 0.04))) < 1e-9);
  assert.equal(kit.sinceHit(data, 'onset', 9, 0.8), Infinity, 'outside the look-back window');
  assert.equal(kit.rgba('#ff0000', 0.5), 'rgba(255,0,0,0.5)');
  assert.equal(kit.rgba(kit.blend('#000000', '#ffffff', 0.5), 1), 'rgba(128,128,128,1)');
});

test('Free: lyric-measured choruses lift the scene and quiet verses do not', () => {
  const data = read('songs/motion/free.json');
  assert.equal(scenes.FreeFx.cueAt(data.sections, 30), 0);
  assert.ok(scenes.FreeFx.cueAt(data.sections, 154) >= 0.95);
});

test('demons: lowercase title, renamed recording, and no stale capitalized entry', () => {
  const catalog = read('songs/christian/manifest.json');
  assert.ok(catalog.some(row => row.name === 'Josiah Queen - demons.m4a'));
  assert.ok(!catalog.some(row => row.name === 'Josiah Queen - Demons.m4a'));
  assert.ok(fs.readdirSync(path.join(root, 'songs/christian')).includes('Josiah Queen - demons.m4a'));
});

const APP = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
function extract(name) {
  const match = new RegExp('^( *)function ' + name + '\\(', 'm').exec(APP);
  assert.ok(match, 'production function exists: ' + name);
  const end = APP.indexOf('\n' + match[1] + '}\n', match.index);
  return APP.slice(match.index, end + match[1].length + 2);
}

test('My Way: theatre by default, official video on request, remembered per song', () => {
  const myWay = { path: 'songs/hiroki. feat. Kasane Teto & Hatsune Miku - My Way, So What!.m4a' };
  const videoOnly = { path: 'songs/Pleometric - Im Upping My Pdoom.m4a' };
  const c = vm.createContext({
    REFERENCE_VIDEO_TRACKS: { [myWay.path]: { url: 'my-way.mp4' }, [videoOnly.path]: { url: 'pdoom.mp4' } },
    window: { SongMotionFx: { track: song => song === myWay ? { theme: 'my-way' } : null } },
    songVisualModes: {}, unavailableFilmPath: null, currentSong: () => myWay,
  });
  vm.runInContext(['hasTheatreAndVideo', 'songVisualMode', 'referenceVideoTrack'].map(extract).join('\n'), c);
  assert.equal(c.songVisualMode(myWay), 'theatre');
  assert.equal(c.referenceVideoTrack(myWay), null, 'theatre hides the video');
  c.songVisualModes = { [myWay.path]: 'video' };
  assert.equal(c.songVisualMode(myWay), 'video');
  assert.equal(c.referenceVideoTrack(myWay).url, 'my-way.mp4');
  assert.equal(c.songVisualMode(videoOnly), null, 'video-only songs have no switch');
  assert.equal(c.referenceVideoTrack(videoOnly).url, 'pdoom.mp4');
  assert.match(APP, /function activeFxTheme[\s\S]{0,200}referenceVideoTrack\(song\)[\s\S]{0,120}SongMotionFx\?\.track\(song\)/,
    'video mode is checked before the theatre');
});

test('Your Reality: every YouTube import has its own film at source resolution on the recording clock', () => {
  const { release, videos } = read('songs/videos/your-reality-sources.json');
  const fx = engine(), seen = new Set(), sources = new Set();
  const c = vm.createContext({ window: { SongMotionFx: fx }, songVisualModes: {},
    unavailableFilmPath: null, REFERENCE_VIDEO_TRACKS: {}, currentSong: () => null });
  vm.runInContext(['hasTheatreAndVideo', 'songVisualMode', 'referenceVideoTrack'].map(extract).join('\n'), c);
  for (const movie of videos) {
    const song = { path: movie.recording }, config = fx.track(song);
    const receipt = read('songs/imports/' + config.key + '.json');
    assert.equal(movie.recordingSha256, receipt.outputAudioSha256);
    assert.equal(movie.recordingSha256, crypto.createHash('sha256').update(fs.readFileSync(path.join(root, song.path))).digest('hex'));
    assert.equal(movie.source, receipt.source); assert.equal(movie.source, config.source);
    assert.equal(movie.channel, receipt.sourceChannel);
    assert.equal(movie.startInUpload, receipt.trimStart || 0);
    assert.ok(Math.abs(movie.videoDuration - receipt.duration) < .075);
    const expectedSize = config.key === 'your-reality-lennycharz' ? [1280, 720] : [1920, 1080];
    assert.deepEqual([movie.width, movie.height], expectedSize);
    assert.match(movie.sha256, /^[0-9a-f]{64}$/); assert.match(movie.aacPacketSha256, /^[0-9a-f]{64}$/);
    assert.ok(movie.bytes > 100000);
    assert.equal(c.songVisualMode(song), 'video', 'source film is the default');
    assert.equal(c.referenceVideoTrack(song).url, 'https://github.com/turbodog111/vp/releases/download/' + release + '/' + movie.asset);
    c.songVisualModes[song.path] = 'theatre';
    assert.equal(c.referenceVideoTrack(song), null);
    c.songVisualModes[song.path] = 'video'; c.unavailableFilmPath = song.path;
    assert.equal(c.songVisualMode(song), 'theatre', 'a failed remote film uses the local scene');
    assert.equal(c.songVisualModes[song.path], 'video', 'an outage does not overwrite the preference');
    c.unavailableFilmPath = null;
    assert.equal(c.referenceVideoTrack(song), config.sourceFilm);
    seen.add(movie.asset); sources.add(movie.source);
  }
  const expectedSources = fs.readdirSync(path.join(root,'songs/imports'))
    .filter(name => /^your-reality.*\.json$/.test(name)).map(name => read('songs/imports/'+name).source)
    .filter(url => new URL(url).hostname === 'www.youtube.com');
  assert.deepEqual([...sources].sort(), expectedSources.sort());
  assert.equal(seen.size, expectedSources.length); assert.equal(videos.length, seen.size);
  assert.ok(sources.has('https://www.youtube.com/watch?v=1ma2TuA5uhE'));
  assert.ok(sources.has('https://www.youtube.com/watch?v=LVvUBcmJY1U'));
  const remix = { path: read('songs/imports/your-reality-ink-static.json').recording };
  assert.ok(fx.track(remix)); assert.equal(c.songVisualMode(remix), null);
  assert.equal(c.referenceVideoTrack(remix), null, 'no other performance substituted for a local remix');
});

test('reference player loads only on screen, follows paused seeks and cannot restart at a shorter video tail', async () => {
  let attrs = new Map(), plays = 0, loads = 0, nowView = false, now = 2000;
  const movie = { url: 'https://example.com/verified.mp4', title: 'test' };
  const song = { path: 'songs/test.m4a' };
  const v = { dataset: {}, duration: 19.98, currentTime: 0, readyState: 2, paused: true,
    seeking: false, ended: false, playbackRate: 1,
    hasAttribute: key => attrs.has(key), removeAttribute: key => attrs.delete(key),
    setAttribute: (key,val) => attrs.set(key,val), toggleAttribute: () => {},
    replaceChildren(source) { this.source=source; }, load: () => { loads++; },
    pause() { this.paused = true; }, play() { plays++; this.paused = false; return Promise.resolve(); } };
  const c = vm.createContext({ referenceVideo:v, currentSong:()=>song, referenceVideoTrack:()=>movie,
    window:{SongMotionFx:{track:()=>({sourceFilm:movie})}}, isNowViewActive:()=>nowView,
    audioElementMatchesCurrentSong:()=>true, playbackWantsToPlay:false, audio:{currentTime:2.03,playbackRate:1,paused:true,readyState:4},
    document:{hidden:false,body:{classList:{remove(){},toggle(){}}},
      createElement:name=>{assert.equal(name,'source');return {addEventListener(type,fn){this[type]=fn;}};}},
    performance:{now:()=>now}, referenceVideoSource:null, referenceVideoStartTime:null,
    referenceVideoSeekLead:0, referenceVideoRunningCorrection:false,
    tetoFxEnabled:true, referenceVideoGeneration:0, referenceVideoPlayPending:false,
    referenceVideoFailed:false, lastReferenceVideoCorrectionAt:0 });
  vm.runInContext(extract('syncReferenceVideo'), c);
  c.syncReferenceVideo(); assert.equal(loads,0); assert.equal(v.preload,'none');
  nowView=true; c.document.hidden=true; c.syncReferenceVideo(); assert.equal(loads,0);
  c.document.hidden=false; c.syncReferenceVideo(); assert.equal(loads,1);
  assert.equal(v.preload,'metadata','opening a paused film does not prefetch the full recording');
  assert.equal(v.source.type,'video/mp4'); assert.equal(v.source.src,movie.url);
  const old=v.source;
  assert.equal(v.currentTime,2.03); assert.equal(plays,0);
  c.audio.currentTime=2.16; c.syncReferenceVideo(); assert.equal(v.currentTime,2.16);
  c.playbackWantsToPlay=true; c.syncReferenceVideo(); assert.equal(v.preload,'auto','an in-flight seek with resume intent keeps its buffer');
  c.audio.paused=false; c.syncReferenceVideo(); assert.equal(plays,0,'wait for actual audio movement');
  c.audio.currentTime=2.19; c.syncReferenceVideo(); await Promise.resolve(); assert.equal(plays,1);
  assert.equal(v.preload,'auto','playing the visible film enables seek read-ahead');
  v.readyState=4; v.currentTime=c.audio.currentTime+.29; now+=1000;
  c.syncReferenceVideo(); assert.equal(v.currentTime,c.audio.currentTime,'remove a settled lead');
  c.audio.currentTime=3.19; v.currentTime=3.08; now+=1000;
  c.syncReferenceVideo(); assert.ok(Math.abs(v.currentTime-3.30)<1e-9,'account for the last seek consuming 110 ms');
  v.currentTime=3.17; now+=1000; c.syncReferenceVideo(); assert.equal(v.currentTime,3.17,'leave sub-frame-scale drift alone');
  assert.equal(v.playbackRate,1); assert.equal(c.audio.currentTime,3.19,'never move the audio clock');
  v.ended=true; v.paused=true; v.currentTime=v.duration; c.audio.currentTime=20;
  c.syncReferenceVideo(true); assert.equal(plays,1);
  nowView=false; song.path='songs/another.m4a'; c.syncReferenceVideo();
  assert.equal(v.preload,'none');
  assert.equal(v.source,undefined); assert.equal(v.dataset.songPath,undefined);
  assert.doesNotThrow(()=>old.error(),'an error dispatched after removing a source is ignored');
});

test('only a current movie error falls back; selecting Video retries it without restarting the song', () => {
  let renders=0, saves=0;
  const song={path:'songs/cover.m4a'}, cfg={sourceFilm:{url:'cover.mp4'}};
  const c=vm.createContext({currentSong:()=>song,window:{SongMotionFx:{track:()=>cfg}},
    referenceVideo:{error:null,dataset:{songPath:'other'},pause(){}}, referenceVideoSource:{},
    songVisualModes:{[song.path]:'video'}, unavailableFilmPath:null, referenceVideoFailed:false,
    renderedFxTheme:'reference-video', document:{body:{classList:{remove(){}}}}, showToast(){},
    updateFxState:()=>renders++, writeSetting:()=>saves++, syncReferenceVideo(){},
    scheduleNowLayoutSync(){}, isNowViewActive:()=>true, audio:{paused:false,currentTime:35}});
  vm.runInContext(['hasTheatreAndVideo','songVisualMode','setSongVisualMode','onReferenceVideoError'].map(extract).join('\n'),c);
  c.onReferenceVideoError(true); assert.equal(renders,0);
  c.referenceVideo.dataset.songPath=song.path; c.onReferenceVideoError(true);
  assert.equal(c.songVisualMode(),'theatre'); assert.equal(saves,0); assert.equal(renders,1);
  c.setSongVisualMode('video');
  assert.equal(c.songVisualMode(),'video'); assert.equal(saves,1); assert.equal(renders,2);
  assert.equal(c.audio.currentTime,35); assert.equal(c.audio.paused,false);
});

test('a recording renamed only in capitalization keeps its saved EQ', () => {
  const c = vm.createContext({
    songEqProfiles: { 'songs/christian/Josiah Queen - Demons.m4a': { preamp: -2, gains: [1, 2, 3, 4, 5, 6] } },
    AUDIO_EXTENSION_RE: /\.(mp3|m4a)$/i, createEqProfile: (source = {}) => ({ ...source, made: true }),
    currentSong: () => null,
  });
  vm.runInContext(['songEqKey', 'savedEqForSong', 'normalizeSongRef'].map(extract).join('\n'), c);
  const eq = c.savedEqForSong({ id: 'songs/christian/Josiah Queen - demons.m4a' });
  assert.equal(eq.preamp, -2);
  assert.equal(c.savedEqForSong({ id: 'songs/other.m4a' }).preamp, undefined);
});
