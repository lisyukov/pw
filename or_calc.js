const ITEM_ICONS={"47494":"data:image/webp;base64,UklGRkwEAABXRUJQVlA4TEAEAAAvH8AHAGcGt7b2ts0H8AeTEnMlOfZewyN6DG/g1iO4zFUGrCx8BNaAI0mSIilseiCXefeY/3zPOo0kknBpsAYNkm27aaTXVkBuZsZxj2jUS+l1MzMzqKMC1Zn/AFpYA0GEA2raQy5QGQ5KQC5MECOlwiAaoBgGIYbQg0QGPVnQpnCMQ86EkPWzVvh34hgEHhTtSSVg2hBgQdj+K+PE4mAQQANwwHWnaK8Svag4GSfjCOyBQAQxl7Rh+ytgmKI2U/DWVYMSQ5HjStpYQYdj0sDkY/Hr8O0F9BwESslBVVNAKsSirDvKQalApZWrwpCTqdjoh09/WcehDX8DcdoqaM7h9JHFVVOw16j0pbY5bYaxHVKPwWBAdJemYKpsChKS43aM3mWfZS0ypvgy1+u25kqcxqYkHARDZVsvuAkgB1dNnQF7NqwYc3v2Jt5OItgLXknivsycSr0bzoUwHpaeGFt/GWP4upFWkCsTx5Mcdw7xnovbMcNh1/ItIBP+O4wgZUAvhC2mroJi2TmVztRmNurpfc7H9JAFGwJVYq8CHrGAB+gqfSxSXpQykYDxnNdqXWc7uuc+92dznp8PYP9JcBsguMenBvmSVQ4dFIAXIhi7DtLw7QAf4P21JzS/dl2X8oxBBHPhoAQFgQCmyCWrzGVnHuJtd497DBIkyTZty8a3bdu2bdu2bdu2bduY1cHHCKoi+j8B6bp3H/AD+KC+Bd6oH9WftzH91V3vA/dUgAeRd9U7vr6d/kozgQpAhloGKA0kqbf5H3KeaCn1l9pDHQZcBComawIvakVc2hMy8/cM/tYv9zgTWDqDYaN7X6RkReJc4uYenb+c38xZOoPeo7l43pIVA+Wf6mroM4plLFow1fFL5o7vBv0PFKxAmk+NGDNq4bKFt5jK+LlLRvbqBof+YEyfUQuZcGvBVMYvmTuybzeocKggMTaN6TNhISyYumDq3CUjx0dUCKx6Dht7OmKsTh7uNJd0Z3pDtR7H62XxNCuwY0TPEV3G6rhp8+zO9O4RRWL0dESXyUPGTps3bXh3oGE7rMcRYjlkbJfJ88YND7Nf4HhUK7W1AxYP7cjQSQxq37Rx28bNPHysKi+LBbaEzF7ckfq0HzSJpo2xWdHDRK1t5ZbWzrZlx/o010m7m7a1qMdiXNgSGDB7aP2OMQ4XPVY0sPLZSm+4a2t9mDWlQwObwMS6jerWucbRsrk+zg3buqs+0GEgtmnSZnAj69Yue+JaLEMa2ME2DKaudepeO/oHa8K0DVC3kXVPXCsbUuJZCc/p2XWdYJu6XW3BhpOnrqywJo8JO3v5tJs7dXUnnbfbucX1k1xZEefM2TOcVrfthM66/uR1ApViwOVAObe5ff1VrgMrrBSS8rAQ+dUCanEgHxzcnwfZaiqP+CvkxXsHX9Sv6jf1M/AJ+A6819RCKVAFqKxWV6sBNdREIBUKAw==","75379":"data:image/webp;base64,UklGRsQEAABXRUJQVlA4TLgEAAAvH8AHADcHOZIk1U7ve/Mw5n2QPp7EfJcTOspfGSA7mOnDQu8+N2DJtp1K2eRWUjf1FHe+3OGX4TBYRuHu0N63Ja8gubbdtrkgQeLTlUpxGWaorWQr2V+20ntvgtwIfYigMP+h1IEQAtQgArSEDYmQlaiNM2ZlR2azmRapLkjisSKJlwzBgIIo/lpwiTVhTdEi/EMVIKhBPdtqVgU1CHXnBJDAiJOpQoDzPZWF6Meq76zGccPke2JJquAd+EJhx8rfY65lvYK6NgwndoKzO/YMGCiAMFgIRY7j3Qk7Meg9Zo1V7FT/SdK9IUXedYo+sBWQL+Jb5ZmXZGwpYuQXmFnqFaXGlsr7RiMehsJY0ZtFgyA4BNhQVmjQ1sZExcu9EK2sWuLb33Ndq3MbLxR/YYegQaWyUqnhsiTOD/58YmJvcqNm6726dSaeLVwdZfVhi6ipYqJqOvOlRmmNDghQUMzCZL2eQS+dNEYgCzaTxgbiTBhX/rIO+CZgZR1rweQfsBZV/QBVMQZo1aBrQVFYRS2CimsZE1V2VnVF47959+vhQ4Z+wWS1497nZCFeeEeGO/69thpWoe9XfmYv4QoTw3IVVOC6tmDjsFzwYazPjv32i4cX3G5nad1his4HwAWYeUMpoptBY6mbsqtPhI2Pd0UiayAbQktmsWKD72sr62wJgCHJ26RG1je2KauiSkVhG5T0Mga1Yk/O3ewCrQv4FwJoAAIqBFj7xssIs7j/TX6zzEBBkm3TtvVs27b5rWfbtm3btm3btm0b/bj77HN+F6oi+q8wbRtG6XxlH9SoBlQFflN/B3YB/6nVF+i+5h/8qr4HPgNfgPfAO+ATwwOwR50LRI8VwEp1gTFVhcUAwC4Iqx5nXot57NXdKV1GBiANkMyKfdetdd12uy4P21kl+bKU+aJVVNf541vXXlF2VtmbPJ8RhUrl1Ip9u/DjmzHsrrKXfCFP7z1Jk5O+XfTbD+waPPNb6o5KKbIdUg/6/M6Z46noBENq0fN7v0UdCfy6I0U2Dj3WogfvcIbjdBpSPtepWhBlYAqy8XiMF58XveOZ81A+F5yylv22hUeKbHAxwjtFA6lyhbGoX0emtplqVuD6W3nJ3SIFr5ktu3rkZIPG8f5sNz3O3wkyZ83r4ReasUjgfrYwYkvv4etvKZLxJQXNRulH+j/MyovreLdIxoj7Vx9dtUEU2/8RP3UWPe1RX5GnQOFMhW8XP1B89IiSZ5sk+KftlIiy6bKkO33umHkKYJxnFDdwNqbUZonjsf15XhnswsV9E2hilOllIfU5OLqfAmR6djtT0I7QkAmttzCtNsOG1iuXO4dpS+S/UczXty6N+qitJvbvMDEOAxLWHsbQcrkDPgg8jDKp/+aQYAyjXjlypw08DAQdaBVnYgi1IyxHWihxw4degsCkvyLGtxjP+p9YVyuU8QSXb3plpNp5A91X2cKI1T9ZXVc9QX0uqxEb6L4mhvU/XVKhrvVp6AUNRqOZQcekdWcsqVC/YeDyFRvNpGb3NWGJmiZito6b1YelSdSkauKN3TbOURfSjIhxwFK39ukN9AC6bZxMDIO1jtoHQjapG4F/gUG6sHKi6GGsBxirLoRfAA==","79068":"data:image/webp;base64,UklGRtwDAABXRUJQVlA4TM8DAAAvH8AHAKcFx5Ekx1FhUFhQa609voEuv02Tz6B7WjZ2R2Gu0fcNuLVtq6pW8ORc9L4MLYKq6IyG3P274NwdIHAk21ZVrQDZF3cJb8j8c4bh8N0VZ1fxZP7jP+QhKOAeKlDw7MAEJvkDCrwzmPXsSgzQDkESVMKwo0JbAqH5AFXgNDYGjBKtUFMBNgscKA5P50SwhN/BhcQbYveEFs34Ro/WRVjBB30/dysU/G3RjWW1f9ZaCgQhkAO4Rz5c7cDJY09byyCZPZCWP4q/P37u93ywTyBYvN+UO4QTyCBrgRagh3KlwKIAEeoieK+x87sqOqmjhPstaO3heZcdPAIC7KUxgGiMUcLsHW3iUxhX2nCIDr5gkNWMMGAKQCLr6MmQbUIJMkAVHkkf/y60jT6QZbOsZVh45u5raoChh7FoiMAI0RKmI90XGEgEoMAii0jlxMKYxHOd879WBNNOKdyoS9AgBIWj8rNz6xa0eIclIBt5PLHjDzPN6x0+3t2HEQXRFLSjgAE4CAEQIhAIHHV1dISCoWWtz3dP0wLB9EeaTl//I7q2cb5HrSAGCZJkm7Zl2/i2bdu2bdu2bdvGBN85+9w3haqI/itM24ZROl+5+wTn6Y/TwEn1BHBK/aX+vA9PXkKZWgVUqzVqJVAKPPNn5K7z1IXAVHWKOhlYBtznJ3cTmnhSWvxGp+nx0Vo3rAXk2MzPY2H8KljKK0LHqYPM7BbDHN7MnNzPNDKFG9OOU5upZg/T4Wqufj423oQbHqc2RIt4DP+cq8cYb2zRu0XXx9jSWPMshqZTP3hEGzKKv4xjNW9XB/6GhmY1J0BGm2K/jLsauO6YloFWkayoHZEhX1L621L/G4ys+sH1ZtiGiLHpn6af+fd7lA1DMm2tI9ubaV67ge26AucmfSAVG42ETG0/UNsNoNykUb8ZNQQif6IxyIHmNeF3qCHCILVdngOTZnyacXbruq19+6lp9KfjAfILYP9BO1Wcn/jRWN91bD0UoG0+0IH9HrQila3r2HgI0oD8jhzYrx06NU1j/Q9ozIMVoQXvudbH7e6AXml037UvkW5P3XJxzdc1sct9LqewMwWS2N7Hy5EXUbuX+OhN1KxJutzHXvCi+64AvXluty2hJa+WOMHDFHbe1rnnHt2tPbpYwibdcGXt67WxlRM83LlQi3rq7qIeRSV0cZMb1q9NcoLbOtsokZIum4k6JRtp556hHpuBDetDj7895gHznQvMPKJHddYcYPYKvcf3eyFC6iwNrEi6ozeBC8CRcHhJvQXchnt3HgeDh+qjRJar4QAA","54335":"data:image/webp;base64,UklGRngEAABXRUJQVlA4TGsEAAAvH8AHAO8Gubb2Js4n8SF+mBnnnMPanXjplet0CW7AKwpwzokgwS/RBiTX1tY2N/9n+CySyzTipXcJHVZdAdOwM67lcD797hfBkiRJdVMPozceSWaGE/jEvo6v4E9m2ifcEaw0/wE41wECxcEGCBqgHJkDwRGgKyggATkmBaAggvbTj8GDuXmrmBUMFApIQCA2RIP/NPpxDWPx6jWK8cRR5EJhDipFtqThE4oxsyUzv7DMRKGSb2DqvOcjDOlQM4uSX2MEh1YhUagLtlwxAjNEfboybszE46jte005YxRpHSBCG8it+e2GcpMqAmMoAuvJInAyhFhwXkmNjGUmUHpvHrhwJy9kZwVv5t5AE289rKRBYEY/Ub9/wCogRg2KUaB43OjJVQ99QDN/HiVZCdOlZBvqgQKM8eOmmYpuOFEfvGj0NGQwqtn/NVvlXL3lWfDDQJ9uZfsZGVeyvjBRWZFStptKPjFlUeyW2sfUkOdk9s3GGYxhU8+JUxIMXYXhTCO7og8dIk0hKWSWy117EhktlYzl5VjcMjUFW7ZWvgSfJpZjmd8gONsonbenvGJjA9fxTDkgqbPr8FlDWqQSVblRuaxKgVJyPtNlZgyVPTwcDDET47ImUZVmcACaWcWwFWHgHpTXeP86Ju2xuxgsL48pgpUhQygEAROIGRShAgpgMD7SL56NKb7WM5efTh1v3TbAZeb8orHoKsZLN28N9ZWrm3sGCpJsm7atZ9u2bdu2bdv8/s+2bdu2bbRmr31uF6oi+h+5oG5toI66QP0CVFfnATXTWDPX++GOBIYBo4ChwGhghDrED2lyvc9FJjWzOsgFfgGqO4DBahqTXBA+BObFsr6ALEBOWjdrdQpOqCe56O/TR0jGo46xHs00OGsEv4/0pGOCHiWKRpdve+2OZy9Gp3s6O0EJmmnRU7TyhGfv3Lhy0aijj8z+TLO1Kd60BcXsC/QBzl/n/NUzvew3/3G/oHjTaGBfLty8dakPvSN72a9GWLxp7ILe0j69z8dMwqMX9FJ0/Pz1qx4L2r9tX6+52hKodg7uaeFC36c6mW/98/vc9m/b/9eoSewu3PtcmEJTIyrE6wONWzZefC6PFga+J1EvWAz/5Amqfp4afovavf63QUMXsVQt9WsPP5w2acpEmABUzPuUYFG0yz3Aj2nj4pUqEjUIdhmsm6aTJjrFCTMLmJdwEXzclduue1jHD6c5hfFjZxYIO7xZyB/69/6S/ty3edP6jXt3fBqjlcurneY+6RTbGWyKVy4YPUm0ez+web3s9ZMFtXJ5qzx4kjK+M2TTvh17P+2IqvjAlD7plONlrf+XsNUt6jZYu/2wRfJR7uus+2bJwAtyvITwwIbSa7cdPOyaIvnKRVlitXK0ZasHDrmhNBw8vAbKRVkS0JYlWw+FrAFWf7Vclljad93pzDJXlGFFWVg13ZXMoEv6jGo6X5kAWKWunK4zlqdP9BcsMyGwXJ2j/qnpuqfVVEByIIWaGkgPZFTTaTcA"};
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
  return '<a class="item-icon" tabindex="-1" href="https://pwdatabase.ru/items/'+id+'" target="_blank" rel="noopener" aria-label="'+name+' в PWDB" title="'+name+' в PWDB"><img decoding="async" src="'+ITEM_ICONS[id]+'" alt=""></a>';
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
