// Pull-cord language lamps: pull the cord, the old lamp goes out, the new one lights, then the page changes.
document.addEventListener("click", function (e) {
  var a = e.target.closest && e.target.closest(".lamp");
  if (!a || a.classList.contains("on") || e.ctrlKey || e.metaKey || e.shiftKey) return;
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  e.preventDefault();
  var group = a.parentNode, old = group.querySelector(".lamp.on");
  a.classList.add("pull");
  setTimeout(function () { if (old) old.classList.remove("on"); a.classList.add("on"); }, 260);
  setTimeout(function () { location.href = a.href + (location.hash || ""); }, 750);
});

// Visit counter (GoatCounter, no cookies). Put the counter name between the quotes; while it is empty nothing is loaded.
(function () {
  var code = "theadhdlamp";
  if (!code || location.hostname !== "theadhdlamp.com") return;
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://gc.zgo.at/count.js";
  s.setAttribute("data-goatcounter", "https://" + code + ".goatcounter.com/count");
  document.head.appendChild(s);
})();
