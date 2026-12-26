(() => {
  const form = document.querySelector('.catalog-form');
  const total = form.querySelector('.ad-total');
  const kk = document.documentElement.lang === 'kk';
  const fields = [form.elements.width, form.elements.height];
  const store = window.AinekSelection;
  const previous = store?.get('office-size');
  if (Array.isArray(previous)) fields.forEach((el,i) => { if (!el.value) el.value = previous[i] || ''; });
  const format = x => x.toLocaleString('ru-RU',{maximumFractionDigits:6});
  function display(){
    const [w,h] = fields.map(el=>el.valueAsNumber);
    total.textContent = '';
    if (!fields.every(el => el.validity.valid)) return;
    store?.set('office-size',fields.map(el=>el.value));
    if (!w || !h) return;
    if (w<600 || h<1000 || w>20000 || h>6000) {
      total.textContent = kk?'Бұл өлшемді жеке есептейміз':'Для этих размеров нужен индивидуальный расчёт';
      return;
    }
    const area = w*h/1000000;
    total.textContent = format(area)+' м² · '+(kk?'':'от ')+format(Math.round(45000*area))+' ₸'+(kk?' бастап':'');
  }
  form.addEventListener('input', display);
  window.addEventListener('pageshow', display);
  display();
})();
