/* Keep header search inline — no fullscreen expand on focus */
document$.subscribe(function () {
  var searchRoot = document.querySelector(".satark-header__center .md-search");
  var input = searchRoot && searchRoot.querySelector(".md-search__input");
  var toggle = document.getElementById("__search");

  if (!searchRoot || !input || !toggle) return;

  input.addEventListener("focus", function () {
    searchRoot.setAttribute("data-md-state", "active");
    toggle.checked = true;
  });

  input.addEventListener("blur", function () {
    setTimeout(function () {
      if (!searchRoot.contains(document.activeElement)) {
        searchRoot.removeAttribute("data-md-state");
        toggle.checked = false;
      }
    }, 150);
  });
});
