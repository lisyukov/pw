(() => {
            'use strict';
            const DEFAULTS = {base: 0, baseBound: 0, hardened: 0, hardenedBound: 0, charms: 0, silver: 0, coins: 0, goldPrice: 2000000, scalePrice: 15000000, charmPrice: 9500000, donation: 0, daily: true, double: true, twins: 0, eventDays: 0, clan: 0, current: 0, cumulativeSilver: false, subscription: false};
            const KEY = PWStore.key+'-legacy'; // Used only to migrate the old browser settings once.
            
            let ready = false, revision = 0, dirty = false, saving = false, conflict = false, lastSaved = '', saveTimer;
            const nf = new Intl.NumberFormat('ru-RU', {maximumFractionDigits: 0});
            const nf3 = new Intl.NumberFormat('ru-RU', {maximumFractionDigits: 3});
            const nf2 = new Intl.NumberFormat('ru-RU', {maximumFractionDigits: 2});
            function number(v) {const n = Number(String(v ?? '').replace(/\s/g, '').replace(',', '.')); return Number.isFinite(n) ? Math.min(1e12, Math.max(0, Math.trunc(n))) : 0;}
            function normalize(value) {
                const input = value && typeof value === 'object' ? value : {};
                const result = {...DEFAULTS};
                for (const key of Object.keys(DEFAULTS)) {
                    if (!(key in input)) continue;
                    result[key] = typeof DEFAULTS[key] === 'boolean' ? input[key] === true : number(input[key]);
                }
                for (const [key, allowed] of Object.entries({donation: [0, 30, 40], eventDays: [0, 1, 2, 3], clan: [0, 1, 2, 3, 4, 5, 6, 7, 8], current: [0, 1, 2]})) if (!allowed.includes(result[key])) result[key] = DEFAULTS[key];
                return result;
            }
            function calculateGrade(value, grade) {
                const s = normalize(value);
                const complete = s.current >= grade;
                const target = grade === 1 ? 268 : (s.current === 1 ? 388 : 656);
                const gradeSilver = grade === 1 ? 200000000 : (s.cumulativeSilver && s.current === 0 ? 440000000 : 240000000);
                const hardenedStock = s.hardened + s.hardenedBound;
                const baseStock = s.base + s.baseBound;
                const hardenedMissing = Math.max(0, target - hardenedStock);
                const baseMissing = Math.max(0, (target - hardenedStock) * 5 - baseStock);
                const charmsMissing = Math.max(0, hardenedMissing - s.charms);
                const scaleCost = baseMissing * s.scalePrice;
                const charmCost = charmsMissing * s.charmPrice;
                const craftSilver = hardenedMissing * 5000000;
                const silverMissing = Math.max(0, craftSilver + gradeSilver - s.silver);
                const purchases = scaleCost + charmCost;
                const total = Math.max(0, silverMissing + purchases - s.coins);
                const multiplier = s.donation === 0 ? 1 : 13.38 / ({30: 17.384, 40: 18.922}[s.donation]);
                const gold = s.goldPrice > 0 ? Math.floor((total / s.goldPrice) + 0.02 * (total / s.goldPrice)) : null;
                const rub = gold === null ? null : Math.floor(13.38 * gold) * multiplier;
                const saleGold = charmsMissing * 5.25;
                const saleRub = saleGold * 13.38 * multiplier;
                // Preserve the exact source coefficient and grouping before computing days.
                let runs = 0; if (s.daily) runs += 1 + 1 / 3; if (s.double) runs += 1;
                const farm = .20500000000000002 * runs + (5 / 30) * s.eventDays + s.clan / 7 + (2 + 1 / 3) * s.twins * .1;
                const days = baseMissing === 0 ? 0 : (farm > 0 ? Math.max(0, Math.ceil(((target - hardenedStock) * 5 - baseStock) / farm)) : null);
                const subscriptionBonus = s.subscription && s.daily ? (s.double ? 8 : 4) : 0;
                const subscriptionFarm = farm + subscriptionBonus;
                const subscriptionDays = baseMissing === 0 ? 0 : (subscriptionFarm > 0 ? Math.ceil(baseMissing / subscriptionFarm) : null);
                return {grade, complete, target, gradeSilver, hardenedMissing, baseMissing, charmsMissing, scaleCost, charmCost, craftSilver, silverMissing, purchases, total, gold, rub, saleGold, saleRub, farm, days, subscriptionBonus, subscriptionFarm, subscriptionDays};
            }
            // Small public pure interface for checking formulas without touching form state.
            window.PWNightWeapon = {defaults: {...DEFAULTS}, normalize, calculateGrade};
            let state = {...DEFAULTS};
            const controls = [...document.querySelectorAll('[data-night]')];
            function syncInputs() {controls.forEach(el => {const v = state[el.dataset.night]; if (el.type === 'checkbox') el.checked = v; else el.value = el.tagName === 'SELECT' ? String(v) : nf.format(v);});}
            function readInputs() {controls.forEach(el => {state[el.dataset.night] = el.type === 'checkbox' ? el.checked : number(el.value)}); state = normalize(state);}
            function row(title, value) {return '<div class="night-row"><span>' + title + '</span><strong>' + value + '</strong></div>';}
            function coins(value) {return nf.format(value) + ' юаней';}
            function renderGrade(grade) {
                const r = calculateGrade(state, grade);
                const title = grade === 1 ? 'Первый грейд · 80–40' : 'Второй грейд · 80–80';
                const chosen = state.current === grade;
                const head = '<div class="night-grade__head"><h2>' + title + '</h2>' + (r.complete ? '<span class="night-badge">' + (chosen ? 'Текущий грейд' : 'Уже получен') + '</span>' : '') + '<button type="button" class="night-btn" data-current="' + grade + '">' + (chosen ? 'Отменить выбор' : 'У меня этот грейд') + '</button></div>';
                if (r.complete) return '<section class="night-grade">' + head + '<p class="night-hint">Расходы на уже полученный грейд не рассчитываются.</p></section>';
                return '<section class="night-grade">' + head +
                    '<div class="night-group"><h3>Ресурсы</h3>' + row('Закалённой нужно всего', nf.format(r.target)) + row('Закалённой осталось сделать', nf.format(r.hardenedMissing)) + row('Обычной чешуи к покупке', nf.format(r.baseMissing)) + row('Амулетов к покупке', nf.format(r.charmsMissing)) + '</div>' +
                    '<div class="night-group"><h3>Покупка ресурсов</h3>' + row('Обычная чешуя', coins(r.scaleCost)) + row('Амулеты в комиссионке', coins(r.charmCost)) + row('Всего за ресурсы', coins(r.purchases)) + '</div>' +
                    '<div class="night-group"><h3>Серебро</h3>' + row('Крафт закалённой чешуи', nf.format(r.craftSilver)) + row('Расход на грейд', nf.format(r.gradeSilver)) + row('Не хватает с учётом запаса', nf.format(r.silverMissing)) + '</div>' +
                    '<div class="night-total">' + row('Осталось оплатить', coins(r.total)) + '</div>' +
                    '<div class="night-group"><h3>Если донатить на весь остаток</h3>' + row('Голд, с надбавкой 2%', r.gold === null ? 'Укажите цену голда' : nf.format(r.gold)) + row('Рубли с учётом акции', r.rub === null ? '—' : nf2.format(r.rub) + ' ₽') + '</div>' +
                    '<div class="night-group"><h3>Амулеты в распродажу · альтернатива</h3>' + row('Голд за оставшиеся амулеты', nf2.format(r.saleGold)) + row('Рубли за амулеты', nf2.format(r.saleRub) + ' ₽') + '<p class="night-hint">По 5,25 голда за штуку. Основной итог выше использует цену комиссионки.</p></div>' +
                    '<div class="night-group"><h3>Фарм обычной чешуи</h3>' + row('Среднее в день', nf3.format(r.farm)) + row('Осталось дней', r.days === null ? 'Нет источников фарма' : nf.format(r.days)) + '</div>' +
                    (state.subscription ? '<div class="night-subscription"><h3>Фарм с подпиской</h3>' + row('Среднее в день', nf3.format(r.farm) + ' + ' + nf.format(r.subscriptionBonus) + ' = ' + nf3.format(r.subscriptionFarm)) + row('Осталось дней', r.subscriptionDays === null ? 'Нет источников фарма' : nf.format(r.subscriptionDays)) + '<p class="night-hint">Бонус только одного основного персонажа: ' + nf.format(r.subscriptionBonus) + ' привязанных чешуй в день, шанс 100%. На твинов подписка не распространяется. При отключённом ежедневном ГШ бонус не учитывается.</p></div>' : '') + '</section>';
            }
            function render() {document.getElementById('nightResults').innerHTML = renderGrade(1) + renderGrade(2);}
            function status(text, failed = false) {const el = document.getElementById('nightStatus'); el.textContent = text; el.style.color = failed ? '#d93025' : '#8e8e93';}
            function request(action,body){return PWStore.request(action,body,DEFAULTS)}
 async function load() {
                if (saving) return;
                ready = false; document.getElementById('nightApp').inert = true;
                status('Загрузка параметров из браузера…');
                try {
                    const data = request('load');
                    let initial = normalize(data.parameters); revision = data.revision;
                    let migrated = false;
                    if (!data.initialized) {
                        try {const old = localStorage.getItem(KEY); if (old) {initial = normalize(JSON.parse(old)); migrated = true;} } catch (_) { }
                        state = initial; syncInputs(); render();
                        const saved = request('save', {revision, parameters: initial}); revision = saved.revision;
                    }
                    state = initial; lastSaved = JSON.stringify(state); dirty = false; conflict = false;
                    syncInputs(); render(); ready = true; document.getElementById('nightApp').inert = false;
                    document.getElementById('nightRetry').hidden = true;
                    status(migrated ? 'Параметры перенесены из браузера и сохранены в этом браузере' : 'Все параметры сохранены в этом браузере');
                } catch (e) {status('Не удалось загрузить параметры: ' + e.message, true); const b = document.getElementById('nightRetry'); b.hidden = false; b.textContent = 'Повторить загрузку';}
            }
            function save() {
                if (!ready) return;
                dirty = JSON.stringify(state) !== lastSaved;
                if (!dirty) return;
                if (!conflict) status('Есть несохранённые изменения');
                clearTimeout(saveTimer); flush();
            }
            async function flush() {
                clearTimeout(saveTimer);
                if (!ready || saving || !dirty || conflict) return;
                saving = true; const snapshot = JSON.stringify(state); status('Сохранение…');
                let success = false;
                try {
                    const data = request('save', {revision, parameters: JSON.parse(snapshot)});
                    revision = data.revision; lastSaved = snapshot; dirty = JSON.stringify(state) !== snapshot; success = true;
                    status(dirty ? 'Сохранение…' : 'Все параметры сохранены в этом браузере'); document.getElementById('nightRetry').hidden = true;
                } catch (e) {
                    dirty = true; conflict = Boolean(e.conflict); status(e.message + ' Изменения не сохранены.', true);
                    const b = document.getElementById('nightRetry'); b.hidden = false; b.textContent = conflict ? 'Загрузить из браузера' : 'Повторить сохранение';
                } finally {saving = false;}
                if (success && dirty) flush();
            }
            document.getElementById('nightRetry').addEventListener('click', () => {
                if (!ready) return load();
                if (conflict) {if (confirm('Загрузить параметры из браузера и отменить ваши несохранённые изменения?')) load();}
                else flush();
            });
            window.addEventListener('beforeunload', e => {if (dirty || saving) {e.preventDefault(); e.returnValue = '';} });
            document.addEventListener('visibilitychange', () => {if (document.hidden) flush();});
            controls.forEach(el => {
                el.addEventListener(el.type === 'checkbox' || el.tagName === 'SELECT' ? 'change' : 'input', () => {if (!ready) return; readInputs(); render(); save();});
                if (el.tagName === 'INPUT' && el.type !== 'checkbox') el.addEventListener('blur', () => {el.value = nf.format(state[el.dataset.night]);});
            });
            document.getElementById('nightResults').addEventListener('click', e => {if (!ready) return; const b = e.target.closest('[data-current]'); if (!b) return; const grade = number(b.dataset.current); state.current = state.current === grade ? 0 : grade; syncInputs(); render(); save();});
            document.getElementById('nightReset').addEventListener('click', () => {if (!ready) return; if (!confirm('Сбросить параметры этого калькулятора?')) return; state = {...DEFAULTS}; syncInputs(); render(); save();});

            document.querySelectorAll('.night-field img').forEach(img => img.addEventListener('error', () => img.remove(), {once: true}));
            syncInputs(); render(); load();
        })();
