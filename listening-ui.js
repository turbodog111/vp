(() => {
  'use strict';
  const {Meter, Journal, range, duration, activityBars} = window.VPListeningCore;
  const dev = ['127.0.0.1', 'localhost'].includes(location.hostname);
  const api = dev ? 'http://127.0.0.1:18442/v1' : 'https://spark-0af9.tail3b3470.ts.net/vp-stats/v1';
  const authKey = 'vp.listening.auth.v1';
  const $ = id => document.getElementById('stats-' + id);
  let session = null, viewToken = null, journal, lookup, art, visible = false, register = false;
  let bindings;
  let reader, bound, syncTimer, dashTimer, backoff = 0, syncing = null, refreshVersion = 0;
  let shownRange = '', initialized = false, lastFlush = 0, storageFault = false;
  let fullReport = null, activityVersion = 0, dailyRows = [];
  const meter = new Meter((song, start, end) => journal.add(session.account, song, start, end));

  function savedSession() {
    try {
      const s = JSON.parse(localStorage.getItem(authKey));
      return s && /^[a-f0-9]{32}$/.test(s.account) && /^[a-z0-9_.-]{3,32}$/.test(s.name)
        && /^[\w-]{43}$/.test(s.token) ? {account:s.account, name:s.name, token:s.token} : null;
    } catch { return null; }
  }
  function status(text) { const node = $('status'); if (node && node.textContent !== text) node.textContent = text; }
  function persist() {
    if (!session || !journal) return;
    try { journal.flush(session.account); storageFault = false; }
    catch { storageFault = true; status('Device storage could not save the latest listening time. Keep VP open and retry sync.'); }
    lastFlush = performance.now();
  }
  function sample(event = 'checkpoint') {
    if (!session || !journal || !bound) return;
    const state = reader();
    const media = bound;
    meter.sample(event, state && {song: state.song, source: media, wall: Date.now(), mono: performance.now(),
      position: media.currentTime, rate: media.playbackRate, seeking: media.seeking,
      running: !media.paused && !media.ended && media.readyState >= 2 && state.audible});
    if (journal.hot.get(session.account)?.size && (performance.now() - lastFlush >= 10000 || event !== 'timeupdate')) {
      persist(); schedule();
    }
  }
  function bind(el, read) {
    if (bound) { sample('pagehide'); meter.reset(); }
    bindings?.abort();
    bindings = new AbortController();
    bound = el; reader = read;
    for (const event of ['playing','timeupdate','pause','ended','waiting','seeking','seeked','ratechange',
      'volumechange','loadstart','emptied','abort','error']) {
      el.addEventListener(event, () => sample(event), {capture:true, signal:bindings.signal});
    }
  }
  async function request(path, method, body, token) {
    const ctrl = new AbortController(), timer = setTimeout(() => ctrl.abort(), 10000);
    try {
      const headers = {};
      if (body !== undefined) headers['Content-Type'] = 'application/json';
      if (token) headers.Authorization = 'Bearer ' + token;
      const res = await fetch(api + path, {method, headers, body: body === undefined ? undefined : JSON.stringify(body),
        cache:'no-store', credentials:'omit', redirect:'error', referrerPolicy:'no-referrer', signal:ctrl.signal});
      const data = await res.json();
      if (!res.ok) { const err = new Error(data.error || 'Stats service unavailable.'); err.status = res.status; throw err; }
      return data;
    } catch (e) {
      if (e.status) throw e;
      throw Error('Could not reach the stats service.');
    } finally { clearTimeout(timer); }
  }
  function schedule(delay = Math.max(20000, backoff)) {
    if (!session || syncTimer) return;
    syncTimer = setTimeout(() => { syncTimer = null; sync(); }, delay);
  }
  function changeSession(next, access = null) {
    sample('pagehide'); persist(); meter.reset();
    session = next; viewToken = access; refreshVersion++; shownRange = ''; clearTimeout(syncTimer); syncTimer = null; backoff = 0;
    fullReport = null; dailyRows = []; activityVersion++;
    if (!$('auth')) { if (session) schedule(200); sample(); return; }
    $('focus').replaceChildren(new Option('All recordings','')); $('activity').hidden = true;
    $('bars').replaceChildren(); $('axis').textContent = ''; $('day-list').replaceChildren();
    $('auth').hidden = !!viewToken; $('report').hidden = !viewToken; $('account').hidden = !session;
    mode(false);
    $('who').textContent = session?.name || '';
    $('ranking').replaceChildren(); $('empty').textContent = '';
    for (const id of ['total','count','days']) $(id).textContent = '\u2013';
    status(''); sample(); armDashboard();
    if (session) { if (visible && viewToken) refresh(); else schedule(200); }
  }
  function expired(s) {
    if (s !== session) return;
    // A different tab may already have replaced this credential.
    const current = savedSession();
    if (current?.token === s.token) { try { localStorage.removeItem(authKey); } catch {} }
    changeSession(current?.token === s.token ? null : current);
    if (!session) status('Session expired. Sign in again; unsynced listening is kept for this account.');
  }
  async function sync() {
    const s = session;
    if (!s) return false;
    if (syncing?.session === s) return syncing.promise;
    const job = {session:s};
    syncing = job;
    job.promise = (async () => {
      try {
        persist();
        for (let i = 0; i < 12 && s === session; i++) {
          const {keys, rows} = journal.batch(s.account);
          if (!keys.length) {
            if (storageFault) { schedule(); return false; }
            backoff = 0; return true;
          }
          const reply = await request('/sync', 'POST', {rows}, s.token);
          if (reply.accepted !== rows.length) throw Error('Sync was not acknowledged.');
          journal.ack(keys);
          if (storageFault && s === session) persist();
        }
        if (s === session) schedule(100);
        return false;
      } catch (e) {
        if (s !== session) return false;
        if (e.status === 401) { expired(s); return false; }
        backoff = Math.min(300000, Math.max(30000, 2 * backoff));
        try { journal.compact(s.account); } catch {}
        status(storageFault ? 'Device storage is full or unavailable; keep VP open and retry.'
          : e.status === 400 ? e.message : 'Not synced. Listening is saved on this device for the next connection.');
        schedule(); return false;
      }
    })();
    try { return await job.promise; } finally { if (syncing === job) syncing = null; }
  }
  function element(tag, cls, text) {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text !== undefined) el.textContent = text;
    return el;
  }
  const isoDate = d => [d.getFullYear(), String(d.getMonth()+1).padStart(2,'0'), String(d.getDate()).padStart(2,'0')].join('-');
  function drawDailyList() {
    const rows = document.createDocumentFragment();
    if ($('breakdown').open) {
      for (const [date,seconds] of dailyRows) rows.append(element('dt','',date),element('dd','',duration(seconds)));
    }
    $('day-list').replaceChildren(rows);
  }
  async function activity() {
    const seq = ++activityVersion, report = fullReport, s = session, focus = $('focus').value;
    if (!s || !viewToken || !report) return;
    const {bounds, tz, data} = report;
    dailyRows = []; $('bars').replaceChildren(); $('day-list').replaceChildren(); $('axis').textContent = '';
    $('activity').hidden = !data.days.length;
    if (!data.days.length) return;
    try {
      const {days} = focus ? await request('/activity','POST',{...bounds,tz,song:focus},viewToken) : data;
      if (seq !== activityVersion || report !== fullReport || s !== session) return;
      const first = bounds.from ? isoDate(new Date(bounds.from*60000)) : data.days[0][0];
      const last = isoDate(new Date(Math.min(Date.now(),bounds.to*60000-1)));
      const bars = activityBars(days,first,last), peak = Math.max(1,...bars.map(b=>b.seconds));
      const frag = document.createDocumentFragment();
      for (const b of bars) {
        const bar = element('i'); bar.style.setProperty('--level',Math.max(3,Math.round(100*b.seconds/peak))+'%');
        bar.dataset.empty = String(!b.seconds); bar.title = b.from+(b.from===b.to?'':' to '+b.to)+': '+duration(b.seconds); frag.append(bar);
      }
      $('bars').replaceChildren(frag); $('axis').replaceChildren(element('span','',first),element('span','',last));
      dailyRows = days; drawDailyList();
    } catch(e) {
      if (seq !== activityVersion || s !== session) return;
      if (e.status === 401 || e.status === 403) changeSession(s);
      else $('axis').textContent = 'Daily activity is unavailable.';
    }
  }
  function draw(data) {
    $('total').textContent = duration(data.total); $('count').textContent = data.songs.length; $('days').textContent = data.days.length;
    $('empty').textContent = data.songs.length ? '' : 'No listening in this period.';
    const frag = document.createDocumentFragment(), max = data.songs[0]?.[1] || 1;
    for (const [index, [path, seconds]] of data.songs.entries()) {
      const known = lookup(path);
      const song = known || {title: path.split('/').pop().replace(/\.[^.]+$/, ''), artist: ''};
      const item = element('li','stats-row'), cover = element('span','song-art'), labels = element('span','stats-song');
      cover.setAttribute('aria-hidden','true'); art(cover, song);
      labels.append(element('strong','',song.title), element('span','stats-artist',song.artist || ''));
      const bar = element('span','stats-weight'); bar.style.setProperty('--share', (100*seconds/max).toFixed(1)+'%'); labels.append(bar);
      const t = element('time','',duration(seconds)); t.dateTime = 'PT' + seconds + 'S'; t.title = seconds.toLocaleString() + ' seconds';
      item.append(element('span','stats-rank',String(index+1)), cover, labels, t); frag.append(item);
    }
    $('ranking').replaceChildren(frag);
  }
  async function refresh() {
    if (!visible || !session || !viewToken) return;
    const s = session, v = ++refreshVersion, period = $('period').value;
    const bounds = range(period, $('from').value, $('to').value);
    $('dates').hidden = period !== 'custom';
    const key = bounds && bounds.from + ':' + bounds.to;
    if (!bounds || key !== shownRange) {
      for (const id of ['total','count','days']) $(id).textContent = '\u2013';
      $('ranking').replaceChildren(); $('empty').textContent = ''; $('activity').hidden = true; fullReport = null; activityVersion++;
    }
    shownRange = key;
    if (!bounds) { status('Choose a valid start and end date.'); return; }
    sample(); status('Syncing\u2026');
    try {
      const current = await sync();
      if (s !== session || v !== refreshVersion || !visible) return;
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
      const params = new URLSearchParams({...bounds, tz});
      const data = await request('/summary?' + params, 'GET', undefined, viewToken);
      if (s !== session || v !== refreshVersion || !visible) return;
      draw(data);
      fullReport = {bounds,tz,data};
      const focus = $('focus'), selected = focus.value;
      const options = data.songs.map(([path]) => {
        const song = lookup(path);
        return new Option(song ? song.title + (song.artist ? ' / ' + song.artist : '') : path.split('/').pop(),path);
      });
      focus.replaceChildren(new Option('All recordings',''),...options);
      if (data.songs.some(([p])=>p===selected)) focus.value = selected;
      activity();
      if (current) status('All devices \u00b7 Updated ' + new Date().toLocaleTimeString([], {hour:'numeric', minute:'2-digit'}));
    } catch (e) {
      if (s !== session || v !== refreshVersion || !visible) return;
      if (e.status === 401 || e.status === 403) changeSession(s);
      else status('Stats unavailable. New listening stays queued on this device.');
    }
  }
  function armDashboard() {
    clearInterval(dashTimer);
    if (visible && viewToken && !document.hidden) dashTimer = setInterval(refresh, 60000);
  }
  function view(on) {
    visible = on; armDashboard();
    if (initialized && visible && session) refresh();
  }
  function mode(on) {
    register = !session && on;
    const f = $('auth').elements;
    $('invite-label').hidden = !register; f.invite.disabled = !register; f.invite.required = register;
    f.password.autocomplete = register ? 'new-password' : 'current-password'; f.password.minLength = register ? 12 : 1;
    f.username.readOnly = !!session; if (session) f.username.value = session.name;
    $('auth-submit').textContent = session ? 'Unlock history' : register ? 'Create account' : 'Sign in';
    $('mode').hidden = !!session; $('mode').textContent = register ? 'Back to sign in' : 'Create account';
    $('auth-note').textContent = session ? 'Listening is syncing. Unlock to view your history in this tab.'
      : 'Listening history is private and starts when you sign in.';
    status('');
  }
  function init(find, paint) {
    if (initialized) return;
    initialized = true; lookup = find; art = paint;
    try { journal = new Journal(localStorage, () => crypto.randomUUID()); }
    catch { status('Browser storage is required for private listening stats.'); if ($('auth-submit')) $('auth-submit').disabled = true; return; }
    window.addEventListener('storage', e => { if (e.key === authKey || e.key === null) changeSession(savedSession()); });
    window.addEventListener('online', () => { if (visible && viewToken) refresh(); else if (session) sync(); });
    window.addEventListener('pagehide', () => { sample('pagehide'); persist(); });
    window.addEventListener('pageshow', () => { if (session) { sample(); if (visible && viewToken) refresh(); else schedule(200); } });
    document.addEventListener('visibilitychange', () => { sample(); persist(); armDashboard(); if (!document.hidden && visible) refresh(); });
    document.addEventListener('freeze', () => { sample('freeze'); persist(); });
    if (!$('auth')) { changeSession(savedSession()); return; }
    const date = new Date();
    $('to').value = isoDate(date); date.setDate(date.getDate()-6); $('from').value = isoDate(date);
    $('focus').addEventListener('change',activity);
    $('breakdown').addEventListener('toggle',drawDailyList);
    $('mode').addEventListener('click', () => mode(!register));
    $('auth').addEventListener('submit', async e => {
      e.preventDefault(); const f = e.currentTarget.elements;
      const previous = session;
      $('auth-submit').disabled = true; $('mode').disabled = true; status(register ? 'Creating account\u2026' : 'Signing in\u2026');
      try {
        const body = {name:f.username.value.trim().toLowerCase(), password:f.password.value, requestView:true};
        if (register) body.invite = f.invite.value.trim();
        const reply = await request(previous ? '/unlock' : register ? '/register' : '/login','POST',body,previous?.token);
        if (session !== previous) return;
        if (!/^[\w-]{43}$/.test(reply.viewToken || '')) throw Error('Private history could not be unlocked. Refresh VP and try again.');
        f.password.value = ''; f.invite.value = '';
        const device = previous || {account:reply.account, name:reply.name, token:reply.token};
        if (!previous) {
          try { localStorage.setItem(authKey, JSON.stringify(device)); }
          catch { await request('/logout','POST',undefined,device.token).catch(() => {}); throw Error('Device storage is unavailable. Sign in again once it is enabled.'); }
        }
        changeSession(device, reply.viewToken);
      } catch (e) { status(e.message); }
      finally { $('auth-submit').disabled = false; $('mode').disabled = false; }
    });
    $('logout').addEventListener('click', async () => {
      if (!session) return;
      const s = session;
      sample('pagehide'); persist();
      try { localStorage.removeItem(authKey); }
      catch { status('Could not clear the device session. Check browser storage.'); return; }
      changeSession(null);
      try { await request('/logout','POST',undefined,s.token); }
      catch { if (!session) status('Signed out on this device. The server could not be reached to revoke the session.'); }
    });
    for (const id of ['period','from','to']) $(id).addEventListener('change', refresh);
    $('refresh').addEventListener('click', refresh);
    changeSession(savedSession());
    $('auth-submit').disabled = false;
  }
  window.VPListening = {bind, checkpoint:sample, view, init};
})();
