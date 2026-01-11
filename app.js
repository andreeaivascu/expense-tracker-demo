const KEY = 'expenses';

function load() {
    return JSON.parse(localStorage.getItem(KEY)) || [];
}

function save(data) {
    localStorage.setItem(KEY, JSON.stringify(data));
}

function addExpense() {
    const amount = parseFloat(amountInput.value);
    if (!amount) return;

    const expense = {
        amount,
        category: category.value,
        note: note.value,
        date: new Date().toISOString()
    };

    const data = load();
    data.push(expense);
    save(data);
    render();
}

function render() {
    const data = load();
    list.innerHTML = '';
    let total = 0;

    data.forEach(e => {
        total += e.amount;
        list.innerHTML += `<li>${e.amount} RON - ${e.category}</li>`;
    });

    totalSpan.textContent = total;
}

const amountInput = document.getElementById('amount');
const category = document.getElementById('category');
const note = document.getElementById('note');
const list = document.getElementById('list');
const totalSpan = document.getElementById('total');

render();
