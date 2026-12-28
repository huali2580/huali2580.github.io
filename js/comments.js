/* 風的筆記自建評論 + 瀏覽統計（admin.xiaoeis.cc） */
(function () {
  var API = "https://admin.xiaoeis.cc";
  var path = decodeURIComponent(location.pathname);
  // 瀏覽統計
  try {
    fetch(API + "/api/view", { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ path: path }) }).catch(function () {});
  } catch (e) {}
  // 只在文章/頁面顯示評論（路徑含日期或 about/links）
  if (!/^\/\d{4}\//.test(path) && !/^\/(about|links)\//.test(path)) return;
  function esc(s) { return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  var INP = "display:block;width:100%;box-sizing:border-box;background:#fffdf7;border:1px solid #cbbfa8;" +
    "border-radius:4px;padding:9px 12px;margin-bottom:10px;font-family:inherit;font-size:16px;color:#2e2418;";
  var box = document.createElement("section");
  box.id = "fn-comments";
  box.style.cssText = "display:block;clear:both;width:100%;max-width:889px;margin:2.5em auto 1em;" +
    "border-top:3px double #cbbfa8;padding:1.2em 4px 0;box-sizing:border-box";
  box.innerHTML = "<h3 style='color:#4a3b2a;letter-spacing:4px'>留 言</h3><p id='fn-views' style='color:#7a6a55;font-size:.9em'></p><div id='fn-list'>載入中…</div>" +
    "<form class='fn-form' id='fn-form' style='display:block;width:100%;margin-top:1.4em'>" +
    "<input name='nickname' placeholder='暱稱（必填）' required maxlength='30' style='" + INP + "'>" +
    "<input name='email' type='email' placeholder='信箱（選填，不公開）' maxlength='80' style='" + INP + "'>" +
    "<textarea name='content' placeholder='寫下你的想法…' required maxlength='2000' style='" + INP + "min-height:100px;resize:vertical'></textarea>" +
    "<button type='submit' style='display:inline-block;background:#8a5a3b;color:#fdf6ec;border:1px solid #8a5a3b;" +
    "border-radius:4px;padding:9px 26px;font-family:inherit;letter-spacing:4px;cursor:pointer'>送出留言</button>" +
    "<div class='fn-msg' id='fn-msg' style='color:#5c7247;font-size:.9em;margin-top:8px'></div></form>";
  var board = document.querySelector("#board .container") || document.querySelector("#board");
  var mounted = false;
  function mount() {
    if (mounted) return; mounted = true;
    if (board) board.appendChild(box); else document.body.appendChild(box);
    bindForm();
    fetch(API + "/api/views?path=" + encodeURIComponent(path))
      .then(function (r) { return r.json(); })
      .then(function (d) { if (d.count) document.getElementById("fn-views").textContent = "這篇被讀了 " + d.count + " 次"; })
      .catch(function () {});
  }
  function load() {
    fetch(API + "/api/comments?path=" + encodeURIComponent(path))
      .then(function (r) { return r.json(); })
      .then(function (d) {
        // 單篇關閉評論（front matter comment: false）：不顯示留言區
        if (d.disabled) return;
        mount();
        var list = document.getElementById("fn-list");
        if (!d.comments || !d.comments.length) { list.innerHTML = "<p style='color:#7a6a55'>還沒有留言，來坐第一張椅子。</p>"; return; }
        list.innerHTML = d.comments.map(function (c) {
          return "<div class='fn-item'><div class='fn-meta'><b>" + esc(c.nickname) + "</b> · " +
            esc((c.created || "").slice(0, 16)) + "</div><div>" +
            esc(c.content).replace(/\n/g, "<br>") + "</div></div>";
        }).join("");
      })
      .catch(function () {
        mount();
        document.getElementById("fn-list").textContent = "留言載入失敗，請稍後再試。";
      });
  }
  load();
  function bindForm() {
  document.getElementById("fn-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var f = e.target, msg = document.getElementById("fn-msg");
    fetch(API + "/api/comments", { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ path: path, nickname: f.nickname.value, email: f.email.value, content: f.content.value }) })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (d.ok) { msg.textContent = "留言已送出，審核通過後會顯示。謝謝你。"; f.reset(); }
        else msg.textContent = "送出失敗：" + (d.error || "請稍後再試");
      })
      .catch(function () { msg.textContent = "送出失敗，請稍後再試。"; });
  });
  }
})();
