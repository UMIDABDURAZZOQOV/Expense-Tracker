const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const categorySelect = document.getElementById("category");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("list");
const totalEl = document.getElementById("total");

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function render() {
  list.innerHTML = "";
  let total = 0;

  expenses.forEach((item, index) => {
    total += item.amount;

    const li = document.createElement("li");
    li.innerHTML = `
      <span>${item.title} (${item.category})</span>
      <span>$${item.amount}</span>
    `;
    li.onclick = () => {
      expenses.splice(index, 1);
      save();
    };

    list.appendChild(li);
  });

  totalEl.textContent = total;
}

function save() {
  localStorage.setItem("expenses", JSON.stringify(expenses));
  render();
}

addBtn.addEventListener("click", () => {
  const title = titleInput.value.trim();
  const amount = Number(amountInput.value);
  const category = categorySelect.value;

  if (!title || amount <= 0) return;

  expenses.push({ title, amount, category });
  titleInput.value = "";
  amountInput.value = "";

  save();
});

render();


