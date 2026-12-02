// Tandai halaman aktif di navbar
const halamanIni = window.location.pathname.split("/").pop() || "index.html";

document.querySelectorAll(".navbar-nav a[href]").forEach(function (link) {
  if (link.getAttribute("href") !== halamanIni) return;

  link.classList.add("active");
  link.setAttribute("aria-current", "page");

  const induk = link.closest(".dropdown");
  if (induk) {
    induk.querySelector(".dropdown-toggle").classList.add("active");
  }
});
