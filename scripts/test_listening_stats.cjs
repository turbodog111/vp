const {test} = require('node:test');
const assert = require('node:assert/strict');
const {Meter, Journal, range, duration, activityBars} = require('../listening-core');
const {readFileSync} = require('node:fs');
const src = name => readFileSync(require('node:path').join(__dirname, '..', name), 'utf8');
const base = 1800000000000;
function storage() {
  const m = new Map(); return {get length(){return m.size},key:i=>[...m.keys()][i],getItem:k=>m.get(k)??null,
    setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)};
}
function playback() {
  const spans = [], meter = new Meter((song,a,b)=>spans.push([song,a-base,b-base]));
  const tick=(event,t,pos,extra={})=>meter.sample(event,{song:'A',source:1,wall:base+t,mono:t,position:pos,rate:1,running:true,...extra});
  return {spans,tick};
}
test('only actual playback accrues; buffer, pause and restart do not create time',()=>{
  const {spans,tick}=playback();
  tick('playing',0,0); tick('timeupdate',1000,1); tick('waiting',2000,2);
  tick('playing',52000,2); tick('pause',53000,3,{running:false}); tick('timeupdate',90000,3,{running:false});
  assert.deepEqual(spans,[['A',0,1000],['A',1000,2000],['A',52000,53000]]);
});
test('seek, rollback, source replacement, sleep and clock jumps cannot pad totals',()=>{
  const {spans,tick}=playback();
  tick('playing',0,0); tick('seeking',100,160,{seeking:true}); tick('seeked',200,160);
  tick('timeupdate',1200,161); tick('timeupdate',2200,99); tick('timeupdate',3200,190);
  tick('timeupdate',4200,191,{source:2}); tick('timeupdate',200000,191.2,{source:2});
  tick('timeupdate',201000,192.2,{source:2,wall:base+246000});
  assert.deepEqual(spans,[['A',200,1200]]);
});
test('background playback, alternate rates, muting and repeat plays count elapsed real seconds',()=>{
  const {spans,tick}=playback();
  tick('playing',0,0,{rate:2}); tick('timeupdate',60000,120,{rate:2});
  tick('volumechange',61000,122,{running:false,rate:2}); tick('timeupdate',62000,124,{running:false,rate:2});
  tick('seeked',70000,0); tick('ended',75000,5,{running:false});
  assert.deepEqual(spans,[['A',0,60000],['A',60000,61000],['A',70000,75000]]);
});
test('atomic packets split UTC minutes, retain late writes during ACK and isolate owners',()=>{
  const s=storage(); let id=0; const j=new Journal(s,()=>String(++id));
  j.add('one','A',base+59500,base+62500); j.flush('one');
  const first=j.batch('one'); assert.deepEqual(first.rows,[[base/60000,'A','800000000000000'],[base/60000+1,'A','3']]);
  j.add('two','B',base,base+1000); j.flush('two');
  j.add('one','A',base+61500,base+64500); j.flush('one'); j.ack(first.keys);
  assert.deepEqual(j.batch('one').rows,[[base/60000+1,'A','e']]); assert.equal(j.batch('two').rows.length,1);
});
test('offline retry survives reload, failed persistence and packet compaction without loss',()=>{
  const s=storage(); let id=0; const uid=()=>String(++id), a=new Journal(s,uid), b=new Journal(s,uid);
  for (let i=0;i<6;i++){a.add('u','A',base+i*1000,base+(i+1)*1000);a.flush('u');}
  const old=a.batch('u'); b.compact('u'); a.ack(old.keys);
  assert.deepEqual(new Journal(s,uid).batch('u').rows,[[base/60000,'A','3f']]);
  a.add('u','B',base,base+1000); const put=s.setItem;s.setItem=()=>{throw Error('quota')};
  assert.throws(()=>a.flush('u'));s.setItem=put;a.flush('u');assert.equal(a.batch('u').rows.length,2);
});
test('periods use inclusive local dates across leap days and DST',()=>{
  const old=process.env.TZ; process.env.TZ='America/New_York';
  try {
    const spring=range('custom','2026-03-08','2026-03-08'),fall=range('custom','2026-11-01','2026-11-01');
    assert.equal(spring.to-spring.from,23*60);assert.equal(fall.to-fall.from,25*60);
    assert.equal(range('custom','2026-02-29','2026-03-01'),null);assert.equal(range('custom','2026-04-01','2026-03-01'),null);
    assert.equal(range('7','','',new Date(2026,0,4)).from,+new Date(2025,11,29)/60000);
    assert.equal(duration(7265),'2h 1m');
  } finally { if(old===undefined) delete process.env.TZ; else process.env.TZ=old; }
});
test('player binds stats to the committed native audio including replacement elements, never an FX video',()=>{
  const js=src('app.js'), html=src('index.html');
  assert.match(js,/function bindAudioElementEvents\(el\)[\s\S]{0,220}VPListening\?\.bind\(el/);
  assert.match(js,/!audioElementMatchesCurrentSong\(el\) \|\| !sameMediaUrl\(el.currentSrc, expectedMediaUrl\)/);
  assert.match(js,/audio = next;\s*if \(typeof bindAudioElementEvents.*bindAudioElementEvents\(audio\)/);
  assert.match(html,/data-view="stats"/);assert.ok(html.indexOf('listening-core.js')<html.indexOf('listening-ui.js'));
});
test('activity bins include silent days and keep a year of values in at most 31 bars',()=>{
  const days=[['2026-03-07',9],['2026-03-09',12]];
  assert.deepEqual(activityBars(days,'2026-03-07','2026-03-09').map(b=>b.seconds),[9,0,12]);
  const bars=activityBars(days,'2026-01-01','2026-12-31');assert.ok(bars.length<=31);
  assert.equal(bars.reduce((s,b)=>s+b.seconds,0),21);assert.equal(bars.at(-1).to,'2026-12-31');
});
test('every standalone desktop theater binds the same recorder without counting muted mirrors',()=>{
  const fs=require('node:fs'), path=require('node:path');
  const dirs=fs.readdirSync(path.join(__dirname,'../demos')).filter(x=>x.endsWith('-theater'));
  assert.ok(dirs.length>=12);
  for (const dir of dirs) assert.match(src('demos/'+dir+'/index.html'),/shared\/listening\.js/);
  assert.match(src('demos/shared/listening.js'),/audible:!audio.muted && audio.volume > 0/);
});
