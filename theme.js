// Dark/light theme toggle. The initial theme is set by an inline snippet in <head>
// (saved choice, else the system setting) so the page never flashes the wrong colors.
(function () {
  var root = document.documentElement;
  var meta = document.querySelector('meta[name="theme-color"]');
  var colors = { light: "#faf6ee", dark: "#16120e" };

  function apply(theme) {
    root.dataset.theme = theme;
    if (meta) meta.setAttribute("content", colors[theme]);
    var btn = document.querySelector(".theme-toggle");
    if (btn) btn.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
  }

  apply(root.dataset.theme === "dark" ? "dark" : "light");

  var btn = document.querySelector(".theme-toggle");
  if (btn) btn.addEventListener("click", function () {
    var next = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("theme", next); } catch (e) {}
    apply(next);
  });

  // Follow the system setting until the visitor picks a theme themselves.
  var mq = window.matchMedia("(prefers-color-scheme: dark)");
  var onChange = function (e) {
    var saved = null;
    try { saved = localStorage.getItem("theme"); } catch (err) {}
    if (!saved) apply(e.matches ? "dark" : "light");
  };
  if (mq.addEventListener) mq.addEventListener("change", onChange);
})();
