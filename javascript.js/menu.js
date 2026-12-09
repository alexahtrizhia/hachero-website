const menu = [
    { category: "Hot Coffee", name: "Fog Latte", desc: "Steamed milk with espresso & cloud foam", price: 180, image: "fog-latte.jpg", best: true },
    { category: "Hot Coffee", name: "Amadeo Espresso", desc: "Single-origin Amadeo, double shot", price: 120, image: "amadeo-espresso.jpg" },
    { category: "Iced Coffee", name: "Taal Brew Cold", desc: "Cold brew infused with citrus zest", price: 160, image: "taal-brew-cold.jpg", best: true },
    { category: "Iced Coffee", name: "Iced Spanish Latte", desc: "Espresso, milk and sweet condensed cream", price: 170, image: "iced-spanish-latte.jpg" },
    { category: "Frappe", name: "Mocha Frappe", desc: "Blended coffee, chocolate and whipped cream", price: 190, image: "mocha-frappe.jpg" },
    { category: "Frappe", name: "Caramel Cloud Frappe", desc: "Creamy caramel with cloud foam", price: 195, image: "caramel-cloud-frappe.jpg" },
    { category: "Pastries", name: "Ulap Cheesecake", desc: "Creamy cheesecake with bergamot drizzle", price: 220, image: "ulap-cheesecake.jpg", best: true },
    { category: "Pastries", name: "Butter Croissant", desc: "Freshly baked, flaky and buttery", price: 110, image: "butter-croissant.jpg" },
    { category: "All-Day Breakfast", name: "Highland Tapsilog", desc: "Beef tapa, garlic rice and egg", price: 260, image: "highland-tapsilog.jpg" },
    { category: "All-Day Breakfast", name: "Pancake Stack", desc: "Fluffy pancakes with maple and butter", price: 230, image: "pancake-stack.jpg" } 
];

const filtersBox = document.getElementById("menu-filters");
const menuBox = document.getElementById("menu-items");
const categories = ["All", ...new Set(menu.map(item => item.category))];

function showMenu(category) {
    const list = category === "All" ? menu : menu.filter(item => item.category === category);
    menuBox.innerHTML = list.map(item => `
        <article class="dish">
            <figure class="slot">
                <img src="images/${item.image}" alt="${item.name}" loading="lazy" onerror="this.remove()">
                <figcaption>images/${item.image}</figcaption>
            </figure>
            ${item.best ? '<span class="tag">Best Seller</span>' : ""}
            <h4>${item.name}</h4>
            <p>${item.desc}</p>
            <div class="price">₱${item.price}</div>
        </article>`).join("");
}

filtersBox.innerHTML = categories.map((c, i) =>
    `<button class="btn filter ${i === 0 ? "active" : ""}" data-filter="${c}">${c}</button>`).join("");

filtersBox.addEventListener("click", e => {
    const btn = e.target.closest(".filter");
    if (!btn) return;
    filtersBox.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    showMenu(btn.dataset.filter);
});

showMenu("All");
