import '../../listening-core.js?v=20261202';
import '../../listening-ui.js?v=20261202-private-history';

// These single-recording pages may play a Blob, but their configured source
// still identifies the same recording as the main library. Never count a silent mirror.
const audio = document.getElementById('audio');
const libraryRoot = new URL('../../', location.href);
if (audio) {
  window.VPListening.bind(audio, () => {
    const source = window.VP_THEATER_CONFIG?.audioUrl || audio.dataset.src || audio.getAttribute('src');
    if (!source || !audio.currentSrc) return null;
    const url = new URL(source, location.href);
    if (url.origin !== libraryRoot.origin || !url.pathname.startsWith(libraryRoot.pathname + 'songs/')) return null;
    if (!audio.currentSrc.startsWith('blob:') && new URL(audio.currentSrc).pathname !== url.pathname) return null;
    return {song:decodeURIComponent(url.pathname.slice(libraryRoot.pathname.length)), audible:!audio.muted && audio.volume > 0};
  });
  window.VPListening.init();
}
