(() => {
  const f = document.querySelector('[data-inquiry]');
  const kk = document.documentElement.lang === 'kk';
  const text = (ru, kz) => kk ? kz : ru;
  const storage = window.AinekSelection;
  const message = f.querySelector('[data-send]');
  f.hidden = false;
  const fields = [f.elements.kind, f.elements.width, f.elements.height, f.elements.count];
  const saved = storage?.get('inquiry');
  if (Array.isArray(saved)) fields.forEach((el, i) => { if (saved[i] != null) el.value = saved[i]; });
  function update() {
    const [kind,w,h,q] = fields;
    const good = fields.every(el => el.validity.valid);
    const area = f.querySelector('output');
    area.textContent = '';
    message.hidden = !good;
    f.querySelector("output").textContent = good ? "" : text("Проверьте размеры и количество. Введите целые положительные числа.", "Өлшемдер мен санын тексеріңіз. Бүтін оң сандарды жазыңыз.");
    if (!good) return;
    storage?.set('inquiry', fields.map(el => el.value));
    const parts = [f.dataset.inquiry, kind.options[kind.selectedIndex].text];
    if (w.value) parts.push(text('Ширина','Ені')+' '+w.value+' мм');
    if (h.value) parts.push(text('Высота','Биіктігі')+' '+h.value+' мм');
    if (q.value) parts.push(q.value+text(' шт.',' дана'));
    if (w.value && h.value && f.hasAttribute('data-flat')) {
      area.textContent = text('Площадь по размерам','Өлшем бойынша аудан')+' · '+
        (+w.value * +h.value * (+q.value || 1) / 1e6).toLocaleString('ru-RU',{maximumFractionDigits:6})+' м²';
      parts.push(area.textContent);
    }
    if (f.elements.notes.value.trim()) parts.push(f.elements.notes.value.trim());
    message.href = 'https://wa.me/77007202031?text='+encodeURIComponent(parts.join('\n'));
  }
  f.addEventListener('submit', e => e.preventDefault());
  f.addEventListener('input', update);
  f.addEventListener('change', update);
  f.addEventListener('invalid', () => { message.hidden = true; }, true);
  window.addEventListener('pageshow', update);
  update();
})();
