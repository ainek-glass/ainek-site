(() => {
  // Нажатие кнопки связи — не подтверждённая заявка или состоявшийся звонок.
  const googleAdsId = 'AW-18498019293';
  const contactConversion = googleAdsId + '/fs7KCNWeurYdEN2_xfRE';
  if (typeof window.gtag !== 'function') {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', googleAdsId);
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + googleAdsId;
    document.head.appendChild(tag);
  }
  document.addEventListener('click', event => {
    if (event.defaultPrevented || (event.button !== undefined && event.button !== 0)) return;
    const link = event.target.closest?.('a[href]');
    if (!link) return;
    const url = new URL(link.href, window.location.href);
    const isWhatsApp = url.protocol === 'https:' && url.hostname === 'wa.me' &&
      /^\/(77007202031|77077202031)\/?$/.test(url.pathname);
    const isPhone = url.protocol === 'tel:' &&
      /^\+?(77007202031|77077202031)$/.test(url.pathname.replace(/[\s()-]/g, ''));
    if (!isWhatsApp && !isPhone) return;
    const sameTab = isWhatsApp && (!link.target || link.target === '_self') &&
      !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey;
    let navigated = false;
    const continueToContact = () => {
      if (navigated || !sameTab) return;
      navigated = true;
      window.location.assign(link.href);
    };
    if (sameTab) {
      event.preventDefault();
      window.setTimeout(continueToContact, 800);
    }
    try {
      window.gtag('event', 'conversion', {
        send_to: contactConversion,
        contact_method: isWhatsApp ? 'whatsapp_click' : 'phone_click',
        transport_type: 'beacon',
        event_callback: continueToContact,
        event_timeout: 700
      });
    } catch (_) { continueToContact(); }
  });
})();

(() => {
  // Фильтр объектов на главной
  const chips = document.querySelectorAll('.chip[data-filter]');
  chips.forEach(chip => chip.addEventListener('click', () => {
    const kind = chip.dataset.filter;
    chips.forEach(c => c.setAttribute('aria-pressed', String(c === chip)));
    document.querySelectorAll('.project').forEach(p => { p.hidden = kind !== 'all' && p.dataset.kind !== kind; });
  }));

  // Просмотр фото: листание внутри одной группы
  const box = document.getElementById('lightbox');
  if (!box) return;
  const photo = box.querySelector('img'), count = box.querySelector('.lb-count');
  let links = [], pos = 0, opener = null;
  const show = n => {
    if (!links.length) return;
    pos = (n + links.length) % links.length;
    photo.src = links[pos].getAttribute('href');
    photo.alt = links[pos].querySelector('img')?.alt || '';
    count.textContent = (pos + 1) + ' / ' + links.length + (photo.alt ? ' — ' + photo.alt : '');
  };
  const close = () => { box.hidden = true; document.body.style.overflow = ''; opener?.focus(); };
  document.querySelectorAll('.gallery a').forEach(a => a.addEventListener('click', ev => {
    ev.preventDefault();
    opener = a;
    links = [...a.closest('.gallery').querySelectorAll('a')];
    show(links.indexOf(a));
    box.hidden = false;
    document.body.style.overflow = 'hidden';
    box.querySelector('.lb-close').focus();
  }));
  box.querySelector('.lb-close').onclick = close;
  box.querySelector('.lb-prev').onclick = () => show(pos - 1);
  box.querySelector('.lb-next').onclick = () => show(pos + 1);
  box.addEventListener('click', ev => { if (ev.target === box) close(); });
  let x0 = null;
  box.addEventListener('touchstart', ev => { x0 = ev.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', ev => {
    if (x0 === null) return;
    const dx = ev.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) show(pos + (dx < 0 ? 1 : -1));
  });
  document.addEventListener('keydown', ev => {
    if (box.hidden) return;
    if (ev.key === 'Escape') close();
    if (ev.key === 'ArrowRight') show(pos + 1);
    if (ev.key === 'ArrowLeft') show(pos - 1);
  });
})();

