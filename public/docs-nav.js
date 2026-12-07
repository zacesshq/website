// the documentation menu and the "On this page" list fold behind a button on a narrow screen: a
// disclosure that shows or hides the list. Without the script both are shown as they are
(function () {
  function disclosure(button, panel) {
    if (!button || !panel) return;
    function isOpen() { return button.getAttribute("aria-expanded") === "true"; }
    function set(open, returnFocus) {
      button.setAttribute("aria-expanded", String(open));
      panel.classList.toggle("open", open);
      if (!open && returnFocus) button.focus();
    }
    button.addEventListener("click", function () { set(!isOpen()); });
    panel.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && isOpen() && !event.defaultPrevented) { event.preventDefault(); set(false, true); }
    });
  }
  var menu = document.querySelector(".docs-side .docs-toggle");
  disclosure(menu, document.getElementById("docs-nav-body"));
  disclosure(document.querySelector(".docs-toc-toggle"), document.getElementById("docs-toc-list"));

  // a page reached from the menu on a phone: the heading is the first thing to read
  var current = document.querySelector('.docs-tree a[aria-current="page"]');
  var nav = document.querySelector(".docs-nav");
  if (current && nav && nav.scrollHeight > nav.clientHeight) {
    current.scrollIntoView({ block: "center" });
  }

  // the "On this page" list marks the section being read. The mark is the last heading that has
  // passed under the sticky header, so it is right even in the middle of a long section
  var links = [].slice.call(document.querySelectorAll("#docs-toc-list a"));
  var heads = links.map(function (a) { return document.getElementById(decodeURIComponent(a.hash.slice(1))); });
  var header = document.querySelector(".site-header");
  var bar = null;
  // a thin bar under the header shows how far down the page the reader is. It follows the scroll
  // directly, so there is no animation to switch off under reduced motion
  if (document.querySelector(".docs-shell")) {
    bar = document.createElement("div");
    bar.className = "docs-progress";
    bar.setAttribute("aria-hidden", "true");
    document.body.appendChild(bar);
  }
  var active = null, frame = 0;
  function update() {
    frame = 0;
    var line = (header ? header.offsetHeight : 0) + 32, found = null;
    for (var i = 0; i < heads.length; i++) {
      if (heads[i] && heads[i].getBoundingClientRect().top <= line) found = links[i];
    }
    // at the very end the last section may be too short to reach the line
    if (links.length && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) found = links[links.length - 1];
    if (found !== active) {
      if (active) active.removeAttribute("aria-current");
      if (found) found.setAttribute("aria-current", "location");
      active = found;
    }
    if (bar) {
      var room = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = "scaleX(" + (room > 0 ? Math.min(1, Math.max(0, window.scrollY / room)) : 0) + ")";
    }
  }
  function queue() { if (!frame) frame = requestAnimationFrame(update); }
  if (links.length || bar) {
    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue, { passive: true });
  }
})();
