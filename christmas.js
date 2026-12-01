/* December 2026, America/Chicago (UTC-06:00 throughout this window). */
(function () {
  'use strict';
  var start = Date.parse('2026-12-01T00:00:00-06:00');
  var end = Date.parse('2027-01-01T00:00:00-06:00');
  var key = 'bql-christmas-2026-seen';
  var motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (Date.now() < start || Date.now() >= end || motion.matches) return;
  // Same tab session across every page; unavailable storage skips the greeting.
  try {
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, '1');
  } catch (_) { return; }
  var overlay = document.createElement('div');
  overlay.className = 'bql-christmas';
  overlay.setAttribute('aria-hidden', 'true');
  overlay.innerHTML = `<div class="bql-christmas-flight">
  <svg viewBox="0 0 1080 260" xmlns="http://www.w3.org/2000/svg" focusable="false">
    <defs>
      <linearGradient id="bql-beam"><stop stop-color="#ff344b" stop-opacity=".45"/><stop offset="1" stop-color="#ff344b" stop-opacity="0"/></linearGradient>
      <radialGradient id="bql-nose-glow"><stop stop-color="#fff"/><stop offset=".2" stop-color="#ff5665"/><stop offset=".5" stop-color="#ff243e" stop-opacity=".65"/><stop offset="1" stop-color="#ff243e" stop-opacity="0"/></radialGradient>
      <g id="bql-deer" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
        <g class="bql-deer-back" fill="none"><path d="m37 139-15 26 17 17M88 140l18 24 23-6"/></g>
        <path d="M19 117q-10-3-13-13 15 0 23 10" fill="#9658c8"/>
        <ellipse cx="62" cy="122" rx="43" ry="23" fill="#21152e"/>
        <path d="m85 126 15-47 19 3-6 53" fill="#7137a8"/>
        <path d="m103 82-13-16q16-1 22 10" fill="#9658c8"/>
        <path d="M111 73 104 44m3 14-13-8m12 0 8-14m5 38 6-32m-3 15 14-8m-12-2-6-12" fill="none"/>
        <path d="M102 77q12-14 27-2l8 13 19 5q3 13-14 15l-29-6q-16-8-11-25" fill="#7137a8"/>
        <circle cx="128" cy="86" r="4" fill="#fff" stroke="none"/><circle cx="129" cy="86" r="1.8" fill="#17111e" stroke="none"/>
        <path d="m99 106 18 7-4 10-18-8" fill="#9658c8"/>
        <g class="bql-deer-front" fill="none"><path d="m45 140 10 24-16 17m55-42-10 27 21 10"/></g>
      </g>
    </defs>
    <g class="bql-flight-bob">
      <g class="bql-christmas-banner" stroke="#fff" stroke-width="3" stroke-linejoin="round">
        <path d="m12 111 28 5v64l-28 9 10-41z" fill="#21152e"/>
        <path d="M36 108q113-17 234 0v76q-122-17-234 0z" fill="#7137a8"/>
        <text x="153" y="139" stroke="none" fill="#fff" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="28" font-weight="800">Merry</text>
        <text x="153" y="170" stroke="none" fill="#fff" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="28" font-weight="800">Christmas!</text>
      </g>
      <path d="m270 146 47-11" fill="none" stroke="#fff" stroke-width="3"/>
      <g stroke="#fff" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
        <path d="M337 120q-31-54 12-62 34-8 40 43" fill="#21152e"/>
        <path d="m342 67 10-12 13 5" fill="none"/>
        <path d="M366 112q-8-26 5-41l29-6q26 20 24 54" fill="#7137a8"/>
        <path d="m402 83 22 12 22-8 5 8-25 14-30-13" fill="#7137a8"/>
        <path d="m443 85 10-2 5 8-8 7" fill="#fff"/>
        <circle cx="389" cy="55" r="22" fill="#9658c8"/>
        <path d="M368 55q-2 41 24 34 17-8 20-30l-12 9-10-7-9 7z" fill="#fff"/>
        <path d="M370 37q3-31 29-29l20 22-17-3-10 13" fill="#7137a8"/>
        <path d="m368 37 32-5 4 10-35 5z" fill="#fff"/>
        <circle cx="420" cy="30" r="7" fill="#fff"/>
        <circle cx="397" cy="52" r="2.5" fill="#17111e" stroke="none"/>
        <path d="m395 61 9-2" stroke="#17111e" stroke-width="2"/>
        <path d="M316 106q28 22 73 14h33q25-1 30-30 17 35-10 62H342q-24-11-26-46z" fill="#7137a8"/>
        <path d="M335 140q48 12 103-4" fill="none" stroke="#9658c8" stroke-width="7"/>
        <path d="m350 155-8 20m82-21 8 18m-111 5h126q27 0 27-20" fill="none" stroke-width="5"/>
        <path d="M451 92q91 40 147 2t149 0 132-4" fill="none" stroke="#9658c8" stroke-width="2"/>
      </g>
      <g transform="translate(474 20) scale(.9)"><use href="#bql-deer"/></g>
      <g transform="translate(615 7) scale(.9)"><use href="#bql-deer"/></g>
      <g transform="translate(756 -6) scale(.9)"><use href="#bql-deer"/>
        <path class="bql-rudolph-beam" d="M154 97 350 26v143z" fill="url(#bql-beam)"/>
        <circle class="bql-nose-halo" cx="154" cy="97" r="29" fill="url(#bql-nose-glow)"/>
        <circle cx="154" cy="97" r="7" fill="#ff243e" stroke="#fff" stroke-width="2"/>
        <circle cx="156" cy="95" r="2" fill="#fff"/>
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
  timer = setTimeout(remove, Math.min(18500, end - Date.now()));
}());
