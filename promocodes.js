(() => {
  'use strict';
  const panel = document.querySelector('.promo-panel');
  const list = document.getElementById('promoList');
  const status = document.getElementById('promoStatus');
  if (!panel || !list || !status) return;
  let codes = null, renderedDay = '';
  const zone = 'Europe/Moscow';
  const dateFormat = new Intl.DateTimeFormat('ru-RU', {day:'numeric', month:'long', year:'numeric', timeZone:'UTC'});
  const validDate = date => /^\d{4}-\d{2}-\d{2}$/.test(date) &&
    Number.isFinite(Date.parse(date)) && new Date(date).toISOString().slice(0,10) === date;
  function today() {
    const parts = new Intl.DateTimeFormat('en-CA', {timeZone:zone, year:'numeric', month:'2-digit', day:'2-digit'}).formatToParts(new Date());
    const get = type => parts.find(part => part.type === type).value;
    return [get('year'),get('month'),get('day')].join('-');
  }
  async function copy(code, button) {
    try {
      if (!navigator.clipboard?.writeText) throw Error('Clipboard unavailable');
      await navigator.clipboard.writeText(code);
    } catch {
      const area = document.createElement('textarea');
      area.value = code;
      area.style.cssText = 'position:fixed;left:0;top:0;opacity:0;pointer-events:none';
      document.body.append(area);
      area.select();
      let copied = false;
      try { copied = document.execCommand('copy'); } catch {}
      area.remove();
      if (!copied) { status.textContent = 'Не удалось скопировать. Выделите код вручную.'; status.hidden = false; return; }
    }
    button.classList.add('copied');
    button.setAttribute('aria-label','Скопировано: '+code);
    button.querySelector('span').textContent = 'Скопировано!';
    status.textContent = 'Скопировано: '+code;
    status.hidden = false;
    clearTimeout(button.copyTimer);
    button.copyTimer = setTimeout(() => {
      button.classList.remove('copied');
      button.setAttribute('aria-label','Скопировать '+code);
      button.querySelector('span').textContent = 'Копировать';
      status.hidden = true;
    }, 1700);
  }
  function display(promos) {
    const now = today();
    renderedDay = now;
    const active = promos.filter(p => p && typeof p.code === 'string' && p.code.trim() && typeof p.expires === 'string' && validDate(p.expires) && p.expires >= now)
      .sort((a,b) => a.expires.localeCompare(b.expires));
    list.replaceChildren();
    for (const promo of active) {
      const code = promo.code.trim();
      const card = document.createElement('li');
      card.className = 'promo-code';
      const text = document.createElement('div');
      text.className = 'promo-code-text';
      const label = document.createElement('strong');
      label.textContent = code;
      const date = document.createElement('time');
      date.dateTime = promo.expires;
      date.textContent = 'До '+dateFormat.format(new Date(promo.expires)).replace(/ г\.$/,'');
      text.append(label,date);
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'copy-promo';
      button.setAttribute('aria-label','Скопировать '+code);
      button.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg><span>Копировать</span>';
      button.addEventListener('click', () => copy(code,button));
      card.append(text,button);
      list.append(card);
    }
    status.textContent = '';
    status.hidden = true;
    updateVisibility();
  }
  // The navigation uses hash routes for the other catalog sections.
  function updateVisibility() {
    const otherSection = ['#calc', '#guides', '#tools'].includes(location.hash);
    panel.hidden = otherSection || list.children.length === 0;
  }
  window.addEventListener('hashchange', updateVisibility);
  fetch('promocodes.json', {cache:'no-cache'})
    .then(r => {if(!r.ok) throw Error('Не удалось загрузить список');return r.json()})
    .then(data => {if(!Array.isArray(data)) throw Error('Неверный формат');codes = data;display(codes)})
    .catch(err => {panel.hidden = true;console.warn('Не удалось загрузить промокоды:',err)});
  // Recheck the date if a page remains open across midnight in Moscow.
  function updateDate() {if(codes && today() !== renderedDay) display(codes)}
  document.addEventListener('visibilitychange', () => {if(!document.hidden) updateDate()});
  window.addEventListener('pageshow', () => {updateDate();updateVisibility()});
  setInterval(updateDate, 60000);
})();
