(() => {
  const form = document.querySelector('.catalog-form');
  if (!form) return;

  const kk = document.documentElement.lang === 'kk';
  const text = (ru, kz) => kk ? kz : ru;
  const select = form.elements.product;
  const groups = [...form.querySelectorAll('[data-options]')];
  const panels = [...document.querySelectorAll('[data-detail]')];
  const preview = form.querySelector('.preview');
  const controls = [];
  const activeGroup = () => groups.find(group => group.dataset.options === select.value);
  const activeOption = () => activeGroup()?.querySelector(':checked');
  const dismissPreview = () => { preview.hidden = true; };

  // Without JavaScript each product card is a normal link to its service page.
  document.querySelectorAll('a[data-product]').forEach(link => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = link.className;
    button.dataset.product = link.dataset.product;
    button.append(...link.childNodes);
    link.replaceWith(button);
    button.addEventListener('click', () => {
      select.value = button.dataset.product;
      syncSelection();
    });
    controls.push(button);
  });

  function syncSelection() {
    const chosen = select.value;
    if (groups.some(group => group.dataset.options === 'cabinet')) {
      const forCabinet = chosen === 'cabinet';
      const count = form.elements.doors;
      if (count.dataset.baseMin == null) count.dataset.baseMin = count.min;
      count.min = forCabinet ? '1' : count.dataset.baseMin;
      for (const field of [form.elements.width, form.elements.height]) {
        if (field.dataset.example == null) field.dataset.example = field.placeholder;
        field.placeholder = forCabinet ? '' : field.dataset.example;
      }
    }
    for (const group of groups) {
      group.hidden = group.disabled = group.dataset.options !== chosen;
    }
    for (const button of controls) {
      button.setAttribute('aria-pressed', String(button.dataset.product === chosen));
    }
    for (const panel of panels) {
      panel.hidden = panel.dataset.detail !== chosen;
      if (!panel.hidden) {
        const detail = panel.querySelector('.detail-link');
        const url = new URL(detail.href);
        url.searchParams.set('product', chosen);
        if (activeOption()) url.searchParams.set('variant', activeOption().value);
        detail.href = url.href;
      }
      for (const button of panel.querySelectorAll('[data-variant]')) {
        button.setAttribute('aria-pressed', String(button.dataset.variant === activeOption()?.value));
      }
    }
    // Store only catalogue codes. Keep the language links as written in the HTML.
    const variants = {};
    for (const group of groups) {
      variants[group.dataset.options] = group.querySelector(':checked')?.value;
    }
    window.AinekSelection?.set('catalog', { product: chosen, variants });
    dismissPreview();
  }

  for (const panel of panels) {
    panel.addEventListener('click', event => {
      const button = event.target.closest('button[data-variant]');
      if (!button) return;
      const field = [...activeGroup().querySelectorAll('input')].find(input => input.value === button.dataset.variant);
      if (field) field.checked = true;
      syncSelection();
    });
  }
  select.addEventListener('change', syncSelection);
  groups.forEach(group => group.addEventListener('change', syncSelection));
  form.addEventListener('input', dismissPreview);
  const params = new URLSearchParams(location.search);
  const saved = window.AinekSelection?.get('catalog');
  // Direct links to a service or a specific variant take precedence over tab history.
  const direct = params.has('product') || params.has('variant');
  const requested = direct ? params.get('product') : saved?.product;
  const validProduct = [...select.options].some(option => option.value === requested);
  if (validProduct) select.value = requested;
  for (const group of groups) {
    const product = group.dataset.options;
    let value = saved?.variants?.[product];
    if (direct && product === select.value) {
      value = validProduct || !params.has('product') ? params.get('variant') : null;
    }
    const option = [...group.querySelectorAll('input')].find(input => input.value === value);
    if (option) option.checked = true;
  }
  syncSelection();

  function prepare(withPlan) {
    const label = select.selectedOptions[0].text;
    const lines = [text('Здравствуйте! Прошу рассчитать:', 'Сәлеметсіз бе! Бағасын есептеп беріңізші:'), label];
    const variant = activeOption()?.nextElementSibling.textContent;
    if (variant) lines.push(variant);
    const cabinet = select.value === 'cabinet';
    const fields = [
      ['width', cabinet ? text('Ширина дверцы', 'Есіктің ені') : text('Ширина', 'Ені'), ' мм'],
      ['height', cabinet ? text('Высота дверцы', 'Есіктің биіктігі') : text('Высота', 'Биіктігі'), ' мм'],
      ['doors', cabinet ? text('Количество дверец', 'Есік саны') : text('Количество дверей', 'Есіктер саны'), text(' шт.', ' дана')],
      ['place', text('Населённый пункт', 'Елді мекен'), ''],
      ['notes', text('Пожелания', 'Қосымша ақпарат'), '']
    ];
    for (const [name, title, unit] of fields) {
      const value = form.elements[name].value.trim();
      if (value) lines.push(title + ': ' + value + unit);
    }
    if (withPlan) lines.push(cabinet ? text('Могу прислать фото или эскиз шкафа.', 'Шкафтың фотосын немесе эскизін жібере аламын.') : text('Могу прислать план или фото объекта.', 'Нысанның жоспарын немесе фотосын жібере аламын.'));
    const message = lines.join('\n');
    preview.querySelector('p').textContent = message;
    const send = preview.querySelector('a');
    send.href = 'https://wa.me/77007202031?text=' + encodeURIComponent(message);
    preview.hidden = false;
    send.focus();
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    prepare(false);
  });
  form.querySelector('.plan').addEventListener('click', () => {
    if (form.reportValidity()) prepare(true);
  });
})();
