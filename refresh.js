/* Floating "Contents" button on project pages: lists every numbered section. */
(function () {
  var secs = document.querySelectorAll("section[id] .sec-side");
  if (secs.length < 3) return;
  var box = document.createElement("div");
  box.className = "toc-fab";
  var list = document.createElement("ol");
  list.hidden = true; list.id = "toc-fab-list";
  secs.forEach(function (side) {
    var sec = side.closest("section[id]"), num = side.querySelector("b");
    var h = sec.querySelector(".sec-main > h2");
    var a = document.createElement("a");
    a.href = "#" + sec.id;
    a.innerHTML = "<span>" + (num ? num.textContent : "") + "</span>";
    a.appendChild(document.createTextNode(h ? h.textContent : side.textContent));
    a.addEventListener("click", function () { list.hidden = true; btn.setAttribute("aria-expanded", "false"); });
    var li = document.createElement("li"); li.appendChild(a); list.appendChild(li);
  });
  var btn = document.createElement("button");
  btn.type = "button"; btn.setAttribute("aria-expanded", "false"); btn.setAttribute("aria-controls", list.id);
  btn.innerHTML = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M2.5 4h11M2.5 8h7M2.5 12h9"/></svg>Contents';
  btn.addEventListener("click", function () {
    list.hidden = !list.hidden; btn.setAttribute("aria-expanded", String(!list.hidden));
  });
  document.addEventListener("click", function (e) { if (!box.contains(e.target)) { list.hidden = true; btn.setAttribute("aria-expanded", "false"); } });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { list.hidden = true; btn.setAttribute("aria-expanded", "false"); } });
  box.appendChild(list); box.appendChild(btn);
  document.body.appendChild(box);
})();
