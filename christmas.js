/* December 2026, America/Chicago (UTC-06:00 throughout this window). */
(function () {
  'use strict';
  var start = Date.parse('2026-12-01T00:00:00-06:00');
  var end = Date.parse('2027-01-01T00:00:00-06:00');
  var key = 'bql-christmas-2026-seen-wave-v6';
  var motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (Date.now() < start || Date.now() >= end || motion.matches) return;
  // Same tab session across every page; unavailable storage skips the greeting.
  try {
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, '1');
  } catch (_) { return; }
  var pending = 2;
  var santaSprite = true;
  var santaAsset = 'images/santa-wave-sprite-v6.webp';
  [santaAsset, 'images/reindeer-trot-fast-v5.png'].forEach(function (src, index) {
    var asset = new Image();
    asset.onload = function () { if (--pending === 0) play(); };
    asset.onerror = function () {
      if (index === 0 && santaSprite) {
        santaSprite = false;
        santaAsset = 'images/santa-movie-fast-v5.png';
        asset.src = santaAsset;
      }
    };
    asset.fetchPriority = 'high';
    asset.src = src;
  });
  function play() {
  if (Date.now() >= end || motion.matches) return;
  var overlay = document.createElement('div');
  overlay.className = 'bql-christmas';
  overlay.setAttribute('aria-hidden', 'true');
  overlay.innerHTML = `<div class="bql-christmas-flight">
  <svg viewBox="0 0 1080 260" xmlns="http://www.w3.org/2000/svg" focusable="false">
    <defs>
      <clipPath id="bql-santa-frame"><rect width="640" height="427"/></clipPath>
      <clipPath id="bql-trot-frame"><rect width="887" height="443.5"/></clipPath>
      <linearGradient id="bql-ribbon-silk" x1="0" y1="0" x2=".2" y2="1"><stop stop-color="#d4b1ef"/><stop offset=".15" stop-color="#9658c8"/><stop offset=".43" stop-color="#7137a8"/><stop offset=".72" stop-color="#49205f"/><stop offset="1" stop-color="#9658c8"/></linearGradient>
      <linearGradient id="bql-ribbon-silver"><stop stop-color="#a19aa8"/><stop offset=".45" stop-color="#fff5e9"/><stop offset="1" stop-color="#bab1c8"/></linearGradient>

      <linearGradient id="bql-beam"><stop stop-color="#ff344b" stop-opacity=".45"/><stop offset="1" stop-color="#ff344b" stop-opacity="0"/></linearGradient>
      <radialGradient id="bql-nose-glow"><stop stop-color="#fff"/><stop offset=".2" stop-color="#ff5665"/><stop offset=".5" stop-color="#ff243e" stop-opacity=".65"/><stop offset="1" stop-color="#ff243e" stop-opacity="0"/></radialGradient>
    </defs>
    <g class="bql-flight-bob">
      <g class="bql-christmas-banner">
        <path d="M5 111 46 119 44 180 4 175 18 145z" fill="#3b184f" stroke="#b7a3c6" stroke-width="1"/>
        <path d="m28 119 18 0-8 19zM29 170l15 10 0-17" fill="#21152e"/>
        <path d="M29 111Q144 91 267 111v65Q146 157 29 179z" fill="url(#bql-ribbon-silk)" stroke="url(#bql-ribbon-silver)" stroke-width="1.5"/>
        <path d="M34 116Q146 97 262 116M34 173Q145 153 262 171" fill="none" stroke="url(#bql-ribbon-silver)" stroke-width="1" opacity=".85"/>
        <path d="M33 120Q144 104 261 120" fill="none" stroke="#ead4ff" opacity=".22" stroke-width="3"/>
        <text x="148" y="135" text-anchor="middle" dominant-baseline="central" fill="#fff5e9" font-family="Georgia,serif" font-size="23" font-weight="bold" letter-spacing=".2">Merry Christmas!</text>
      </g>
      <path d="m267 141 30-7" fill="none" stroke="#c8b9d4" stroke-width="1.5"/>
      ${santaSprite ? '<g transform="translate(282 15.2734375) scale(.359375)"><g clip-path="url(#bql-santa-frame)"><image class="bql-santa-wave" href="' + santaAsset + '" width="640" height="1708" preserveAspectRatio="none"/></g></g>' : '<image class="bql-santa-movie" href="' + santaAsset + '" x="282" y="-8" width="230" height="200" preserveAspectRatio="xMidYMid meet"/>'}
      <path d="M448 87Q470 100 512 111" fill="none" stroke="#a186b4" stroke-width="2"/>
      <g class="bql-movie-reindeer">
        <g transform="translate(475 -30) scale(.524239)">
          <g clip-path="url(#bql-trot-frame)">
            <image class="bql-reindeer-trot" href="images/reindeer-trot-fast-v5.png" width="887" height="1774"/>
          </g>
        </g>
        <path class="bql-rudolph-beam" d="M923 56 1080 0v125z" fill="url(#bql-beam)"/>
        <circle class="bql-nose-halo" cx="923" cy="56" r="23" fill="url(#bql-nose-glow)"/>
      </g>
      <g fill="#fff"><path d="m312 210 2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/><path d="m551 191 2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/><circle cx="472" cy="220" r="2"/><circle cx="695" cy="202" r="2"/></g>
    </g>
  </svg></div>`;
  document.body.appendChild(overlay);
  var timer;
  function remove() {
    overlay.remove();
    clearTimeout(timer);
    motion.removeEventListener('change', onMotion);
    window.removeEventListener('pagehide', remove);
    window.removeEventListener('pageshow', onShow);
    document.removeEventListener('visibilitychange', onShow);
  }
  function onMotion(event) { if (event.matches) remove(); }
  function onShow() { if (Date.now() >= end) remove(); }
  overlay.addEventListener('animationend', function (event) {
    if (event.animationName === 'bql-christmas-cross') remove();
  });
  motion.addEventListener('change', onMotion);
  window.addEventListener('pagehide', remove);
  window.addEventListener('pageshow', onShow);
  document.addEventListener('visibilitychange', onShow);
  timer = setTimeout(remove, Math.min(13500, end - Date.now()));
  }
}());
