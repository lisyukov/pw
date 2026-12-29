const items = [[47494,'Метеорит'],[75379,'Великий метеорит'],[79068,'Камень божества'],[54335,'Руна 4 уровня']];
const names = ['Дру','Страж','Коса','Син','Танк','Вар','Бард','Мист','Прист'];
const format = new Intl.NumberFormat('ru-RU',{maximumFractionDigits:4});
const money = value => format.format(value) + ' юаней';
const prices = document.querySelector('#prices');
const packs = document.querySelector('#packs');
const subscription = document.querySelector('#subscription');
const goldRate = document.querySelector('#gold-rate');
const days = document.querySelector('#days');
const storageKey = PWStore.key;
let saved = {};
try { saved = JSON.parse(PWStore.get(storageKey)) || {}; } catch {}
function icon(id) {
  const name = items.find(item => item[0] === id)[1];
  return '<a class="item-icon" tabindex="-1" href="https://pwdatabase.ru/items/'+id+'" target="_blank" rel="noopener" aria-label="'+name+' в PWDB" title="'+name+' в PWDB"><img loading="lazy" decoding="async" src="assets/icons/'+id+'.png" alt=""></a>';
}

for (const [id,name] of items) {
  const field = document.createElement('div');
  field.className = 'field';
  field.innerHTML = icon(id)+'<label for="price'+id+'">Цена · '+name+'</label><input id="price'+id+'" type="text" inputmode="numeric" maxlength="20" placeholder="0" autocomplete="off">';
  prices.append(field);
}
for (let n=0;n<=50;n++) packs.add(new Option(n,n));
packs.value = saved.packs ?? '1';
if (!packs.value) packs.value = '1';
for (const input of document.querySelectorAll('input')) {
  if (typeof saved[input.id] === 'string') input.value = saved[input.id];
}
for (let n = 1; n <= 30; n++) days.add(new Option(n, n));
days.value = saved.days ?? '30';
if (!days.value) days.value = '30';
function lootCount(meteor, great, rune, stone) {
  return '<small class="loot-count">Метеориты: ≈ '+format.format(meteor)+' · Великие: ≈ '+format.format(great)+' · Руны: '+format.format(rune)+' · Камни божества: '+format.format(stone)+'</small>';
}
function line(label,value) {
  return '<div class="line"><span>'+label+'</span><strong>'+money(value)+'</strong></div>';
}
function render() {
  const [meteor,great,stone,rune] = [...prices.querySelectorAll('input')].map(input => Number(input.value.replace(/\D/g,'')));
  const farmDays = Number(days.value);
  const meteorChests = farmDays * 5;
  const runeChests = farmDays * 2;
  const meteorCount = meteorChests * (0.999 + 10 * 0.0009);
  const greatCount = meteorChests * (0.00009 + 10 * 0.00001);
  const runeCount = runeChests * 10;
  const meteorLoot = meteorCount * meteor;
  const greatLoot = greatCount * great;
  const stoneCount = runeChests;
  const stoneLoot = stoneCount * stone;
  const runeLoot = runeCount * rune;
  const character = meteorLoot+greatLoot+runeLoot+stoneLoot;
  const pack = 9*character;
  const count = Number(packs.value);
  let cards = '<article class="main-card"><h2>Основной персонаж</h2><small>1 персонаж · 5 сундуков с метеоритами и 2 с рунами и камнями в день</small>'+line('Метеориты (≈ '+format.format(meteorCount)+' шт.)',meteorLoot)+line('Великие метеориты (≈ '+format.format(greatCount)+' шт.)',greatLoot)+line('Камни божества ('+format.format(stoneCount)+' шт.)',stoneLoot)+line('Руны 4 уровня ('+format.format(runeCount)+' шт.)',runeLoot)+'<p class="total">'+money(character)+'</p></article>';
  for (let n=1;n<=count;n++) {
    cards += '<article><h2>Пачка '+n+'</h2><small>9 персонажей · 45 сундуков с метеоритами и 18 с рунами и камнями в день</small>'+names.map(name=>line('Славик'+name+n,character)).join('')+'<p class="total">Итого по пачке · '+money(pack)+'</p>'+lootCount(9*meteorCount,9*greatCount,9*runeCount,9*stoneCount)+'</article>';
  }
  document.querySelector('#columns').innerHTML=cards;
  document.querySelector('#total').textContent=money(character+count*pack);
  const characters = 1 + 9*count;
  const cardCost = Number(subscription.value.replace(/\D/g,''))*Number(goldRate.value.replace(/\D/g,''));
  const cost = characters*cardCost;
  const loot = character + count*pack;
  const net = Math.round((loot-cost)*10000)/10000;
  document.querySelector('#card-cost').textContent = 'Одна карта — '+money(cardCost);
  const ready = [...document.querySelectorAll('input')].every(input => input.value.trim() !== '');
  document.querySelector('#period').textContent = 'Дней фарма: '+farmDays+' · Персонажей: '+characters+' · Карт: '+characters;
  document.querySelector('#cost').textContent = money(cost);
  document.querySelector('#net').textContent = ready ? (net > 0 ? '+' : '')+money(net) : '—';
  document.querySelector('#result-card').dataset.result = ready ? net > 0 ? 'profit' : net < 0 ? 'loss' : 'even' : 'pending';
  document.querySelector('#verdict').textContent = !ready ? 'Введите все цены для сравнения' : net > 0 ? 'Фарм окупает карты' : net < 0 ? 'Фарм не окупает карты' : 'Фарм покрывает стоимость карт';
  document.querySelector('#breakdown').innerHTML =
    line('Лут основного персонажа',character)+line('Лут всех пачек',count*pack)+
    line('Карта основного персонажа',cardCost)+line('Карты твинов',9*count*cardCost)+
    lootCount(characters*meteorCount,characters*greatCount,characters*runeCount,characters*stoneCount);
  const settings = Object.fromEntries([...document.querySelectorAll('input, select')].map(control=>[control.id,control.value]));
  try { PWStore.put(storageKey,JSON.stringify(settings)); } catch {}

}
document.addEventListener('input',event=>{
  if (!(event.target instanceof HTMLInputElement)) return;
  const input=event.target;
  const digits=input.value.replace(/\D/g,'').replace(/^0+(?=\d)/,'').slice(0,15);
  input.value=digits.replace(/\B(?=(\d{3})+(?!\d))/g,' ');
  render();
});
packs.addEventListener('change',render);
days.addEventListener('change',render);
render();
