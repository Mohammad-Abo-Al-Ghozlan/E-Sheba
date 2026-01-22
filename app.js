// Small JS only for mobile menu + year + demo search button
(() => {
  const burger = document.getElementById("burger");
  const menu = document.getElementById("menu");
  const year = document.getElementById("year");
  const searchBtn = document.getElementById("searchBtn");

  if (year) year.textContent = new Date().getFullYear();

  if (burger && menu) {
    burger.addEventListener("click", () => {
      const open = menu.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", String(open));
    });

    // close menu on link click (mobile)
    menu.querySelectorAll("a").forEach(a => {
      a.addEventListener("click", () => {
        menu.classList.remove("is-open");
        burger.setAttribute("aria-expanded", "false");
      });
    });
  }

  if (searchBtn) {
    searchBtn.addEventListener("click", () => {
      // hook your real search here later
      console.log("Search clicked");
    });
  }
})();
