
const dayInput = document.querySelector(".day");
const amountInput = document.querySelector(".amount");
const categoryInput = document.querySelector(".expense-category");
const addBtn = document.querySelector(".addexpense");
const list = document.querySelector(".list");
const totalDisplay = document.querySelector(".total-amount");
const month = document.querySelector(".month");
const date = document.querySelector(".date");


let total = 0;

addBtn.addEventListener("click", () => {
  const day = dayInput.value;
  const amount = parseFloat(amountInput.value);
  const category = categoryInput.value;
  const month1 = month.value;
  const date1 = date.value; 
  
  if (!day||!date1||!month1||!category||isNaN(amount)) {
    alert("Please fill all fields correctly");
    return;
  }

  let li = document.createElement("li");
  li.innerHTML =  day + ", " + date1+ " " + month1 + " - " + category + " : ₹" + amount;
  list.appendChild(li);
  total += amount;
  totalDisplay.innerHTML = total;
  totalDisplay.textContent = total;

  dayInput.value = "";
  amountInput.value = "";
  categoryInput.value = "";
  month.value = "";
  date.value = "";
});
