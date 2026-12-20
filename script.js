const form = document.getElementById('transaction-form');
const descriptionInput = document.getElementById('description');
const amountInput = document.getElementById('amount');
const typeInput = document.getElementById('type');
const balanceDisplay = document.getElementById('balance');
const transactionsList = document.getElementById('transactions-list');


let transactions = [];

form.addEventListener('submit', function (event) {
  event.preventDefault();

  const description = descriptionInput.value;
  const amount = parseFloat(amountInput.value);
  const type = typeInput.value;

  const newTransaction = {
    id: Date.now(),
    description: description,
    amount: amount,
    type: type

  }
  transactions.push(newTransaction);

  descriptionInput.value = '';
  amountInput.value = '';

  updateUI();
})


function updateUI() {
  transactionsList.innerHTML = '';
  let totalBalance = 0;

  transactions.forEach(function (item) {
    if (item.type === 'income') {
      totalBalance += item.amount;
    } else {
      totalBalance -= item.amount;
    }


    const li = document.createElement('li');

    li.classList.add(item.type);

    li.innerHTML = `
    <span>${item.description}</span>
    <div>
    <strong>${item.type === 'income' ? '+' : '-'} GHS ${item.amount.toFixed(2)}</strong>
    
    <button class="delete-btn" onclick="deleteTransaction(${item.id})">X</button>
    </div>
    `;
    transactionsList.appendChild(li);
  })

  balanceDisplay.textContent = `GHS ${totalBalance.toFixed(2)}`;
}

function deleteTransaction(id) {
  transactions = transactions.filter(function (item) {
    return item.id !== id;
  });
  updateUI();
}




