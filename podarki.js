// Активируем все чекбоксы, даже заблокированные
const checkboxes = document.querySelectorAll('input[name="cart_items[]"]');

checkboxes.forEach(checkbox => {
    checkbox.checked = true;
    // Если нужно разблокировать disabled чекбоксы:
    // checkbox.disabled = false;
});

console.log(`Активировано ${checkboxes.length} чекбоксов (включая заблокированные)`);