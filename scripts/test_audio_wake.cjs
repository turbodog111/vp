const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const adapter = fs.readFileSync(path.join(__dirname, '../audio-recovery.js'), 'utf8');
function fixture({ play = true, legacy = false } = {}) {
  let now = 0, wallOffset = 0, next = 0, songId = 'a', serial = 0, attempt = 0;
  const timers = new Map(), events = new Map(), requests = [], reports = [];
  const docEvents = new Map(), data = {}, song = () => ({ id: songId, url: 'https://media.test/' + songId });
  const control = () => ({ style: {}, querySelector: () => null, cloneNode: control, after(other) { this.afterButton=other; },
    addEventListener(type,fn) { this[type]=fn; }, removeEventListener() {} });
  const button = control();
  const element = () => ({ currentTime: 0, src: '', paused: true, readyState: 4, muted: true,
    crossOrigin: null, pause() { this.paused = true; }, load() {}, setAttribute() {}, replaceWith() {},
    removeAttribute(name) { delete this[name]; } });
  const c = { URL, location: new URL('https://vp.test/'), document: {
    currentScript: {src: 'https://vp.test/audio-recovery.js'}, documentElement: {dataset: data},
    getElementById: () => button, createElement: element, addEventListener: (k, fn) => docEvents.set(k, fn)
  }, addEventListener: (k, fn) => events.set(k, fn), webkit: {messageHandlers: {vpAudioWake: {
    postMessage: status => reports.push(status) } } }, Date: {now: () => now + wallOffset},
    performance: {now: () => now}, setTimeout(fn, delay) { timers.set(++next, {fn, at:now + delay}); return next; },
    clearTimeout: id => timers.delete(id), audio: element(), audioCtx: null, audioSource:null, analyser:null,
    playerVolume:0.32, playbackFailed:false, playbackRetryCount:0, playbackWantsToPlay:play, seekTransaction:null,
    mediaTransitionPending:false, pendingMediaStartTime:0, audioGraphError:'', audioGraphActivatedAt:0,
    currentSong:song, songClockId:(s=song())=>s.id, usesNativeAudioPath:()=>false, resetAudioOutput(){},
    activateAudioGraphIfPossible:async()=>true, bindAudioElementEvents(){}, updateTimingDebug(){}, showToast(){},
    rememberAudioGraphError(){}, audioElementMatchesCurrentSong:el=>el===c.audio && el.src===song().url,
    sameMediaUrl:(a,b)=>a===b, expectMediaForSong(s,url,{startTime}) { c.pendingMediaStartTime=startTime; c.mediaTransitionPending=true; },
    currentCalibratedTime:()=>c.audio.currentTime, resetCalibratedClock(){},
    setPlaybackIntent(want) { serial++; c.playbackWantsToPlay=want; c.seekTransaction=null; },
    pausePlayback() { c.setPlaybackIntent(false); c.audio.pause(); },
    capturePlaybackOperation:()=>({element:c.audio,attempt,intent:serial,songId}),
    playbackOperationIsCurrent:o=>o.element===c.audio && o.intent===serial && o.songId===songId && o.attempt===attempt,
    recreateAudioElementForNativePath(options) {
      if (legacy || !options.force) return false;
      c.audio=element(); c.audio.crossOrigin='anonymous'; return true;
    },
    resumeAudioFromCalibratedClock() {
      requests.push({el:c.audio, start:c.pendingMediaStartTime, url:c.audio.src, cors:c.audio.crossOrigin});
      return new Promise(()=>{}); // pending forever; only media-clock samples prove success
    }
  };
  Object.assign(c.audio,{currentTime:31.5, src:song().url, paused:!play});
  c.window=c; c.top=c; vm.runInNewContext(adapter,c);
  assert.equal(data.vpDesktopAudio,'2');
  return { c, button, requests, reports, data, power:c.__vpDesktopPower,
    tick(ms) { const end=now+ms; for (;;) {
      const item=[...timers].sort((a,b)=>a[1].at-b[1].at)[0];
      if (!item || item[1].at>end) break;
      now=item[1].at; timers.delete(item[0]); item[1].fn();
    } now=end; },
    ready(time) { Object.assign(c.audio,{currentTime:time, paused:false}); c.mediaTransitionPending=false; },
    skip() { songId='b'; attempt++; c.setPlaybackIntent(true); c.audio.src=song().url; c.mediaTransitionPending=false; },
    doc(type) { docEvents.get(type)?.({type, target:c.audio}); },
    wall(ms) { wallOffset+=ms; }
  };
}

