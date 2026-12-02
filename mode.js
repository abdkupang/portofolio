/* ═══════════════════════════════════════════════════════════
   mode.js — dua mode tampilan (dimuat paling awal di <head>)
   • hrd  (default): bersih & fokus ke hasil kerja. Tanpa maskot,
                     musik, efek suara, layar masuk, dan dekorasi.
   • fun  (opt-in) : pengalaman penuh dengan maskot Ami, musik, SFX.
   Pindah mode: tombol di pojok kiri-bawah, atau lewat link
   ?mode=fun / ?mode=hrd (mis. untuk dibagikan di media sosial).
═══════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  const KEY = 'portofolio-mode';
  let mode = 'hrd';
  try {
    const q = new URLSearchParams(location.search).get('mode');
    if (q === 'fun' || q === 'hrd') localStorage.setItem(KEY, q);
    mode = localStorage.getItem(KEY) === 'fun' ? 'fun' : 'hrd';
  } catch (_) {}
  const root = document.documentElement;
  root.dataset.mode = mode;
  window.__FUN = mode === 'fun';
  window.SiteMode = { mode, set(m) {
    try { localStorage.setItem(KEY, m); if (m === 'fun') sessionStorage.removeItem('gate-done'); } catch (_) {}
    const u = new URL(location.href); u.searchParams.delete('mode'); location.href = u.href;
  } };

  document.addEventListener('DOMContentLoaded', () => {
    const fun = mode === 'fun';
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'mode-toggle';
    b.setAttribute('aria-label', fun ? 'Pindah ke mode HRD (tampilan bersih)' : 'Nyalakan mode seru (maskot, musik, efek suara)');
    b.innerHTML = fun
      ? '<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="20" height="14" x="2" y="7" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>Mode HRD'
      : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/></svg>Mode seru';
    b.addEventListener('click', () => window.SiteMode.set(fun ? 'hrd' : 'fun'));
    document.body.appendChild(b);
  });
})();
