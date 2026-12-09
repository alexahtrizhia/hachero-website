// 1. Close mobile menu after clicking a link
const toggle = document.getElementById('menu-toggle');
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', () => { toggle.checked = false; });
});

// 2. Highlight the nav link 
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('nav a');
window.addEventListener('scroll', () => {
    let current = 'home';
    sections.forEach(sec => {
        if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
    });
    navLinks.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
});

// 3. Reservation form
const form = document.getElementById('reserve-form');
const msg = document.getElementById('reserve-msg');
const dateInput = form.querySelector('[name="date"]');
dateInput.min = new Date().toISOString().split('T')[0];

form.addEventListener('submit', e => {
    const time = form.querySelector('[name="time"]').value;
    if (time < '07:00' || time > '22:00') {
        e.preventDefault();
        msg.textContent = 'Please choose a time between 7:00AM and 10:00PM.';
        return;
    }
    msg.textContent = 'Sending your reservation... a confirmation will be emailed to you.';
});
form.querySelector('[name="table"]').addEventListener('change', e => {
    msg.textContent = e.target.value === 'View Deck'
        ? 'Tip: Sunset (5PM-7PM) view-deck tables fill up fast on weekends!' : '';
});

// 4. Pasalubong Shop: order list with total
let cart = [];
const cartList = document.getElementById('cart-list');
const cartTotal = document.getElementById('cart-total');
function showCart() {
    cartList.innerHTML = cart.length
        ? cart.map(i => '<li>' + i.name + ' - ₱' + i.price + '</li>').join('')
        : '<li>No items yet</li>';
    cartTotal.textContent = cart.reduce((sum, i) => sum + i.price, 0);
}
document.querySelectorAll('.add-cart').forEach(btn => {
    btn.addEventListener('click', () => {
        cart.push({ name: btn.dataset.name, price: Number(btn.dataset.price) });
        showCart();
    });
});
document.getElementById('clear-cart').addEventListener('click', () => { cart = []; showCart(); });


// 5. Live Tagaytay weather 
fetch('https://api.open-meteo.com/v1/forecast?latitude=14.11&longitude=120.96&current=temperature_2m,relative_humidity_2m')
    .then(res => res.json())
    .then(data => {
        const t = data.current.temperature_2m, h = data.current.relative_humidity_2m;
        document.getElementById('weather').textContent =
            t + '°C, humidity ' + h + '%' + (h > 85 ? ' - foggy view expected!' : ' - clear skies likely.');
    })
    .catch(() => { document.getElementById('weather').textContent = 'Weather unavailable right now.'; });