test('WebKit paused before willSleep: restore intent and saved position, require two advancing samples', () => {
  const f=fixture(); f.c.audio.paused=true;
  f.power('sleep',1); f.c.audio.currentTime=0;
  assert.equal(f.power('wake',1),'scheduled'); f.tick(300);
  assert.equal(f.requests[0].start,31.5); assert.equal(f.c.audio.volume,0.32); assert.equal(f.c.audio.muted,true);
  f.ready(31.5); f.tick(800); assert.deepEqual(f.reports,[]);
  f.ready(31.9); f.tick(250); assert.deepEqual(f.reports,['advancing']); f.tick(15000);
  assert.equal(f.requests.length,1);
});
test('prior pause stays paused, one click creates a CORS-enabled decoder on both player versions', () => {
  for (const legacy of [true,false]) {
    const f=fixture({play:false,legacy}); f.power('sleep',3); f.power('wake',3); f.tick(14000);
    assert.equal(f.requests.length,0); f.c.resumeAudioFromCalibratedClock();
    assert.equal(f.requests.length,1); assert.equal(f.requests[0].cors,'anonymous');
    assert.equal(f.requests[0].start,31.5);
  }
});
test('wake alone resumes an interrupted Play; a click on the visible Play button consumes the armed ticket', () => {
  const f=fixture(); f.c.audio.paused=true;
  assert.equal(f.power('wake',8),'scheduled');
  assert.equal(f.c.__vpResumeInterruptedClick(),true); f.tick(350); assert.equal(f.requests.length,1);
  assert.equal(f.c.__vpResumeInterruptedClick(),false);
  assert.equal(f.power('wake',8),'duplicate');
});
test('unresolved play retries once, preserves place, then yields to one fresh Play', () => {
  const f=fixture(); f.power('wake',2); f.tick(18000);
  assert.deepEqual(f.reports,['retrying','needs-play']);
  assert.deepEqual(f.requests.map(r=>r.start),[31.5,31.5]); assert.equal(f.c.playbackWantsToPlay,false);
  f.tick(60000); assert.equal(f.requests.length,2); f.c.resumeAudioFromCalibratedClock();
  assert.equal(f.requests.length,3); assert.equal(f.requests[2].start,31.5);
  assert.notEqual(f.requests[1].el,f.requests[2].el);
});
test('an explicit pause, seek or skip wins over a pending restart', () => {
  for (const action of [f=>f.c.pausePlayback(), f=>{f.c.setPlaybackIntent(true); f.c.seekTransaction={};}, f=>f.skip()]) {
    for (const delay of [100,600]) {
      const f=fixture(); f.power('sleep',4); f.power('wake',4); f.tick(delay);
      const before=f.requests.length; action(f); f.tick(16000);
      assert.equal(f.requests.length,before); assert.deepEqual(f.reports,[]);
    }
  }
  const f=fixture(); f.power('sleep',5); f.c.pausePlayback(); f.power('wake',5);
  f.tick(16000); assert.equal(f.requests.length,0);
});
test('two real sleeps, duplicate messages and late output changes keep just one current decoder', () => {
  const f=fixture(); f.power('sleep',7); f.power('wake',7); f.tick(300);
  f.power('route',7); f.tick(100); assert.equal(f.requests.length,1);
  f.ready(32); f.tick(250); f.ready(32.5); f.tick(300);
  f.power('route',7); f.tick(300); assert.equal(f.requests.length,2);
  f.power('sleep',8); f.power('wake',8); f.power('wake',7); f.tick(300);
  assert.equal(f.requests.length,3); assert.equal(f.requests[2].start,32.5);
});
test('ordinary browser: modest buffering or continued background playback is not a wake; a frozen clock is', () => {
  const f=fixture(); f.doc('playing'); f.tick(8000); assert.equal(f.requests.length,0);
  f.wall(30000); f.c.audio.currentTime+=32; f.tick(4000); assert.equal(f.requests.length,0);
  f.wall(30000); f.tick(4400); assert.equal(f.requests.length,1);
});
test('automatic direct output ends at next song; user-selected direct does not', () => {
  const f=fixture(); f.power('wake',1); f.tick(300); assert.equal(f.c.usesNativeAudioPath(),true);
  f.skip(); f.c.resumeAudioFromCalibratedClock(); assert.equal(f.c.usesNativeAudioPath(),false);
  const g=fixture(); g.button.click(); g.power('wake',1); g.tick(300); g.skip();
  g.c.resumeAudioFromCalibratedClock(); assert.equal(g.c.usesNativeAudioPath(),true);
  g.button.afterButton.click(); assert.equal(g.c.usesNativeAudioPath(),false);
});