// Keep click attribution in the tab and transfer it only as a sealed reference.
(() => {
  const publicKey = {"kty":"EC","x":"mBKsriBU_lYS-ML0bqsNkiANWBBppq7upj4TwrDs_9s","y":"VaH2JkCtR1sa9QJfUPvTsU33pQpX2qLLFS-M-Br0eyY","crv":"P-256"};
  const storageKey = 'ainek.quote-reference.v1';
  const validClick = value => /^[A-Za-z0-9_-]{1,512}$/.test(value || '');
  const encode = bytes => btoa(String.fromCharCode(...new Uint8Array(bytes)))
    .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const text = new TextEncoder();
  const query = new URLSearchParams(location.search);
  const click = query.get('gclid');
  let previous;
  try { previous = JSON.parse(sessionStorage.getItem(storageKey)); } catch {}
  const otherCampaign = ['gbraid', 'wbraid', 'utm_source', 'utm_medium'].some(k => query.has(k));
  const reuse = previous && Date.now() - previous.time < 86400000 &&
    (click ? previous.click === click : !otherCampaign);
  const record = reuse ? previous : {
    id: 'AK-' + crypto.randomUUID().replaceAll('-', '').slice(0, 16).toUpperCase(),
    time: Date.now(), click: validClick(click) ? click : '', token: ''
  };
  function remember() {
    try { sessionStorage.setItem(storageKey, JSON.stringify(record)); } catch {}
  }
  remember();
  function tag(link) {
    if (!link || !link.href) return;
    const url = new URL(link.href);
    if (url.origin !== 'https://wa.me' || !/^\/(77007202031|77077202031)\/?$/.test(url.pathname)) return;
    let message = url.searchParams.get('text') || '';
    // Site scripts may replace the message after a product or language change.
    const prefix = document.documentElement.lang === 'kk' ? 'Өтінім №' : 'Обращение №';
    const suffix = prefix + record.id + (record.token ? '\nAD1.' + record.token : '');
    if (message.endsWith(suffix)) return;
    message = message.replace(/(?:\n\n)?(?:Обращение №|Өтінім №)AK-[A-F0-9]{16}(?:\nAD1\.[A-Za-z0-9_-]+)?$/, '');
    url.searchParams.set('text', (message ? message + '\n\n' : '') + suffix);
    link.href = url.href;
  }
  function refresh() {
    document.querySelectorAll('a[href*="wa.me/"]').forEach(tag);
  }
  document.addEventListener('click', e => tag(e.target.closest?.('a[href]')), true);
  // Wait for the other deferred scripts to populate default WhatsApp messages.
  function watchLinks() {
    refresh();
    new MutationObserver(changes => {
      for (const change of changes) {
        if (change.target.matches('a[href*="wa.me/"]')) tag(change.target);
      }
    }).observe(document.body, {subtree:true, attributes:true, attributeFilter:['href']});
  }
  if (document.readyState === 'complete') watchLinks();
  else document.addEventListener('DOMContentLoaded', watchLinks, {once:true});
  if (!record.click || record.token) return;
  async function seal() {
    const algorithm = {name:'ECDH', namedCurve:'P-256'};
    const recipient = await crypto.subtle.importKey('jwk', publicKey, algorithm, false, []);
    const sender = await crypto.subtle.generateKey(algorithm, true, ['deriveKey']);
    const aes = await crypto.subtle.deriveKey({name:'ECDH', public:recipient}, sender.privateKey,
      {name:'AES-GCM', length:256}, false, ['encrypt']);
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const encrypted = await crypto.subtle.encrypt({name:'AES-GCM', iv, additionalData:text.encode(record.id)},
      aes, text.encode(record.click));
    const senderKey = new Uint8Array(await crypto.subtle.exportKey('raw', sender.publicKey));
    record.token = encode([...senderKey, ...iv, ...new Uint8Array(encrypted)]);
    remember();
    if (document.readyState === 'complete') refresh();
  }
  seal().catch(() => {}); // An unavailable tracking feature must never prevent contact.
})();
