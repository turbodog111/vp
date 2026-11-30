// Shared by VP and Desktop UI (bundled as web/vp-audio-recovery.js for cached pages).
(() => {
  const hosted = document.currentScript?.src &&
    new URL(document.currentScript.src).origin === location.origin &&
    new URL(document.currentScript.src).pathname.endsWith('/audio-recovery.js');
  if (window !== window.top || (!hosted && !(location.origin === 'https://turbodog111.github.io' &&
      ['/vp', '/vp/', '/vp/index.html'].includes(location.pathname)))) return;

  function install() {
    const reset = document.getElementById('audio-reset');
    const root = document.documentElement;
    if (!reset || root.dataset.vpDesktopAudio ||
        typeof audio === 'undefined' || typeof audioCtx === 'undefined' ||
        typeof usesNativeAudioPath !== 'function' || typeof resetAudioOutput !== 'function' ||
        typeof activateAudioGraphIfPossible !== 'function' || typeof bindAudioElementEvents !== 'function' ||
        typeof recreateAudioElementForNativePath !== 'function' || typeof expectMediaForSong !== 'function' ||
        typeof capturePlaybackOperation !== 'function' || typeof playbackOperationIsCurrent !== 'function' ||
        typeof audioElementMatchesCurrentSong !== 'function' || typeof resumeAudioFromCalibratedClock !== 'function' ||
        typeof currentCalibratedTime !== 'function' || typeof resetCalibratedClock !== 'function' ||
        typeof setPlaybackIntent !== 'function' || typeof songClockId !== 'function' ||
        typeof updateTimingDebug !== 'function') return;

    let direct = false;
    let wakeDirectSong = null; // automatic bypass ends at the next recording
    let beforeSleep = null, wakeRoute = null, wakeTimer = 0, lastWakeCycle = -1;
    let nativePower = false, browserCycle = 0, watchTimer = 0, wallSample = null;
    let pausedAt = null;
    let lastReset = null;
    let clockSample = null;
    const normalRoute = usesNativeAudioPath;
    const normalActivate = activateAudioGraphIfPossible;
    const normalResume = resumeAudioFromCalibratedClock;
    function report(status) {
      root.dataset.vpAudioRecovery = status;
      window.webkit?.messageHandlers?.vpAudioWake?.postMessage(status);
    }
    const directFor = song => direct && (wakeDirectSong === null || wakeDirectSong === songClockId(song));
    usesNativeAudioPath = (song = currentSong()) => directFor(song) || normalRoute(song);
    activateAudioGraphIfPossible = async function (isCurrent) {
      const op = capturePlaybackOperation();
      const valid = () => playbackOperationIsCurrent(op) && (!isCurrent || isCurrent());
      if (!valid()) return false;
      if (!directFor(currentSong())) {
        const ok = await normalActivate(valid);
        if (!valid() || directFor(currentSong())) return false;
        // The hosted player's existing-source branch can return true even
        // after a rejected resume or while WebKit reports "interrupted".
        if (audioSource && (!ok || audioCtx?.state !== 'running')) {
          if (playbackWantsToPlay && !audio.paused && !audio.muted && playerVolume > 0) {
            await recover(true, 'Web Audio could not restart. Switched to direct playback.');
          }
          return false;
        }
        return ok;
      }
      // A later play or an EQ edit must not reattach the failed graph.
      audio.volume = playerVolume;
      return false;
    };

    const restore = reset.cloneNode(false);
    restore.id = 'vp-restore-audio-effects';
    restore.textContent = 'Restore audio effects';
    reset.after(restore);
    const detail = reset.querySelector('small');
    function showRoute() {
      if (detail) detail.textContent = wakeDirectSong !== null
        ? 'Direct playback for this song. Normal audio effects return on the next song.'
        : direct ? 'Direct playback is on. EQ and live audio analysis are bypassed for this session.'
        : 'If VP is silent, reconnect this song using direct playback.';
      restore.hidden = !direct;
      restore.style.display = direct ? '' : 'none';
    }

    function clearWakeRoute() {
      clearTimeout(wakeTimer);
      wakeTimer = 0;
      wakeRoute = null;
    }

    function position() {
      return mediaTransitionPending ? pendingMediaStartTime : currentCalibratedTime();
    }
    function snapshot() {
      return { op: capturePlaybackOperation(), pos: position(), play: playbackWantsToPlay && !audio.ended };
    }
    function verify(ticket) {
      if (ticket !== wakeRoute) return;
      if (!playbackOperationIsCurrent(ticket.op) || audio.ended || seekTransaction) {
        clearWakeRoute();
        return;
      }
      if (!mediaTransitionPending && !audio.paused && !audio.seeking &&
          audio.readyState >= 2 && audioElementMatchesCurrentSong(audio)) {
        // Two samples AFTER metadata and the restoring seek: seeking from 0
        // to the saved position is not evidence that playback restarted.
        const t = audio.currentTime;
        if (ticket.sample !== null && t - ticket.sample >= 0.12) {
          clearWakeRoute();
          report('advancing');
          return;
        }
        if (ticket.sample === null || t < ticket.sample) ticket.sample = t;
      } else ticket.sample = null;
      if (performance.now() >= ticket.deadline) {
        if (ticket.tries < 2) { report('retrying'); startWake(ticket); return; }
        clearWakeRoute();
        pausePlayback(); // also invalidates any still-pending play promise
        // A fresh Play must reconnect in its own user gesture.
        arm(false, { op: capturePlaybackOperation(), pos: Math.max(position(), ticket.saved) });
        report('needs-play');
        showToast('!', 'Audio did not restart. Press Play to reconnect.');
        return;
      }
      wakeTimer = setTimeout(() => verify(ticket), 240);
    }
    function startWake(ticket) {
      if (ticket !== wakeRoute) return Promise.resolve(false);
      clearTimeout(wakeTimer);
      if (!playbackOperationIsCurrent(ticket.op) || seekTransaction || audio.ended) {
        clearWakeRoute();
        return Promise.resolve(false);
      }
      ticket.tries++;
      ticket.sample = null;
      ticket.deadline = performance.now() + (ticket.tries === 1 ? 4500 : 7500);
      // Rebuild and call play() now; never wait for a route or a stuck promise
      // before installing the watchdog. A retry replaces, not layers, decoders.
      const result = recover(true, '', ticket);
      ticket.op = capturePlaybackOperation();
      wakeTimer = setTimeout(() => verify(ticket), 240);
      return result;
    }
    function arm(play, saved = null) {
      clearWakeRoute();
      if (!currentSong() || audio.ended || (!audio.src && !audio.currentSrc)) return 'idle';
      const ticket = { op: capturePlaybackOperation(), tries: 0, sample: null,
        saved: saved && playbackOperationIsCurrent(saved.op) ? saved.pos : 0 };
      wakeRoute = ticket;
      if (!play || seekTransaction) return 'armed';
      wakeTimer = setTimeout(() => startWake(ticket), 280);
      return 'scheduled';
    }
    function power(phase, cycle) {
      if (!Number.isSafeInteger(cycle)) return 'idle';
      if (phase === 'route' && cycle === lastWakeCycle) {
        // Headphones can become the default several seconds after didWake.
        // An already-running attempt will either follow the route or retry.
        if (wakeRoute) return wakeRoute.tries || playbackWantsToPlay ? 'scheduled' : 'armed';
        return arm(playbackWantsToPlay);
      }
      if (cycle <= lastWakeCycle || (beforeSleep && cycle < beforeSleep.cycle)) return 'duplicate';
      if (phase === 'sleep') {
        clearWakeRoute();
        beforeSleep = {cycle, ...snapshot()};
        return 'sleep';
      }
      if (phase !== 'wake') return 'idle';
      lastWakeCycle = cycle;
      clockSample = null;
      const saved = beforeSleep?.cycle === cycle ? beforeSleep : null;
      beforeSleep = null;
      return arm(playbackWantsToPlay || (saved?.play && playbackOperationIsCurrent(saved.op)), saved);
    }
    window.__vpDesktopPower = (phase, cycle) => {
      if (!nativePower) { lastWakeCycle = -1; beforeSleep = null; }
      nativePower = true;
      stopWatch();
      return power(phase, cycle);
    };
    window.__vpResumeInterruptedClick = () => {
      if (!wakeRoute || wakeRoute.tries || !playbackWantsToPlay || !audio.paused || seekTransaction) return false;
      void resumeAudioFromCalibratedClock();
      return true;
    };

    resumeAudioFromCalibratedClock = function (song = currentSong(), options = {}) {
      if (song && songClockId(song) === songClockId()) {
        if (!nativePower && !wakeRoute && pausedAt?.el === audio && audio.paused &&
            Date.now() - pausedAt.wall > 12000 &&
            (audioCtx?.state === 'interrupted' ||
             Date.now() - pausedAt.wall - (performance.now() - pausedAt.mono) > 10000)) arm(false);
        pausedAt = null;
        if (wakeDirectSong !== null && wakeDirectSong !== songClockId(song)) {
          direct = false;
          wakeDirectSong = null;
          showRoute();
        }
        if (wakeRoute && !wakeRoute.tries && (!options.preserveIntent || playbackWantsToPlay)) {
          // A user seek/track change may supersede the saved position but
          // still use the same pre-sleep audio output.
          if (!playbackOperationIsCurrent(wakeRoute.op)) arm(false);
          if (wakeRoute) return startWake(wakeRoute);
        }
      }
      return normalResume(song, options);
    };

    async function recover(useDirect, reason = '', ticket = null) {
      if (!ticket) clearWakeRoute(); // manual controls take precedence
      const song = currentSong();
      const nextWakeSong = ticket && !(direct && wakeDirectSong === null) ? songClockId(song) : null;
      if (!ticket && lastReset && direct === useDirect && wakeDirectSong === nextWakeSong &&
          playbackOperationIsCurrent(lastReset.op) && performance.now() - lastReset.at < 650) return true;
      const old = audio;
      const src = song && (sameMediaUrl(old.src, song.url) ? old.src : song.url);
      const resumeAt = Math.max(song && !old.ended ? position() : 0, ticket?.saved || 0);
      const wasPlaying = !!(src && (ticket || (!old.ended && (playbackWantsToPlay || !old.paused))));
      const muted = old.muted;
      const ctx = audioCtx;
      let op;
      try {
        setPlaybackIntent(wasPlaying); // invalidate pending plays before swapping the element
        direct = useDirect;
        wakeDirectSong = nextWakeSong;
        clockSample = null;
        if (!recreateAudioElementForNativePath({ preserveSource: false, force: true })) {
          // Already native (including repeated resets). Give WebKit a fresh
          // decoder anyway, without copying VP's bound-listener marker.
          const next = document.createElement('audio');
          next.id = old.id;
          next.crossOrigin = 'anonymous';
          next.preload = 'metadata';
          next.setAttribute('playsinline', '');
          old.replaceWith(next);
          audio = next;
          bindAudioElementEvents(next);
        }
        // Detached media can otherwise retain its stream. Do not await close():
        // a wedged engine must not block native play or consume the click gesture.
        audioCtx = null;
        if (ctx && ctx.state !== 'closed') {
          try { Promise.resolve(ctx.close()).catch(() => {}); } catch (_) {}
        }
        old.pause();
        old.removeAttribute('src');
        old.load();
        audio.muted = muted;
        audio.volume = playerVolume;
        audioGraphError = '';
        audioGraphActivatedAt = 0;
        playbackFailed = false;
        playbackRetryCount = 0;
        op = capturePlaybackOperation();
        lastReset = { op, at: performance.now() };
        showRoute();
        if (src) {
          // VP's existing metadata handler seeks only the current recording.
          // It also carries this position through a second reset before load.
          expectMediaForSong(song, src, { pending: true, startTime: resumeAt });
          resetCalibratedClock(resumeAt, song);
          audio.src = src;
          audio.load();
          if (wasPlaying) {
            const result = await normalResume(song, { preserveIntent: true });
            if (!playbackOperationIsCurrent(op)) return false;
            if (result === false) throw new Error('Playback did not resume');
          }
        }
        updateTimingDebug();
        if (!ticket) showToast('♪', reason || (direct ? 'Direct playback selected.' : 'Normal audio routing restored.'));
        return true;
      } catch (error) {
        if (op && !playbackOperationIsCurrent(op)) return false;
        showRoute();
        rememberAudioGraphError(error);
        updateTimingDebug();
        if (!ticket) showToast('!', 'Audio could not reconnect. Press Play to retry.');
        return false;
      }
    }

    // Check clocks, not amplitude: a quiet intro or a muted song is not a
    // failure. Use existing media events only; no timer or idle/background poll.
    function checkClock(event) {
      if (event.target !== audio) return;
      if (wakeRoute || beforeSleep) return;
      if (event.type !== 'timeupdate' || direct || !audioSource || !audioCtx ||
          !playbackWantsToPlay || audio.paused || audio.ended || audio.seeking || audio.muted || playerVolume <= 0 ||
          audio.readyState < 3 || !audioElementMatchesCurrentSong(audio)) {
        clockSample = null;
        return;
      }
      const now = performance.now(), media = audio.currentTime, render = audioCtx.currentTime;
      const s = clockSample;
      if (!s || s.el !== audio || s.ctx !== audioCtx || render !== s.render ||
          media < s.media || now - s.at > 10000 || media - s.media > (now - s.at) / 500 + 0.5) {
        clockSample = { el: audio, ctx: audioCtx, at: now, media, render };
      } else if (now - s.at >= 2500 && media - s.media >= 1.5) {
        void recover(true, 'Audio clock stalled. Switched to direct playback.');
      }
    }
    for (const type of ['timeupdate', 'seeking', 'waiting', 'pause', 'loadstart']) {
      document.addEventListener(type, checkClock, true);
    }
    // Browsers don't get NSWorkspace notifications. Check only during active
    // playback, and only reconnect after a real wall-clock gap with missing
    // media time. Ordinary background playback and buffering aren't wakes.
    function stopWatch() { clearTimeout(watchTimer); watchTimer = 0; wallSample = null; }
    function watch() {
      clearTimeout(watchTimer);
      if (nativePower || !playbackWantsToPlay || audio.ended) { stopWatch(); return; }
      const now = Date.now(), t = audio.currentTime, op = capturePlaybackOperation();
      if (!wakeRoute && !beforeSleep && !seekTransaction && wallSample && playbackOperationIsCurrent(wallSample.op)) {
        const gap = (now - wallSample.now) / 1000;
        if (gap > 12 && t - wallSample.time < gap * 0.5) {
          power('wake', ++browserCycle);
        }
      }
      wallSample = {now, time:t, op};
      watchTimer = setTimeout(watch, 4000);
    }
    document.addEventListener('playing', e => { if (e.target === audio && !watchTimer) watch(); }, true);
    document.addEventListener('pause', e => {
      if (!nativePower && e.target === audio) pausedAt = { el: audio, wall: Date.now(), mono: performance.now() };
    }, true);
    document.addEventListener('visibilitychange', () => { if (!document.hidden && !nativePower) watch(); });
    document.addEventListener('freeze', () => { if (!nativePower) power('sleep', ++browserCycle); });
    document.addEventListener('resume', () => { if (!nativePower && beforeSleep) power('wake', beforeSleep.cycle); });
    window.addEventListener('pageshow', e => { if (!nativePower && e.persisted) power('wake', ++browserCycle); });
    // Replace just this known VP handler, not other site click listeners.
    reset.removeEventListener('click', resetAudioOutput);
    reset.addEventListener('click', () => { void recover(true); });
    restore.addEventListener('click', () => { void recover(false); });
    showRoute();
    root.dataset.vpDesktopAudio = '2';
  }

  install();
  if (!document.documentElement.dataset.vpDesktopAudio && document.readyState === 'loading')
    document.addEventListener('DOMContentLoaded', install, { once: true });
})();
