(() => {
            'use strict';

            const DEFAULTS = {materials: [], swap: [], rates: {coinsPerGold: 1400000, rubPerGold: 13.6}};
            
            let revision = 0, ready = false, dirty = false, saving = false, conflict = false;
            let saveTimer, lastSaved = '', pendingCount = 0;
            const ORIGINAL_ICONS = new Set([2000,2003,2004,21377,21378,25154,38153,38154,38155,47264,47269,47273,47274,47275,47276,47277,47278,47280,47494,51059,52175,52176,52177,52178,52179,52180,52181,52182,52183,52184,52185,52186,52187,52188,52189,52190,52191,52192,52193,52194,52195,52196,52197,52198,52199,52200,52201,52202,52203,52204,52205,52206,52207,52208,52209,52210,52211,52212,52213,52214,52215,52216,52217,52218,52219,52220,52221,52222,52223,52224,54335,58680,58682,58683,58684,58685,68151,68152,68153,68154,68155,68156,69139,69141,69143,69167,69280,69281,75379,75625,75626,75627,75628,75898,75901,75903,75905,75907,75909,75911,75913,75915,75917,75940,79068,90257,90941,90942]);
            const LOCAL_ICONS = new Set([19,20,21,36,37,40,41,147,148,151,174,251,253,254,256,258,259,261,262,263,265,266,267,268,270,271,272,274,312,332,343,345,349,352,360,399,420,439,451,455,501,503,506,508,510,511,513,514,515,600,760,901,923,943,1860,1866,1874,1884,1889,1891,1892,1893,1894,1895,1927,1928,1929,1948,2000,2003,2004,3368,4354,4392,4667,4679,4851,4863,4878,4902,4926,4950,4998,5022,5047,5072,5114,5115,5116,5117,5118,5119,5120,5279,6015,6022,6029,6108,6115,6197,6202,6204,6209,6211,6216,8277,8324,8325,8326,8383,8386,8541,9248,9351,9483,9484,9971,9972,11128,12015,12035,12667,12669,13055,13056,13057,13152,13291,14851,14879,14906,15146,15305,15362,15382,15400,16586,18794,18810,18811,18812,18814,18826,18827,18828,18831,18833,18944,18954,18955,18956,18957,18958,18959,19261,19281,19288,19778,19781,20224,20234,21065,21195,21377,21378,21388,21389,21390,21391,21392,21393,21394,21395,21396,21397,22097,22099,22100,22101,22102,22104,22198,22366,23249,23611,23612,23613,23614,23615,23616,23617,23971,24032,24033,24034,24035,24036,24037,24116,24117,24118,24119,24120,25154,28132,31807,32402,32403,36488,36490,37010,37011,38153,38154,38155,47264,47269,47273,47274,47275,47276,47277,47278,47280,47494,48694,48695,49842,49843,49848,49849,50205,50206,50207,50208,50223,50224,50225,50226,50531,51059,52175,52176,52177,52178,52179,52180,52181,52182,52183,52184,52185,52186,52187,52188,52189,52190,52191,52192,52193,52194,52195,52196,52197,52198,52199,52200,52201,52202,52203,52204,52205,52206,52207,52208,52209,52210,52211,52212,52213,52214,52215,52216,52217,52218,52219,52220,52221,52222,52223,52224,53893,54335,58680,58682,58683,58684,58685,58763,59921,59926,59927,59928,59955,59956,59957,60019,61075,62847,64110,64111,65881,65883,68151,68152,68153,68154,68155,68156,69139,69141,69143,69167,69280,69281,69456,70472,70473,70476,70477,71012,73507,74299,75241,75379,75620,75625,75626,75627,75628,75630,75634,75639,75644,75649,75898,75901,75903,75905,75907,75909,75911,75913,75915,75917,75940,76328,76907,77683,77684,78146,79068,83898,83924,90257,90343,90941,90942]);
            const placeholderIcon = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
            const fallbackIcon = id => (ORIGINAL_ICONS.has(Number(id)) ? 'assets/icons/' : 'https://s3.regru.cloud/static.pwdatabase.ru/icons/items/') + encodeURIComponent(id) + '.png';
            const iconUrl = id => window.PWSwapIcons?.[id] || (LOCAL_ICONS.has(Number(id)) && !window.PWSwapIconsFailed ? placeholderIcon : fallbackIcon(id));
            const refreshIcons = () => document.querySelectorAll('img[data-pw-icon]').forEach(img => {
                if (LOCAL_ICONS.has(Number(img.dataset.pwIcon))) img.src = iconUrl(img.dataset.pwIcon);
            });
            document.addEventListener('pw-swap-icons-ready', refreshIcons);
            document.addEventListener('pw-swap-icons-error', refreshIcons);
            const ITEM_BASE = 'https://pwdatabase.ru/items/';
            const $ = (q, root = document) => root.querySelector(q);
            const $$ = (q, root = document) => Array.from(root.querySelectorAll(q));
            const nf0 = new Intl.NumberFormat('ru-RU', {maximumFractionDigits: 0});
            const nf2 = new Intl.NumberFormat('ru-RU', {maximumFractionDigits: 2});
            const rubFmt = new Intl.NumberFormat('ru-RU', {style: 'currency', currency: 'RUB', maximumFractionDigits: 2});

            let state = structuredCloneSafe(DEFAULTS);
            let editingMaterialUid = null;
            let editingSwapUid = null;

            function structuredCloneSafe(value) {
                return JSON.parse(JSON.stringify(value));
            }

            function uid(prefix) {
                return prefix + '_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8);
            }

            function num(value) {
                if (typeof value === 'number') return Number.isFinite(value) ? value : 0;
                const normalized = String(value ?? '')
                    .replace(/\s+/g, '')
                    .replace(',', '.')
                    .replace(/[^0-9.\-]/g, '');
                const result = Number(normalized);
                return Number.isFinite(result) ? result : 0;
            }

            function esc(value) {
                return String(value ?? '')
                    .replaceAll('&', '&amp;')
                    .replaceAll('<', '&lt;')
                    .replaceAll('>', '&gt;')
                    .replaceAll('"', '&quot;')
                    .replaceAll("'", '&#039;');
            }

            function fmtCoins(value) {return nf0.format(Math.round(value)) + '';}
            function fmtGold(value) {return nf2.format(value) + '';}

            // Формат для денежных полей: 200000000 -> 200 000 000.
            // Intl.NumberFormat для ru-RU может использовать неразрывные пробелы —
            // функция num() выше корректно удаляет их перед расчётами.
            function fmtInput(value) {
                return nf0.format(Math.round(num(value)));
            }

            function formatMoneyInput(input) {
                const digits = String(input.value ?? '').replace(/\D/g, '');
                if (digits === '') {
                    input.value = '';
                    return;
                }
                input.value = nf0.format(Number(digits));
            }

            function itemIconHtml(itemId, name) {
                const id = Math.max(0, Math.trunc(num(itemId)));
                if (!id) {
                    return '<span class="stone-icon no-image" title="ID предмета не указан"></span>';
                }
                const src = iconUrl(id);
                const href = ITEM_BASE + encodeURIComponent(id);
                return '<a class="stone-icon-link" href="' + href + '" target="_blank" rel="noopener noreferrer" title="Открыть ' + esc(name) + ' на pwdatabase.ru">' +
                    '<span class="stone-icon"><img src="' + src + '" data-pw-icon="' + id + '" alt="" decoding="async"></span></a>';
            }

            function bindImageErrors(root = document) {
                $$('img', root).forEach(img => {
                    if (img.dataset.errorBound) return;
                    img.dataset.errorBound = '1';
                    img.addEventListener('error', () => {
                        const holder = img.closest('.stone-icon');
                        if (holder) holder.classList.add('no-image');
                        img.remove();
                    }, {once: true});
                });
            }

            function status(message, failed = false) {
                $('#saveError').hidden = !failed;
                $('#saveStatus').textContent = failed ? message : '';
                $('#saveStatus').style.color = failed ? 'var(--ios-red)' : 'var(--ios-text-secondary)';
            }
            function request(action,body){return PWStore.request(action,body,DEFAULTS)}
 async function loadState() {
                try {
                    const saved = request('state');
                    state = {materials: saved.materials.map(normalizeMaterial), swap: saved.swap.map(normalizeSwap), rates: {coinsPerGold:saved.rates.coinsPerGold,rubPerGold:saved.rates.rubPerGold}};
                    revision = saved.revision;
                    lastSaved = JSON.stringify(state);
                    ready = true;
                    refreshAll();
                    $('#calculatorContent').inert = false;
                    $('#retryLoad').hidden = true;
                    status('Сохранено в браузере');
                } catch (e) {
                    status('Не удалось загрузить данные: ' + e.message, true);
                    $('#retryLoad').hidden = false;
                }
            }
            function normalizeMaterial(item) {
                return {
                    uid: String(item.uid || uid('mat')),
                    name: String(item.name || 'Без названия'),
                    itemId: Math.max(0, Math.trunc(num(item.itemId))),
                    need: Math.max(0, num(item.need)),
                    have: Math.max(0, num(item.have)),
                    price: Math.max(0, num(item.price)),
                    unit: item.unit === 'gold' ? 'gold' : 'coins',
                    note: String(item.note || '')
                };
            }

            function normalizeSwap(item) {
                return {
                    uid: String(item.uid || uid('swap')),
                    name: String(item.name || 'Без названия'),
                    itemId: Math.max(0, Math.trunc(num(item.itemId))),
                    amount: Math.max(0, num(item.amount)),
                    unit: item.unit === 'gold' ? 'gold' : 'coins',
                    enabled: Boolean(item.enabled)
                };
            }

            function saveState() {
                if (!ready || JSON.stringify(state) === lastSaved && !saving) return;
                dirty = true;
                if (!conflict) status('Есть несохранённые изменения');
                clearTimeout(saveTimer);
                flushSave();
            }
            async function flushSave() {
                clearTimeout(saveTimer);
                if (!ready || saving || !dirty || conflict) return;
                saving = true;
                const snapshot = JSON.stringify(state);
                status('Сохранение…');
                try {
                    const saved = request('save', {...JSON.parse(snapshot), revision});
                    revision = saved.revision;
                    lastSaved = snapshot;
                    dirty = JSON.stringify(state) !== snapshot;
                    status(dirty ? 'Сохранение…' : 'Сохранено в браузере');
                    $('#retrySave').hidden = true;
                } catch (e) {
                    dirty = true;
                    conflict = Boolean(e.conflict);
                    status(e.message + (conflict ? ' Обновите страницу для загрузки изменений.' : ' Изменения пока не сохранены.'), true);
                    $('#retrySave').hidden = conflict;
                } finally {
                    saving = false;
                }
                if (dirty && !conflict && JSON.stringify(state) !== snapshot) flushSave();
            }
            function syncRatesFromInputs() {
                state.rates.coinsPerGold = Math.max(0, num($('#coinsPerGold').value));
                state.rates.rubPerGold = Math.max(0, num($('#rubPerGold').value));
            }

            function syncRateInputs() {
                $('#coinsPerGold').value = fmtInput(state.rates.coinsPerGold);
                $('#rubPerGold').value = state.rates.rubPerGold;
            }

            function renderMaterials() {
                const body = $('#materialsBody');
                if (!state.materials.length) {
                    body.innerHTML = '';
                    $('#materialsEmpty').hidden = false;
                    $('#materialsTable').hidden = true;
                    $('#materialsBadge').textContent = '0 позиций';
                    return;
                }
                $('#materialsEmpty').hidden = true;
                $('#materialsTable').hidden = false;
                $('#materialsBadge').textContent = state.materials.length + ' ' + declension(state.materials.length, ['позиция', 'позиции', 'позиций']);

                const coinsPerGold = Math.max(0, num(state.rates.coinsPerGold));
                body.innerHTML = state.materials.map(item => {
                    const buy = Math.max(0, num(item.need) - num(item.have));
                    const total = buy * num(item.price);
                    const equivalent = item.unit === 'gold' ? total * coinsPerGold : total;
                    const totalDisplay = item.unit === 'gold' ? fmtGold(total) : fmtCoins(total);
                    return '<tr data-material-uid="' + esc(item.uid) + '">' +
                        '<td><div class="stone-name">' + itemIconHtml(item.itemId, item.name) + '<span class="stone-text"><span class="stone-name-text">' + esc(item.name) + '</span><span class="stone-id">ID: ' + (item.itemId || '—') + '</span></span></div></td>' +
                        '<td><input class="quantity-input" data-material-field="need" inputmode="decimal" value="' + esc(item.need) + '"></td>' +
                        '<td><input class="quantity-input" data-material-field="have" inputmode="decimal" value="' + esc(item.have) + '"></td>' +
                        '<td><input class="price-input" data-material-field="price" inputmode="numeric" value="' + esc(fmtInput(item.price)) + '"></td>' +
                        '<td><select class="calc-select" data-material-field="unit"><option value="coins" ' + (item.unit === 'coins' ? 'selected' : '') + '>Юани</option><option value="gold" ' + (item.unit === 'gold' ? 'selected' : '') + '>Голд</option></select></td>' +
                        '<td class="result-value" data-output="buy">' + nf0.format(buy) + '</td>' +
                        '<td class="result-value total" data-output="total">' + totalDisplay + '</td>' +
                        '<td class="result-value total" data-output="equivalent">' + fmtCoins(equivalent) + '</td>' +
                        '<td><div class="row-actions"><button type="button" class="icon-btn" data-action="edit-material" title="Изменить">✎</button><button type="button" class="icon-btn remove" data-action="remove-material" title="Удалить">×</button></div></td>' +
                        '</tr>';
                }).join('');
                bindImageErrors(body);
            }

            function renderSwap() {
                const body = $('#swapBody');
                if (!state.swap.length) {
                    body.innerHTML = '';
                    $('#swapEmpty').hidden = false;
                    $('#swapTable').hidden = true;
                    $('#swapBadge').textContent = '0 активных';
                    return;
                }
                $('#swapEmpty').hidden = true;
                $('#swapTable').hidden = false;
                const active = state.swap.filter(item => item.enabled).length;
                $('#swapBadge').textContent = active + ' ' + declension(active, ['активная', 'активные', 'активных']);

                const coinsPerGold = Math.max(0, num(state.rates.coinsPerGold));
                body.innerHTML = state.swap.map(item => {
                    const equivalent = item.enabled ? (item.unit === 'gold' ? num(item.amount) * coinsPerGold : num(item.amount)) : 0;
                    return '<tr data-swap-uid="' + esc(item.uid) + '" class="' + (item.enabled ? '' : 'swap-disabled') + '">' +
                        '<td style="text-align:center"><input type="checkbox" class="check" data-swap-field="enabled" ' + (item.enabled ? 'checked' : '') + ' aria-label="Учитывать ' + esc(item.name) + '"></td>' +
                        '<td><div class="stone-name">' + itemIconHtml(item.itemId, item.name) + '<span class="stone-text"><span class="stone-name-text">' + esc(item.name) + '</span><span class="stone-id">ID: ' + (item.itemId || '—') + '</span></span></div></td>' +
                        '<td><input class="price-input" data-swap-field="amount" inputmode="numeric" value="' + esc(fmtInput(item.amount)) + '"></td>' +
                        '<td><select class="calc-select" data-swap-field="unit"><option value="coins" ' + (item.unit === 'coins' ? 'selected' : '') + '>Юани</option><option value="gold" ' + (item.unit === 'gold' ? 'selected' : '') + '>Голд</option></select></td>' +
                        '<td class="result-value total" data-output="equivalent">' + fmtCoins(equivalent) + '</td>' +
                        '<td><div class="row-actions"><button type="button" class="icon-btn" data-action="edit-swap" title="Изменить">✎</button><button type="button" class="icon-btn remove" data-action="remove-swap" title="Удалить">×</button></div></td>' +
                        '</tr>';
                }).join('');
                bindImageErrors(body);
            }

            function declension(n, forms) {
                n = Math.abs(n) % 100;
                const n1 = n % 10;
                if (n > 10 && n < 20) return forms[2];
                if (n1 > 1 && n1 < 5) return forms[1];
                if (n1 === 1) return forms[0];
                return forms[2];
            }

            function calculate() {
                syncRatesFromInputs();
                const coinsPerGold = state.rates.coinsPerGold;
                const rubPerGold = state.rates.rubPerGold;

                let materialsCoins = 0;
                let materialsGold = 0;
                state.materials.forEach(item => {
                    const buy = Math.max(0, num(item.need) - num(item.have));
                    const total = buy * num(item.price);
                    if (item.unit === 'gold') materialsGold += total;
                    else materialsCoins += total;

                    const equivalent = item.unit === 'gold' ? total * coinsPerGold : total;
                    const row = document.querySelector('[data-material-uid="' + CSS.escape(item.uid) + '"]');
                    if (row) {
                        $('[data-output="buy"]', row).textContent = nf0.format(buy);
                        $('[data-output="total"]', row).textContent = item.unit === 'gold' ? fmtGold(total) : fmtCoins(total);
                        $('[data-output="equivalent"]', row).textContent = fmtCoins(equivalent);
                    }
                });
                const materialsTotal = materialsCoins + (materialsGold * coinsPerGold);

                let swapCoins = 0;
                let swapGold = 0;
                state.swap.forEach(item => {
                    if (!item.enabled) return;
                    if (item.unit === 'gold') swapGold += num(item.amount);
                    else swapCoins += num(item.amount);
                });

                const swapEquivalent = swapCoins + (swapGold * coinsPerGold);
                const grandTotal = materialsTotal + swapEquivalent;
                const goldNeeded = coinsPerGold > 0 ? grandTotal / coinsPerGold : 0;
                const rubViaGold = goldNeeded * rubPerGold;

                $('#materialsCoins').textContent = fmtCoins(materialsCoins);
                $('#materialsGold').textContent = fmtGold(materialsGold);
                $('#materialsTotal').textContent = fmtCoins(materialsTotal);
                $('#swapCoins').textContent = fmtCoins(swapCoins);
                $('#swapGold').textContent = fmtGold(swapGold);
                $('#swapEquivalent').textContent = fmtCoins(swapEquivalent);
                $('#grandTotal').textContent = fmtCoins(grandTotal);
                $('#goldNeeded').textContent = fmtGold(goldNeeded);
                $('#rubGold').textContent = rubFmt.format(rubViaGold);

                saveState();
            }

            function rerenderSwapEquivalents() {
                const rate = state.rates.coinsPerGold;
                state.swap.forEach(item => {
                    const row = document.querySelector('[data-swap-uid="' + CSS.escape(item.uid) + '"]');
                    if (!row) return;
                    const eq = item.enabled ? (item.unit === 'gold' ? item.amount * rate : item.amount) : 0;
                    $('[data-output="equivalent"]', row).textContent = fmtCoins(eq);
                    row.classList.toggle('swap-disabled', !item.enabled);
                });
                const active = state.swap.filter(item => item.enabled).length;
                $('#swapBadge').textContent = active + ' ' + declension(active, ['активная', 'активные', 'активных']);
            }

            function openMaterialDialog(item = null) {
                editingMaterialUid = item ? item.uid : null;
                $('#materialDialogTitle').textContent = item ? 'Изменить материал' : 'Добавить материал';
                $('#materialName').value = item?.name || '';
                $('#materialItemId').value = item?.itemId || '';
                $('#materialName').readOnly = false;
                $('#materialItemId').readOnly = false;
                $('#materialNeed').value = item?.need ?? 0;
                $('#materialHave').value = item?.have ?? 0;
                $('#materialPrice').value = fmtInput(item?.price ?? 0);
                $('#materialUnit').value = item?.unit === 'gold' ? 'gold' : 'coins';
                $('#materialDialog').showModal();
                setTimeout(() => $('#materialName').focus(), 0);
            }

            function openSwapDialog(item = null) {
                editingSwapUid = item ? item.uid : null;
                $('#swapDialogTitle').textContent = item ? 'Изменить позицию свапа' : 'Добавить позицию свапа';
                $('#swapName').value = item?.name || '';
                $('#swapItemId').value = item?.itemId || '';
                $('#swapName').readOnly = false;
                $('#swapItemId').readOnly = false;
                $('#swapAmount').value = fmtInput(item?.amount ?? 0);
                $('#swapUnit').value = item?.unit || 'coins';
                $('#swapEnabled').value = (item?.enabled ?? true) ? '1' : '0';
                $('#swapDialog').showModal();
                setTimeout(() => $('#swapName').focus(), 0);
            }

            function toast(message) {
                const el = $('#toast');
                el.textContent = message;
                el.classList.add('show');
                clearTimeout(toast.timer);
                toast.timer = setTimeout(() => el.classList.remove('show'), 1500);
            }

            function refreshAll() {
                syncRateInputs();
                renderMaterials();
                renderSwap();
                calculate();
            }


            loadState();

            $('#materialsBody').addEventListener('input', event => {
                const row = event.target.closest('[data-material-uid]');
                if (!row) return;
                const item = state.materials.find(x => x.uid === row.dataset.materialUid);
                if (!item) return;
                if (event.target.matches('[data-material-field]')) {
                    const field = event.target.dataset.materialField;
                    if (field === 'unit') return;
                    item[field] = Math.max(0, num(event.target.value));
                    if (field === 'price') formatMoneyInput(event.target);
                    calculate();
                }
            });

            $('#materialsBody').addEventListener('change', event => {
                const row = event.target.closest('[data-material-uid]');
                if (!row) return;
                const item = state.materials.find(x => x.uid === row.dataset.materialUid);
                if (!item) return;
                if (event.target.matches('[data-material-field="unit"]')) {
                    item.unit = event.target.value === 'gold' ? 'gold' : 'coins';
                    calculate();
                }
            });

            $('#materialsBody').addEventListener('click', event => {
                const button = event.target.closest('[data-action]');
                if (!button) return;
                const row = button.closest('[data-material-uid]');
                const item = state.materials.find(x => x.uid === row?.dataset.materialUid);
                if (!item) return;
                if (button.dataset.action === 'edit-material') openMaterialDialog(item);
                if (button.dataset.action === 'remove-material') {
                    if (!confirm('Удалить «' + item.name + '» из основных материалов?')) return;
                    state.materials = state.materials.filter(x => x.uid !== item.uid);
                    renderMaterials();
                    calculate();
                }
            });

            $('#swapBody').addEventListener('input', event => {
                const row = event.target.closest('[data-swap-uid]');
                if (!row) return;
                const item = state.swap.find(x => x.uid === row.dataset.swapUid);
                if (!item) return;
                if (event.target.matches('[data-swap-field="amount"]')) {
                    item.amount = Math.max(0, num(event.target.value));
                    formatMoneyInput(event.target);
                    rerenderSwapEquivalents();
                    calculate();
                }
            });

            $('#swapBody').addEventListener('change', event => {
                const row = event.target.closest('[data-swap-uid]');
                if (!row) return;
                const item = state.swap.find(x => x.uid === row.dataset.swapUid);
                if (!item) return;
                if (event.target.matches('[data-swap-field="enabled"]')) item.enabled = event.target.checked;
                if (event.target.matches('[data-swap-field="unit"]')) item.unit = event.target.value === 'gold' ? 'gold' : 'coins';
                rerenderSwapEquivalents();
                calculate();
            });

            $('#swapBody').addEventListener('click', event => {
                const button = event.target.closest('[data-action]');
                if (!button) return;
                const row = button.closest('[data-swap-uid]');
                const item = state.swap.find(x => x.uid === row?.dataset.swapUid);
                if (!item) return;
                if (button.dataset.action === 'edit-swap') openSwapDialog(item);
                if (button.dataset.action === 'remove-swap') {
                    if (!confirm('Удалить «' + item.name + '» из свапа?')) return;
                    state.swap = state.swap.filter(x => x.uid !== item.uid);
                    renderSwap();
                    calculate();
                }
            });

            $('#materialPrice').addEventListener('input', event => formatMoneyInput(event.target));
            $('#swapAmount').addEventListener('input', event => formatMoneyInput(event.target));
            $('#coinsPerGold').addEventListener('input', event => {
                formatMoneyInput(event.target);
                syncRatesFromInputs();
                rerenderSwapEquivalents();
                calculate();
            });

            $('#rubPerGold').addEventListener('input', calculate);

            $('#addMaterialBtn').addEventListener('click', () => openMaterialDialog());
            $('#addSwapBtn').addEventListener('click', () => openSwapDialog());

            $('#materialForm').addEventListener('submit', event => {
                event.preventDefault();
                const currentMaterial = editingMaterialUid ? state.materials.find(x => x.uid === editingMaterialUid) : null;
                const record = normalizeMaterial({
                    uid: editingMaterialUid || uid('mat'),
                    name: $('#materialName').value.trim(),
                    itemId: $('#materialItemId').value,
                    need: $('#materialNeed').value,
                    have: $('#materialHave').value,
                    price: $('#materialPrice').value,
                    unit: $('#materialUnit').value,
                    note: editingMaterialUid ? (currentMaterial?.note || '') : 'Добавлено вручную'
                });
                if (!record.name) return;
                if (editingMaterialUid) {
                    const index = state.materials.findIndex(x => x.uid === editingMaterialUid);
                    if (index >= 0) state.materials[index] = record;
                } else {
                    state.materials.push(record);
                }
                $('#materialDialog').close();
                renderMaterials();
                calculate();
                toast(editingMaterialUid ? 'Материал обновлён' : 'Материал добавлен');
                editingMaterialUid = null;
            });

            $('#swapForm').addEventListener('submit', event => {
                event.preventDefault();
                const currentSwap = editingSwapUid ? state.swap.find(x => x.uid === editingSwapUid) : null;
                const record = normalizeSwap({
                    uid: editingSwapUid || uid('swap'),
                    name: $('#swapName').value.trim(),
                    itemId: $('#swapItemId').value,
                    amount: $('#swapAmount').value,
                    unit: $('#swapUnit').value,
                    enabled: $('#swapEnabled').value === '1'
                });
                if (!record.name) return;
                if (editingSwapUid) {
                    const index = state.swap.findIndex(x => x.uid === editingSwapUid);
                    if (index >= 0) state.swap[index] = record;
                } else {
                    state.swap.push(record);
                }
                $('#swapDialog').close();
                renderSwap();
                calculate();
                toast(editingSwapUid ? 'Позиция обновлена' : 'Позиция добавлена');
                editingSwapUid = null;
            });

            $$('[data-close-dialog]').forEach(button => {
                button.addEventListener('click', () => $('#' + button.dataset.closeDialog).close());
            });


            $('#retryLoad').addEventListener('click', loadState);
            $('#retrySave').addEventListener('click', flushSave);
            window.addEventListener('beforeunload', e => {
                if (dirty || saving) { e.preventDefault(); e.returnValue = ''; }
            });
            document.addEventListener('visibilitychange', () => { if (document.hidden) flushSave(); });
            function bindSearch(prefix) {
                const input = $('#' + prefix + 'Name'), box = $('#' + prefix + 'Search');
                let timer, sequence = 0, controller;
                function reset() {
                    clearTimeout(timer); sequence++; controller?.abort(); box.replaceChildren();
                }
                $('#' + prefix + 'Dialog').addEventListener('close', reset);
                input.addEventListener('input', () => {
                    reset();
                    const q = input.value.trim();
                    if (q.length < 3) return;
                    const current = sequence;
                    timer = setTimeout(async () => {
                        box.textContent = 'Поиск…';
                        controller = new AbortController();
                        try {
                            const term=q.toLowerCase().replaceAll('ё','е');
                            const result={items:PWItems.filter(i=>String(i.id).startsWith(term)||i.name.toLowerCase().replaceAll('ё','е').includes(term)).slice(0,20)};
                            if(current!==sequence)return;
                            box.replaceChildren();
                            if (!result.items.length) {
                                const note = document.createElement('p'); note.className = 'search-message'; note.textContent = 'Ничего не найдено. Можно указать ID вручную.'; box.append(note);
                            }
                            result.items.forEach(item => {
                                const button = document.createElement('button'); button.type = 'button'; button.className = 'search-choice';
                                const img = document.createElement('img'); img.src = iconUrl(item.id); img.dataset.pwIcon = String(item.id); img.alt = '';
                                img.addEventListener('error', () => img.remove(), {once: true});
                                const label = document.createElement('span'); label.textContent = item.name + ' · ID ' + item.id;
                                button.append(img, label);
                                button.addEventListener('click', () => {
                                    input.value = item.name; $('#' + prefix + 'ItemId').value = item.id; reset();
                                });
                                box.append(button);
                            });
                        } catch (e) {
                            if (current !== sequence || e.name === 'AbortError') return;
                            box.textContent = e.message + '. Можно указать название и ID вручную.';
                        }
                    }, 500);
                });
            }
            bindSearch('material'); bindSearch('swap');


        })();
