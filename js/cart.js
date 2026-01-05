/* =========================
   Cart.js - 購物車完整版
========================= */

const cartItemsContainer = document.getElementById("cart-items");
const totalPriceEl = document.getElementById("total-price");
const submitBtn = document.getElementById("submit-order");
const emailInput = document.getElementById("email");

/* 取得購物車資料 */
let cart = JSON.parse(localStorage.getItem("cart")) || [];

/* =========================
   Render Cart
========================= */
function renderCart() {
  cartItemsContainer.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <tr>
        <td colspan="4" style="text-align:center; padding:24px;">
          購物車目前是空的
        </td>
      </tr>
    `;
    totalPriceEl.textContent = 0;
    updateCartCount();
    return;
  }

  cart.forEach((item, index) => {
    const subtotal = item.price * item.quantity;
    total += subtotal;

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${item.name}</td>
      <td>
        <button onclick="changeQty(${index}, -1)">-</button>
        ${item.quantity}
        <button onclick="changeQty(${index}, 1)">+</button>
      </td>
      <td>${subtotal}</td>
      <td>
        <button onclick="removeItem(${index})">刪除</button>
      </td>
    `;
    cartItemsContainer.appendChild(tr);
  });

  totalPriceEl.textContent = total;
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

/* =========================
   數量調整
========================= */
function changeQty(index, delta) {
  cart[index].quantity += delta;

  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }

  renderCart();
}

/* =========================
   移除餐點
========================= */
function removeItem(index) {
  cart.splice(index, 1);
  renderCart();
}

/* =========================
   更新購物車數字（同步 menu）
========================= */
function updateCartCount() {
  const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartCountEl = document.getElementById("cart-count");

  if (cartCountEl) {
    cartCountEl.textContent = totalQty;
  }
}

/* =========================
   EmailJS 初始化
========================= */
(function () {
  emailjs.init("R0LtFPg1kSL_IWKJ1");
})();

/* =========================
   送出訂單（寄 Email）
========================= */
submitBtn.addEventListener("click", () => {
  const email = emailInput.value.trim();

  if (!email) {
    alert("請輸入 Email");
    return;
  }

  if (cart.length === 0) {
    alert("購物車是空的");
    return;
  }

  let itemsText = "";
  cart.forEach(item => {
    itemsText += `${item.name} x ${item.quantity} = ${item.price * item.quantity}\n`;
  });

  emailjs.send(
    "service_we794hr",
    "template_lupg4su",
    {
      to_email: email,
      order_items: itemsText,
      total_price: totalPriceEl.textContent,
      order_time: new Date().toLocaleString()
    }
  ).then(() => {
    alert("訂單已寄送至信箱！");
    localStorage.removeItem("cart");
    updateCartCount();
    window.location.href = "success.html";
  }).catch(err => {
    alert("寄送失敗，請稍後再試");
    console.error("EmailJS error:", err);
  });
});

/* =========================
   初始化畫面
========================= */
renderCart();
