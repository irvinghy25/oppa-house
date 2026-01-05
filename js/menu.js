/* =========================
   Menu.js - 購物車功能完整版
========================= */

// 從 localStorage 取得購物車
let cart = JSON.parse(localStorage.getItem("cart")) || [];

/* =========================
   加入購物車
========================= */
document.querySelectorAll(".add-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const item = btn.closest(".menu-item");
    const name = item.querySelector("h4").textContent.trim();
    const price = parseInt(item.querySelector(".price").textContent, 10);

    const exist = cart.find(i => i.name === name);

    if (exist) {
      exist.quantity += 1;
    } else {
      cart.push({
        name: name,
        price: price,
        quantity: 1
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();

    // 小提示（可拿掉）
    btn.textContent = "已加入";
    setTimeout(() => {
      btn.textContent = "加入購物車";
    }, 800);
  });
});

/* =========================
   更新購物車數量顯示
========================= */
function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);

  const cartCountEl = document.getElementById("cart-count");
  if (cartCountEl) {
    cartCountEl.textContent = totalQty;
  }
}

// 頁面載入時更新一次
updateCartCount();
