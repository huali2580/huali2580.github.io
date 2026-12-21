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
  var box = document.createElement("section");
  box.id = "fn-comments";
  box.innerHTML = "<h3>留 言</h3><p id='fn-views' style='color:#7a6a55;font-size:.9em'></p><div id='fn-list'>載入中…</div>" +
    "<form class='fn-form' id='fn-form'>" +
    "<input name='nickname' placeholder='暱稱（必填）' required maxlength='30'>" +
    "<input name='email' type='email' placeholder='信箱（選填，不公開）' maxlength='80'>" +
    "<textarea name='content' placeholder='寫下你的想法…' required maxlength='2000'></textarea>" +
    "<button type='submit'>送出留言</button><div class='fn-msg' id='fn-msg'></div></form>";
  var anchor = document.querySelector(".post-content") || document.querySelector("#board .container") || document.body;
  anchor.parentNode.insertBefore(box, anchor.nextSibling);
  function load() {
    fetch(API + "/api/comments?path=" + encodeURIComponent(path))
      .then(function (r) { return r.json(); })
      .then(function (d) {
        var list = document.getElementById("fn-list");
        if (!d.comments || !d.comments.length) { list.innerHTML = "<p style='color:#7a6a55'>還沒有留言，來坐第一張椅子。</p>"; return; }
        list.innerHTML = d.comments.map(function (c) {
          return "<div class='fn-item'><div class='fn-meta'><b>" + esc(c.nickname) + "</b> · " +
            esc((c.created || "").slice(0, 16)) + "</div><div>" +
            esc(c.content).replace(/\n/g, "<br>") + "</div></div>";
        }).join("");
      })
      .catch(function () { document.getElementById("fn-list").textContent = "留言載入失敗，請稍後再試。"; });
  }
  fetch(API + "/api/views?path=" + encodeURIComponent(path))
    .then(function (r) { return r.json(); })
    .then(function (d) { if (d.count) document.getElementById("fn-views").textContent = "這篇被讀了 " + d.count + " 次"; })
    .catch(function () {});
  load();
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
})();
