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
