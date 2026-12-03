(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.VPListeningCore = api;
})(globalThis, function () {
  'use strict';
  const QUEUE = 'vp.listening.packet.v1:';

  // A bit identifies a wall-clock second, not a position in the recording.
  // OR is therefore safe across retries, overlapping devices and out-of-order offline uploads.
  function secondsBetween(startMs, endMs, visit) {
    let second = Math.floor(startMs / 1000);
    const end = Math.floor(endMs / 1000);
    while (second < end) {
      const minute = Math.floor(second / 60), offset = second - minute * 60;
      const length = Math.min(end - second, 60 - offset);
      visit(minute, ((1n << BigInt(length)) - 1n) << BigInt(offset));
      second += length;
    }
  }

  class Meter {
    constructor(credit) { this.credit = credit; this.last = null; }
    reset() { this.last = null; }
    sample(event, s) {
      const prev = this.last;
      this.reset();
      if (!s || !s.song || !Number.isFinite(s.position) || s.seeking ||
          ['seeking', 'loadstart', 'emptied', 'error', 'abort'].includes(event)) return;
      if (prev && prev.song === s.song && prev.source === s.source && event !== 'seeked') {
        const wall = s.wall - prev.wall, mono = s.mono - prev.mono;
        const heard = (s.position - prev.position) * 1000 / prev.rate;
        // A suspended clock, seek, or wall-clock adjustment is not listening time.
        if (wall > 0 && mono > 0 && heard > 0 && Math.abs(wall - mono) < 1500 &&
            heard <= mono + 350 && (mono < 5000 || Math.abs(heard - mono) < 1500)) {
          const span = Math.abs(heard - mono) < 100 ? wall : Math.min(wall, mono, heard);
          this.credit(s.song, s.wall - span, s.wall);
        }
      }
      if (s.running && s.rate > 0 && !['pause', 'waiting', 'ended', 'pagehide', 'freeze'].includes(event)) this.last = s;
    }
  }

  class Journal {
    constructor(storage, uuid) { this.storage = storage; this.uuid = uuid; this.hot = new Map(); }
    add(owner, song, start, end) {
      if (!owner) return;
      let pending = this.hot.get(owner);
      if (!pending) this.hot.set(owner, pending = new Map());
      secondsBetween(start, end, (minute, bits) => {
        const key = minute + ':' + song, old = pending.get(key);
        pending.set(key, [minute, song, (old ? old[2] : 0n) | bits]);
      });
    }
    write(owner, rows) {
      const key = QUEUE + owner + ':' + this.uuid();
      this.storage.setItem(key, JSON.stringify(rows));
      return key;
    }
    flush(owner) {
      const map = this.hot.get(owner);
      if (!map?.size) return;
      const entries = [...map];
      for (let i = 0; i < entries.length; i += 64) {
        const chunk = entries.slice(i, i + 64);
        this.write(owner, chunk.map(([, [minute, song, bits]]) => [minute, song, bits.toString(16)]));
        for (const [key] of chunk) map.delete(key);
      }
      this.hot.delete(owner);
    }
    batch(owner) {
      const prefix = QUEUE + owner + ':', keys = [], rows = [];
      for (let i = 0; i < this.storage.length; i++) {
        const key = this.storage.key(i);
        if (!key?.startsWith(prefix)) continue;
        const value = this.storage.getItem(key);
        if (!value) continue;
        const packet = JSON.parse(value);
        if (!Array.isArray(packet) || !packet.length || packet.length > 64) throw Error('Unreadable listening packet');
        if (rows.length + packet.length > 128) break;
        keys.push(key); rows.push(...packet);
      }
      return {keys, rows};
    }
    ack(keys) { for (const key of keys) this.storage.removeItem(key); }
    compact(owner) {
      const batch = this.batch(owner);
      if (batch.keys.length < 3) return;
      const merged = new Map();
      for (const [m, s, hex] of batch.rows) {
        const key = m + ':' + s;
        merged.set(key, [m, s, (merged.get(key)?.[2] || 0n) | BigInt('0x' + hex)]);
      }
      // Replacement first: a crash or another tab acknowledging the originals cannot lose time.
      if (merged.size <= 64) {
        this.write(owner, [...merged.values()].map(([m,s,b]) => [m,s,b.toString(16)]));
        this.ack(batch.keys);
      }
    }
  }

  function localDate(text) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return null;
    const [y,m,d] = text.split('-').map(Number), date = new Date(y, m-1, d);
    return date.getFullYear() === y && date.getMonth() === m-1 && date.getDate() === d ? date : null;
  }
  function range(preset, from, to, now = new Date()) {
    let start = new Date(now.getFullYear(), now.getMonth(), now.getDate()), end = new Date(start);
    end.setDate(end.getDate() + 1);
    if (preset === 'custom') {
      start = localDate(from); end = localDate(to);
      if (!start || !end || end < start) return null;
      end.setDate(end.getDate() + 1);
    } else if (preset === 'all') start = new Date(0);
    else if (preset === 'year') start = new Date(now.getFullYear(), 0, 1);
    else if (preset === '7' || preset === '30') start.setDate(start.getDate() - Number(preset) + 1);
    return {from: Math.floor(+start / 60000), to: Math.floor(+end / 60000)};
  }
  function duration(seconds) {
    if (seconds < 60) return seconds + 's';
    const m = Math.floor(seconds / 60), h = Math.floor(m / 60);
    return h ? h + 'h ' + (m % 60) + 'm' : m + 'm ' + (seconds % 60) + 's';
  }
  function activityBars(days, startDay, endDay) {
    if (!days.length) return [];
    // Calendar labels are already in the viewer's time zone. UTC arithmetic on
    // those labels gives consecutive dates even on 23- and 25-hour local days.
    const ordinal = s => Date.parse(s + 'T00:00:00Z') / 86400000;
    const day = n => new Date(n * 86400000).toISOString().slice(0, 10);
    const start = ordinal(startDay || days[0][0]), end = ordinal(endDay || days[days.length-1][0]);
    const stride = Math.max(1, Math.ceil((end-start+1) / 31)), bars = [];
    for (let i = start; i <= end; i += stride) bars.push({from:day(i), to:day(Math.min(end,i+stride-1)), seconds:0});
    for (const [date, seconds] of days) { const i = Math.floor((ordinal(date)-start)/stride); if (bars[i]) bars[i].seconds += seconds; }
    return bars;
  }
  return {Meter, Journal, range, duration, activityBars};
});
