document.querySelector(".contact-form").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("感謝您的來訊，我們將盡快回覆！");
  this.reset();
});
