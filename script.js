// Shopping cart
let cart = JSON.parse(localStorage.getItem("aromaCart")) || [];

const cartItems = document.getElementById("cart-items");
const totalElement = document.getElementById("total");

function saveCart() {
localStorage.setItem("aromaCart", JSON.stringify(cart));
}

function renderCart() {
if (!cartItems || !totalElement) return;

cartItems.innerHTML = "";

if (cart.length === 0) {
    cartItems.textContent = "Әзірге бос";
}

let total = 0;

cart.forEach((item, index) => {
    total += item.price;

    const div = document.createElement("div");
    div.className = "cart-item";

    const name = document.createElement("span");
    name.textContent = item.name;

    const price = document.createElement("strong");
    price.textContent = item.price.toLocaleString("ru-RU") + " ₸";

    const remove = document.createElement("button");
    remove.textContent = "✕";
    remove.style.cursor = "pointer";
    remove.onclick = () => {
        cart.splice(index, 1);
        saveCart();
        renderCart();
    };

    div.append(name, price, remove);
    cartItems.appendChild(div);
});

totalElement.textContent = total.toLocaleString("ru-RU");
}

document.querySelectorAll(".add-btn").forEach(button => {
button.addEventListener("click", () => {
const name = button.dataset.name;
const price = Number(button.dataset.price);

    cart.push({ name, price });

    saveCart();
    renderCart();

    button.textContent = "Қосылды ✓";

    setTimeout(() => {
        button.textContent = "Себетке қосу +";
    }, 1000);
});
});

const clearButton = document.getElementById("clear-cart");

if (clearButton) {
clearButton.addEventListener("click", () => {
cart = [];
saveCart();
renderCart();
});
}

renderCart();

// Contact form
const contactForm = document.getElementById("contact-form");

if (contactForm) {
contactForm.addEventListener("submit", function(event) {
event.preventDefault();

    document.getElementById("form-message").textContent =
        "Хабарламаңыз қабылданды! Рақмет ☕";

    contactForm.reset();
});
}

// Simple scroll animation
const cards = document.querySelectorAll(".product-card");

const observer = new IntersectionObserver(entries => {
entries.forEach(entry => {
if (entry.isIntersecting) {
entry.target.style.animation = "fadeUp 0.7s ease";
observer.unobserve(entry.target);
}
});
});

cards.forEach(card => observer.observe(card));