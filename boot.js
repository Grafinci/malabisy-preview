// First page of the online preview. Starts the engine as a service worker, or inside the page where that is blocked.
(() => {
  const B = '/malabisy-preview';
  const own = u => u.origin === location.origin && u.pathname.startsWith(B) && !/^\/(assets\/|catalogue|sw\.js|boot\.js)/.test(u.pathname.slice(B.length));
  const say = x => { const t = document.getElementById('t'); if (t) t.innerHTML = x; document.getElementById('b')?.remove(); };
  const failed = () => say('حصلت مشكلة في التحميل، اعمل ريفريش<br>Loading failed, please refresh');

  async function inPage() {
    try {
      await new Promise((ok, no) => { const s = document.createElement('script'); s.src = B + '/sw.js'; s.onload = ok; s.onerror = no; document.head.append(s); });
      const net = window.fetch.bind(window);
      const ask = async (url, opt) => {
        for (let i = 0; i < 4; i++) {
          const r = await self.__answer(new Request(url, opt));
          if (r.status !== 302) return [r, url];
          url = r.headers.get('location'); opt = undefined;
        }
        throw new Error('too many redirects');
      };
      window.fetch = async (a, b) => { const u = new URL(a.url || a, location.href); return own(u) ? (await ask(u.href, b))[0] : net(a, b); };
      const show = async (href, opt, push) => {
        const [r, url] = await ask(href, opt), html = await r.text();
        if (push) history.pushState(null, '', url);
        document.open(); document.write(html); document.close(); scrollTo(0, 0);
        document.addEventListener('click', e => {
          const a = e.target.closest?.('a[href]');
          if (!a || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || a.target) return;
          const u = new URL(a.href);
          if (!own(u) || (u.hash && u.pathname === location.pathname)) return;
          e.preventDefault(); show(u.href, undefined, true);
        });
        document.addEventListener('submit', e => {
          if (e.defaultPrevented) return;
          const f = e.target, u = new URL(f.getAttribute('action') || location.href, location.href);
          if (!own(u)) return;
          e.preventDefault();
          const d = new URLSearchParams(new FormData(f, e.submitter));
          if (f.method === 'post') return show(u.href, { method: 'POST', body: d }, true);
          u.search = d; show(u.href, undefined, true);
        });
      };
      window.onpopstate = () => show(location.href);
      await show(location.href);
    } catch (e) { console.error(e); failed(); }
  }

  if (!('serviceWorker' in navigator)) return inPage();
  navigator.serviceWorker.register(B + '/sw.js', { scope: B + '/' }).then(r => {
    const w = r.installing || r.waiting || r.active;
    if (w.state === 'activated') return navigator.serviceWorker.controller ? inPage() : location.reload();
    w.addEventListener('statechange', () => { if (w.state === 'activated') location.reload(); if (w.state === 'redundant') inPage(); });
  }).catch(inPage);
})();
