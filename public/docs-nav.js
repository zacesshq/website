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

  // brings a row of a list that scrolls on its own into view. scrollIntoView would move the page as
  // well and open it part of the way down
  function reveal(list, row) {
    if (!list || !row || list.scrollHeight <= list.clientHeight) return;
    var r = row.getBoundingClientRect(), box = list.getBoundingClientRect();
    if (r.bottom > box.bottom || r.top < box.top) list.scrollTop += r.top - box.top - (box.height - r.height) / 2;
  }
  reveal(document.querySelector(".docs-tree"), document.querySelector('.docs-tree a[aria-current="page"]'));

  // the "On this page" list marks the section being read: the last heading above the line where a
  // link to a heading lands, which is right even in the middle of a long section
  var links = [].slice.call(document.querySelectorAll("#docs-toc-list a"));
  var heads = links.map(function (a) { return document.getElementById(decodeURIComponent(a.hash.slice(1))); });
  var toc = document.querySelector(".docs-toc");
  var landing = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  var active = null, frame = 0;
  function update() {
    frame = 0;
    var line = landing + 4, found = null;
    for (var i = 0; i < heads.length; i++) {
      if (heads[i] && heads[i].getBoundingClientRect().top <= line) found = links[i];
    }
    // at the very end the last section may be too short to reach the line
    if (links.length && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) found = links[links.length - 1];
    if (found !== active) {
      if (active) active.removeAttribute("aria-current");
      if (found) { found.setAttribute("aria-current", "location"); reveal(toc, found); }
      active = found;
    }
  }
  function queue() { if (!frame) frame = requestAnimationFrame(update); }
  if (links.length) {
    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue, { passive: true });
  }
})();
