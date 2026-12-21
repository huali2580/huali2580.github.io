/* 風的筆記背景圖（後台網站設定控制：開關/模式/高度） */
(function () {
  var cfg = window.FN_BANNER || {};
  function apply() {
    var b = document.querySelector(".banner");
    if (!b) return;
    var h = cfg.height || (cfg.enabled ? 100 : 38);
    b.style.setProperty("height", h + "vh", "important");
    var hd = b.closest("header");
    if (hd) hd.style.setProperty("height", h + "vh", "important");
    b.style.setProperty("min-height", "220px", "important");
    if (!cfg.enabled || !cfg.images || !cfg.images.length) {
      b.style.backgroundImage = "none";
      b.style.backgroundColor = "#e9dfc9";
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
  apply();
  document.addEventListener("DOMContentLoaded", apply);
  window.addEventListener("load", apply);
  setTimeout(apply, 600); setTimeout(apply, 1500);
})();
