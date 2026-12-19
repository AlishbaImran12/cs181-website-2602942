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
// Menu cards from JSON with search and category filter
const cards = document.querySelector("#cards");
if (cards) {
  let items = [];
  let category = "All";
  const search = document.querySelector("#search");
  const filters = document.querySelector("#filters");
  const status = document.querySelector("#status");

  const render = () => {
    const term = search.value.trim().toLowerCase();
    const shown = items
      .filter(i => category === "All" || i.category === category)
      .filter(i => i.name.toLowerCase().includes(term));
    cards.replaceChildren();
    shown.forEach(i => {
      const card = document.createElement("article");
      card.className = "card";
      const img = document.createElement("img");
      img.src = i.image;
      img.alt = i.name;
      const h = document.createElement("h3");
      h.textContent = i.name;
      const d = document.createElement("p");
      d.textContent = i.description;
      const p = document.createElement("p");
      p.className = "price";
      p.textContent = `Rs. ${i.price}`;
      card.append(img, h, d, p);
      cards.append(card);
    });
    status.textContent = shown.length ? `${shown.length} dishes` : "No dishes match your search.";
  };

  const load = async () => {
    try {
      const res = await fetch("data/items.json");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      items = await res.json();
      const cats = ["All", ...new Set(items.map(i => i.category))];
      cats.forEach(c => {
        const b = document.createElement("button");
        b.className = "btn";
        b.textContent = c;
        b.addEventListener("click", () => { category = c; render(); });
        filters.append(b);
      });
      render();
    } catch (err) {
      status.textContent = "Could not load the menu. Please try again.";
      console.error(err);
    }
  };
  search.addEventListener("input", render);
  load();
}
