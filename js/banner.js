/* 風的筆記背景圖（後台網站設定控制） */
(function () {
  var cfg = window.FN_BANNER || {};
  function apply() {
    var b = document.querySelector(".banner");
    if (!b) return;
    if (!cfg.enabled || !cfg.images || !cfg.images.length) {
      b.style.backgroundImage = "none";
      b.style.backgroundColor = "#f3ecdc";
      return;
    }
    var imgs = cfg.images, pick;
    if (cfg.mode === "fixed") pick = imgs[0];
    else if (cfg.mode === "daily") {
      var d = new Date(), seed = d.getFullYear() * 372 + (d.getMonth() + 1) * 31 + d.getDate();
      pick = imgs[seed % imgs.length];
    } else pick = imgs[Math.floor(Math.random() * imgs.length)];
    b.style.backgroundImage = "url('" + pick + "')";
    b.style.backgroundSize = "cover";
    b.style.backgroundPosition = "center";
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", apply);
  else apply();
})();
