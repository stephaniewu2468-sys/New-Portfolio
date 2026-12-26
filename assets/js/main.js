// Mark that JS is running (enables reveal animations without hiding content for no-JS users)
document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", function () {
  // ----- mobile nav -----
  var toggle = document.querySelector(".nav__toggle");
  var links = document.getElementById("nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        links.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // ----- reveal on scroll -----
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }

  // ----- work filters (projects page) -----
  var filterBar = document.querySelector("[data-filters]");
  if (filterBar) {
    var cards = Array.prototype.slice.call(document.querySelectorAll("[data-categories]"));
    var buttons = Array.prototype.slice.call(filterBar.querySelectorAll(".filter"));

    function applyFilter(cat) {
      buttons.forEach(function (b) {
        b.setAttribute("aria-pressed", b.dataset.filter === cat ? "true" : "false");
      });
      cards.forEach(function (card) {
        var cats = card.dataset.categories.split("|");
        var show = cat === "All" || cats.indexOf(cat) !== -1;
        card.style.display = show ? "" : "none";
      });
    }

    buttons.forEach(function (b) {
      b.addEventListener("click", function () { applyFilter(b.dataset.filter); });
    });

    // preselect from ?category=
    var params = new URLSearchParams(window.location.search);
    var initial = params.get("category");
    applyFilter(initial && buttons.some(function (b) { return b.dataset.filter === initial; }) ? initial : "All");
  }
});
