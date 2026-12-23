// the scene at the top of the home page changes every few seconds. It moves by itself, which is why
// a pause button sits on it (WCAG 2.2.2). It waits while it is out of sight or the tab is hidden and it
// stays on the first scene, with no button, for anyone who asks for less motion
(function () {
  var box = document.querySelector(".hero-scene");
  var button = document.querySelector(".hero-pause");
  if (!box || !button || !("IntersectionObserver" in window)) return;
  var SHOWN = 6000;
  var calm = matchMedia("(prefers-reduced-motion: reduce)");
  var pictures = [box.querySelector("img")];
  var names = [null].concat(box.getAttribute("data-scenes").split(" "));
  // a new order on every visit, after the scene that is already in the page
  for (var i = names.length - 1; i > 1; i--) {
    var j = 1 + Math.floor(Math.random() * i), held = names[i];
    names[i] = names[j];
    names[j] = held;
  }
  var at = 0, timer = 0, paused = false, inView = false;

  // a picture is asked for one turn before it is shown. Only what may be seen is downloaded
  function picture(n) {
    if (!pictures[n]) {
      var img = new Image(700, 466);
      img.alt = "";
      img.src = "/scenes/images/" + names[n] + ".svg";
      box.appendChild(img);
      pictures[n] = img;
    }
    return pictures[n];
  }
  function show(n) {
    pictures.forEach(function (img, k) { if (img) img.className = k === n ? "on" : k === at ? "was" : ""; });
    at = n;
  }
  function wait() {
    clearTimeout(timer);
    if (paused || calm.matches || !inView || document.hidden) return;
    var n = (at + 1) % names.length;
    var img = picture(n);
    timer = setTimeout(function () {
      // a picture that has not arrived is given another turn rather than shown half drawn
      if (img.complete && img.naturalWidth) show(n);
      wait();
    }, SHOWN);
  }
  function label() {
    button.hidden = calm.matches;
    button.classList.toggle("paused", paused);
    button.setAttribute("aria-label", paused ? "Play the scenes" : "Pause the scenes");
  }

  button.addEventListener("click", function () { paused = !paused; label(); wait(); });
  calm.addEventListener("change", function () { label(); wait(); });
  document.addEventListener("visibilitychange", wait);
  new IntersectionObserver(function (entries) { inView = entries[entries.length - 1].isIntersecting; wait(); }).observe(box);
  label();
})();
