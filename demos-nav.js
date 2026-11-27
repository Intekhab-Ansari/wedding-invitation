(() => {
  if (document.getElementById('intek-demos-nav-host')) return;

  const DEMOS = [
    { id: 'original', label: 'Original', sub: 'Varanasi Temple · Aditya & Richa', href: '/' },
    { id: 'demo1', label: 'Demo 1', sub: 'Traditional Doors · Sagar & Twisha', href: '/demo1' },
    { id: 'demo2', label: 'Demo 2', sub: 'Royal Udaipur · Aarav & Meera', href: '/demo2' },
    { id: 'demo3', label: 'Demo 3', sub: 'Botanical Glasshouse · Kabir & Ananya', href: '/demo3' },
    { id: 'demo4', label: 'Demo 4', sub: 'Midnight Celestial · Zayn & Zara', href: '/demo4' }
  ];

  const path = window.location.pathname.replace(/\/+$/, '') || '/';

  const host = document.createElement('div');
  host.id = 'intek-demos-nav-host';
  host.style.cssText = 'position:fixed;bottom:18px;left:18px;z-index:99999;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;';
  document.body.appendChild(host);

  const shadow = host.attachShadow({ mode: 'open' });
  shadow.innerHTML = `
    <style>
      :host { all: initial; font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif; }
      .wrap { position: relative; display: inline-block; }
      .trigger {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 10px 16px;
        border-radius: 999px;
        border: 1px solid rgba(230, 193, 122, 0.55);
        background: rgba(16, 18, 28, 0.86);
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        color: #f7eedc;
        font-size: 12px;
        font-weight: 600;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        cursor: pointer;
        box-shadow: 0 10px 28px rgba(0, 0, 0, 0.35);
        transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;
      }
      .trigger:hover {
        transform: translateY(-2px);
        border-color: #f3d796;
        box-shadow: 0 14px 32px rgba(0, 0, 0, 0.45);
      }
      .star { color: #e6c17a; font-size: 13px; }
      .chev { transition: transform 0.22s ease; font-size: 10px; opacity: 0.8; }
      .wrap.open .chev { transform: rotate(180deg); }

      .menu {
        position: absolute;
        bottom: calc(100% + 10px);
        left: 0;
        width: min(86vw, 290px);
        padding: 10px;
        border-radius: 18px;
        border: 1px solid rgba(230, 193, 122, 0.4);
        background: rgba(14, 16, 26, 0.94);
        backdrop-filter: blur(16px);
        -webkit-backdrop-filter: blur(16px);
        box-shadow: 0 22px 50px rgba(0, 0, 0, 0.55);
        opacity: 0;
        transform: translateY(10px) scale(0.96);
        pointer-events: none;
        transition: opacity 0.22s ease, transform 0.22s ease;
        display: grid;
        gap: 6px;
      }
      .wrap.open .menu {
        opacity: 1;
        transform: translateY(0) scale(1);
        pointer-events: auto;
      }
      .menu-head {
        font-size: 10px;
        letter-spacing: 0.2em;
        text-transform: uppercase;
        color: rgba(230, 193, 122, 0.8);
        padding: 4px 8px 2px;
      }
      .item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        padding: 9px 11px;
        border-radius: 12px;
        text-decoration: none;
        color: #f6f1e7;
        background: rgba(255, 255, 255, 0.04);
        border: 1px solid transparent;
        transition: background 0.18s ease, border-color 0.18s ease, transform 0.18s ease;
      }
      .item:hover {
        background: rgba(230, 193, 122, 0.14);
        border-color: rgba(230, 193, 122, 0.35);
        transform: translateX(2px);
      }
      .item.active {
        background: rgba(230, 193, 122, 0.18);
        border-color: rgba(230, 193, 122, 0.65);
      }
      .item-title { font-size: 13px; font-weight: 600; color: #fff8eb; }
      .item-sub { font-size: 11px; color: rgba(246, 241, 231, 0.68); margin-top: 2px; }
      .badge {
        font-size: 9px;
        font-weight: 700;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        padding: 3px 7px;
        border-radius: 999px;
        background: #e6c17a;
        color: #10121c;
        flex-shrink: 0;
      }
      .arrow { font-size: 12px; color: #e6c17a; opacity: 0.8; flex-shrink: 0; }
    </style>
    <div class="wrap" id="wrap">
      <div class="menu" role="menu" aria-label="All Wedding Demos">
        <div class="menu-head">Switch Invitation Demo</div>
        ${DEMOS.map((d) => {
          const active = path === d.href || (d.href !== '/' && path.startsWith(d.href));
          return `
            <a class="item ${active ? 'active' : ''}" href="${d.href}" role="menuitem">
              <div>
                <div class="item-title">${d.label}</div>
                <div class="item-sub">${d.sub}</div>
              </div>
              ${active ? '<span class="badge">Active</span>' : '<span class="arrow">→</span>'}
            </a>
          `;
        }).join('')}
      </div>
      <button class="trigger" id="btn" type="button" aria-expanded="false" aria-label="More Demos">
        <span class="star">✦</span>
        <span>More Demos</span>
        <span class="chev">▲</span>
      </button>
    </div>
  `;

  const wrap = shadow.getElementById('wrap');
  const btn = shadow.getElementById('btn');

  const toggle = (force) => {
    const next = typeof force === 'boolean' ? force : !wrap.classList.contains('open');
    wrap.classList.toggle('open', next);
    btn.setAttribute('aria-expanded', String(next));
  };

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggle();
  });

  document.addEventListener('click', (e) => {
    if (!host.contains(e.target)) toggle(false);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') toggle(false);
  });
})();
