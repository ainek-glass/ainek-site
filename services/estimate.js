(() => {
  const form = document.querySelector('#quote');
  const {kind, width, height, qty, note} = form.elements;
  const kk = document.documentElement.lang === 'kk';
  const L = (ru, kz) => kk ? kz : ru;
  const preview = document.querySelector('#preview');
  const message = document.querySelector('#message');
  const send = document.querySelector('#send');
  const quick = document.querySelector('#quick');
  const initial = new URLSearchParams(location.search).get('variant')
    ?? window.AinekSelection?.get('kind');
  const contact = text => 'https://wa.me/77007202031?text=' + encodeURIComponent(text);
  const selected = () => {
    const label = kind.selectedOptions[0].textContent;
    const service = kind.dataset.service;
    if (!service) return label;
    return kind.value === '0' ? service : service + ' — ' + label;
  };
  if (initial !== null && Array.from(kind.options).some(o => o.value === initial)) {
    kind.value = initial;
  }
  function sync() {
    window.AinekSelection?.set('kind', kind.value);
    const brief = L('Здравствуйте! Прошу рассчитать стоимость. ', 'Сәлеметсіз бе! Бағасын есептеп беріңізші. ') + selected() + '.';
    document.querySelectorAll('.wa:not(#send)').forEach(a => a.href = contact(brief));
  }
  function resetDraft() {
    if (!preview.hidden) {
      preview.hidden = true;
      message.value = '';
      send.removeAttribute('href');
      sync();
    }
  }
  function check(input) {
    input.setCustomValidity(input.value && !/^[1-9][0-9]*$/.test(input.value)
      ? L('Укажите целое число больше нуля.', 'Нөлден үлкен бүтін сан енгізіңіз.') : '');
  }
  kind.addEventListener('change', () => { resetDraft(); sync(); });
  form.addEventListener('input', e => {
    if (e.target.type === 'number') check(e.target);
    resetDraft();
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    [width, height, qty].forEach(check);
    if (!form.reportValidity()) return;
    const lines = [
      L('Здравствуйте! Прошу рассчитать стоимость.', 'Сәлеметсіз бе! Бағасын есептеп беріңізші.'),
      selected(),
      L('Ширина × высота', 'Ені × биіктігі') + ' — ' + width.value + ' × ' + height.value + ' мм',
      L('Количество — ', 'Саны — ') + qty.value + L(' шт.', ' дана'),
      note.value.trim()
    ];
    message.value = lines.filter(Boolean).join('\n');
    send.href = quick.href = contact(message.value);
    preview.hidden = false;
    send.focus({preventScroll:true});
    preview.scrollIntoView({block:'center'});
  });
  const box = document.querySelector('#lightbox');
  box.addEventListener('keydown', e => {
    if (e.key !== 'Tab' || box.hidden) return;
    const buttons = [...box.querySelectorAll('button')];
    const first = buttons[0], last = buttons[buttons.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  for (const button of document.querySelectorAll('button[data-kind]')) {
    button.hidden = false;
    button.addEventListener('click', () => {
      kind.value = button.dataset.kind;
      kind.dispatchEvent(new Event('change', { bubbles: true }));
      document.getElementById('estimate').scrollIntoView({ block: 'start' });
      kind.focus({ preventScroll: true });
    });
  }
  form.hidden = false;
  sync();
})();
