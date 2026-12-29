const stonesData = [{"name":"\u0410\u043b\u043c\u0430\u0437\u043d\u0430\u044f \u0431\u0440\u043e\u043d\u044f","abs_points":100,"price":6980000,"id":21377},{"name":"\u041a\u0430\u043c\u0435\u043d\u044c \u0441\u0432\u0435\u0442\u043b\u043e\u0433\u043e \u0434\u0443\u0445\u0430","abs_points":300,"price":18000000,"id":38153},{"name":"\u041a\u0430\u043c\u0435\u043d\u044c \u0420\u0430\u043a\u0448\u0430\u0441\u0430","abs_points":900,"price":63800000,"id":38154},{"name":"\u041a\u0430\u043c\u0435\u043d\u043d\u0430\u044f \u0431\u0440\u043e\u043d\u044f","abs_points":70,"price":6910000,"id":21378},{"name":"\u041a\u0430\u043c\u0435\u043d\u044c \u043b\u0430\u0433\u0435\u0440\u044f","abs_points":210,"price":20300000,"id":25154},{"name":"\u041a\u0430\u043c\u0435\u043d\u044c \u0426\u0437\u0438\u043d \u042e\u044d","abs_points":630,"price":64900000,"id":38155},{"name":"\u041b\u0435\u0434\u044f\u043d\u043e\u0439 \u043a\u0430\u043c\u0435\u043d\u044c","abs_points":10,"price":540000,"id":2004},{"name":"\u041a\u0430\u043c\u0435\u043d\u044c '\u0413\u043e\u043b\u0443\u0431\u0430\u044f \u0437\u0432\u0435\u0437\u0434\u0430'","abs_points":30,"price":9000000,"id":2003},{"name":"\u041a\u0430\u043c\u0435\u043d\u044c '\u0416\u0430\u0440 \u0434\u0440\u0430\u043a\u043e\u043d\u0430'","abs_points":50,"price":3200000,"id":2000},{"name":"\u041a\u0430\u043c\u0435\u043d\u044c '\u0421\u0435\u0440\u0434\u0446\u0435 \u0434\u0440\u0430\u043a\u043e\u043d\u0430'","abs_points":150,"price":12400000,"id":58680},{"name":"\u041a\u0430\u043c\u0435\u043d\u044c \u0422\u0430\u0439\u0445\u0430\u043e","abs_points":40,"price":2200000,"id":58682},{"name":"\u041a\u0430\u043c\u0435\u043d\u044c \u0425\u0443\u0430\u0441\u044e\u0439","abs_points":120,"price":9300000,"id":58683},{"name":"\u041a\u0430\u043c\u0435\u043d\u044c \u0424\u0443 \u0421\u0438","abs_points":40,"price":2300000,"id":58684},{"name":"\u041a\u0430\u043c\u0435\u043d\u044c \u041d\u0430\u0447\u0430\u043b\u0430","abs_points":120,"price":8980000,"id":58685},{"name":"\u041a\u0430\u043c\u0435\u043d\u044c \u042f\u043a\u0448\u0430\u0441","abs_points":100,"price":6450000,"id":47275},{"name":"\u041a\u0430\u043c\u0435\u043d\u044c \u0430\u0441\u0443\u0440\u043e\u0432","abs_points":300,"price":17500000,"id":47276},{"name":"\u041a\u0430\u043c\u0435\u043d\u044c \u0430\u0434\u0430","abs_points":900,"price":60000000,"id":68155},{"name":"\u041a\u0430\u043c\u0435\u043d\u044c \u0441\u0435\u043c\u0438 \u043f\u0440\u0435\u0433\u0440\u0430\u0434","abs_points":60,"price":3700000,"id":47277},{"name":"\u041a\u0430\u043c\u0435\u043d\u044c \u0433\u043e\u0441\u0443\u0434\u0430\u0440\u044f","abs_points":180,"price":13500000,"id":47278},{"name":"\u041a\u0430\u043c\u0435\u043d\u044c \u0433\u043e\u0440","abs_points":540,"price":39200000,"id":68156},{"name":"\u041a\u0430\u043c\u0435\u043d\u044c \u043c\u0430\u0433\u043c\u044b","abs_points":30,"price":1610000,"id":68151},{"name":"\u0412\u0443\u043b\u043a\u0430\u043d\u0438\u0447\u0435\u0441\u043a\u0438\u0439 \u043a\u0430\u043c\u0435\u043d\u044c","abs_points":180,"price":12000000,"id":47280},{"name":"\u041a\u0430\u043c\u0435\u043d\u044c \u043f\u043e\u0442\u043e\u043f\u043e\u0432","abs_points":10,"price":1000000,"id":47264},{"name":"\u0413\u043b\u0443\u0431\u0438\u043d\u043d\u044b\u0439 \u043a\u0430\u043c\u0435\u043d\u044c","abs_points":60,"price":4000000,"id":68152},{"name":"\u041a\u0430\u043c\u0435\u043d\u044c \u043d\u0435\u0431\u043e\u0441\u0432\u043e\u0434\u0430","abs_points":110,"price":6900000,"id":47269},{"name":"\u0421\u043e\u043b\u043d\u0435\u0447\u043d\u044b\u0439 \u043a\u0430\u043c\u0435\u043d\u044c","abs_points":660,"price":41000000,"id":68153},{"name":"\u0417\u0432\u0435\u0437\u0434\u043d\u044b\u0439 \u043a\u0430\u043c\u0435\u043d\u044c","abs_points":40,"price":9580000,"id":47273},{"name":"\u041c\u0435\u0440\u0446\u0430\u044e\u0449\u0438\u0439 \u043a\u0430\u043c\u0435\u043d\u044c","abs_points":120,"price":7000000,"id":47274},{"name":"\u041a\u0430\u043c\u0435\u043d\u044c \u0441\u043e\u0437\u0432\u0435\u0437\u0434\u0438\u0439","abs_points":720,"price":61500000,"id":68154}];
        
        function formatWithSpaces(num) {
            return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
        }
        
        function parseNumber(str) {
            return parseInt(str.toString().replace(/\s/g, ''), 10) || 0;
        }
        
        function formatDisplay(num) {
            return Math.round(num).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
        }
        
        function calculateRow(index) {
            const quantityInput = document.querySelector(`.quantity-input[data-index="${index}"]`);
            const priceInput = document.querySelector(`.price-input[data-index="${index}"]`);
            
            const quantity = parseInt(quantityInput.value.replace(/\s/g, '')) || 0;
            const price = parseNumber(priceInput.value);
            const stone = stonesData[index];
            
            const expectedAbs = (stone.abs_points / 10) * quantity * 0.0199;
            const totalPrice = quantity * price;
            const pricePerAbs = expectedAbs > 0 ? totalPrice / expectedAbs : 0;
            const silverCost = (stone.abs_points / 10) * quantity * 50000;
            const priceWithSilver = expectedAbs > 0 ? (totalPrice + silverCost) / expectedAbs : 0;
            
            document.querySelector(`.expected-abs[data-index="${index}"]`).textContent = expectedAbs.toFixed(2);
            document.querySelector(`.total-price[data-index="${index}"]`).textContent = formatDisplay(totalPrice);
            document.querySelector(`.price-per-abs[data-index="${index}"]`).textContent = formatDisplay(pricePerAbs);
            document.querySelector(`.silver-cost[data-index="${index}"]`).textContent = formatDisplay(silverCost);
            document.querySelector(`.price-with-silver[data-index="${index}"]`).textContent = formatDisplay(priceWithSilver);
            
            quantityInput.dataset.expectedAbs = expectedAbs;
            quantityInput.dataset.totalPrice = totalPrice;
            quantityInput.dataset.silverCost = silverCost;
            
            calculateSummary();
        }
        
        function calculateSummary() {
            let sumAbs = 0;
            let sumPrice = 0;
            let sumSilver = 0;
            
            document.querySelectorAll('.quantity-input').forEach(input => {
                sumAbs += parseFloat(input.dataset.expectedAbs) || 0;
                sumPrice += parseInt(input.dataset.totalPrice) || 0;
                sumSilver += parseInt(input.dataset.silverCost) || 0;
            });
            
            const sumPricePerAbs = sumAbs > 0 ? sumPrice / sumAbs : 0;
            const sumPriceWithSilver = sumAbs > 0 ? (sumPrice + sumSilver) / sumAbs : 0;
            
            document.getElementById('sumAbs').textContent = sumAbs.toFixed(2);
            document.getElementById('sumPrice').textContent = formatDisplay(sumPrice);
            document.getElementById('sumPricePerAbs').textContent = formatDisplay(sumPricePerAbs);
            document.getElementById('sumSilver').textContent = formatDisplay(sumSilver);
            document.getElementById('sumPriceWithSilver').textContent = formatDisplay(sumPriceWithSilver);
        }
        
        function calculateNeededAbs() {
            const type = document.getElementById('calcType').value;
            const quantity = parseInt(document.getElementById('calcQuantity').value) || 0;
            
            let neededAbs = 0;
            if (type === 'камни') {
                neededAbs = quantity * 18;
            } else if (type === 'шмотки') {
                neededAbs = quantity * 72;
            }
            
            document.getElementById('neededAbs').value = neededAbs.toFixed(2);
        }
        
