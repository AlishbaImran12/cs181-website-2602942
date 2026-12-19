// Menu, dark mode, back to top and footer year (BOM + DOM)
const nav = document.querySelector("#nav");
const menuBtn = document.querySelector("#menu-btn");
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});

try {
  if (localStorage.getItem("theme") === "dark") document.body.classList.add("dark");
} catch (err) { console.warn("Storage unavailable", err); }
document.querySelector("#theme-btn").addEventListener("click", () => {
  const dark = document.body.classList.toggle("dark");
  try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch (err) { console.warn(err); }
});

document.querySelector("#year").textContent = new Date().getFullYear();
document.querySelector("#top-btn").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
