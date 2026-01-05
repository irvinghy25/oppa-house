const order = JSON.parse(localStorage.getItem("order"));

if (!order) {
  alert("沒有訂單資料");
  window.location.href = "menu.html";
}

document.getElementById("order-email").textContent =
  `訂單已送至：${order.email}`;

const list = document.getElementById("order-items");

order.items.forEach(item => {
  const li = document.createElement("li");
  li.textContent = `${item.name} × ${item.quantity}`;
  list.appendChild(li);
});

document.getElementById("order-total").textContent = order.total;