function handleNumericInput(e) {
    let value = e.target.value.replace(/[^\d]/g, '');
    
    if (value === '') {
        e.target.value = '';
        if(e.target.classList.contains('price-input')) updateEfficiency(e.target.dataset.index,0);
        calculateRow(e.target.dataset.index);
        return;
    }
    
    const formatted = formatWithSpaces(parseInt(value, 10));
    const cursorPos = e.target.selectionStart;
    const oldLength = e.target.value.length;
    
    e.target.value = formatted;
    
    const newLength = formatted.length;
    const diff = newLength - oldLength;
    const newCursorPos = Math.max(0, cursorPos + diff);
    
    e.target.setSelectionRange(newCursorPos, newCursorPos);
    
    // Если изменилась цена - пересчитываем эффективность
    if (e.target.classList.contains('price-input')) {
        updateEfficiency(e.target.dataset.index, parseNumber(e.target.value));
    }
    
    calculateRow(e.target.dataset.index);
}

// Функция пересчета эффективности
function updateEfficiency(index, newPrice) {
    const stone = stonesData[index];
    const efficiencyElement = document.querySelector(`.price-input[data-index="${index}"]`).closest("tr").querySelector(".efficiency-value");
    
    if (!efficiencyElement) return;
    if (!newPrice) { efficiencyElement.textContent='—'; efficiencyElement.style.color='#636366'; return; }
    
    // Пересчитываем эффективность: abs_points / (price / 1000000)
    const newEfficiency = stone.abs_points / (newPrice / 1000000);
    
    // Обновляем текст
    efficiencyElement.textContent = newEfficiency.toFixed(2);
    
    // Обновляем цвет
    const color = getEfficiencyColor(newEfficiency);
    efficiencyElement.style.color = color;
}

// Функция получения цвета (аналогична PHP)
function getEfficiencyColor(efficiency) {
    const minEff = 3;
    const maxEff = 19;
    
    const normalized = Math.max(0, Math.min(1, (efficiency - minEff) / (maxEff - minEff)));
    
    let r, g, b;
    if (normalized < 0.5) {
        r = 220;
        g = Math.round(220 * (normalized * 2));
        b = 0;
    } else {
        r = Math.round(220 * (1 - ((normalized - 0.5) * 2)));
        g = 220;
        b = 0;
    }
    
    return `rgb(${r}, ${g}, ${b})`;
}
        
        document.addEventListener('DOMContentLoaded', function() {
            document.querySelectorAll('.quantity-input').forEach(input => {
                input.addEventListener('input', handleNumericInput);
                input.addEventListener('focus', function() {
                    this.select();
                });
            });
            
            document.querySelectorAll('.price-input').forEach(input => {
                input.addEventListener('input', handleNumericInput);
                input.addEventListener('focus', function() {
                    this.select();
                });
            });
            
            document.getElementById('calcType').addEventListener('change', calculateNeededAbs);
            document.getElementById('calcQuantity').addEventListener('input', calculateNeededAbs);
            
            calculateNeededAbs();
        });
