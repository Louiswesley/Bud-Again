// =========================================================
// Budagain Spa — Site Interactions
// =========================================================
// Update this if the spa's primary WhatsApp number changes.
// Format: country code + number, no leading 0, no symbols.
const SPA_WHATSAPP_NUMBER = "2348028521555";

let cart = []; // { name, price, qty }
let toastTimer = null;

document.addEventListener("DOMContentLoaded", () => {
  initMobileMenu();
  initMarketFilters();
  initCart();
  initBookingForm();
});

// ---------------------------------------------------------
// Mobile menu
// ---------------------------------------------------------
function initMobileMenu() {
  const toggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (!toggle || !navLinks) return;

  toggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    toggle.classList.toggle("active", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Close the menu automatically once a link is tapped
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      toggle.classList.remove("active");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

// ---------------------------------------------------------
// Marketplace filtering
// ---------------------------------------------------------
function initMarketFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const marketItems = document.querySelectorAll(".market-item");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((btn) => {
        btn.classList.remove("active");
        btn.setAttribute("aria-pressed", "false");
      });
      button.classList.add("active");
      button.setAttribute("aria-pressed", "true");

      const filterValue = button.getAttribute("data-filter");

      marketItems.forEach((item) => {
        const matches =
          filterValue === "all" ||
          item.getAttribute("data-category") === filterValue;
        item.style.display = matches ? "" : "none";
      });
    });
  });
}

// ---------------------------------------------------------
// Cart: add / remove / quantity / drawer / WhatsApp checkout
// ---------------------------------------------------------
function initCart() {
  document.querySelectorAll(".btn-add-cart").forEach((btn) => {
    btn.addEventListener("click", () => {
      const name = btn.getAttribute("data-name");
      const price = Number(btn.getAttribute("data-price"));
      addToCart(name, price);
    });
  });

  document.getElementById("sticky-cart").addEventListener("click", openCart);
  document.getElementById("closeCart").addEventListener("click", closeCart);
  document.getElementById("cartOverlay").addEventListener("click", closeCart);
  document
    .getElementById("whatsappCheckout")
    .addEventListener("click", sendCartToWhatsApp);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeCart();
  });
}

function addToCart(name, price) {
  const existing = cart.find((item) => item.name === name);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ name, price, qty: 1 });
  }
  renderCart();
  showToast(`Added "${name}" to your cart`);
}

function changeQty(name, delta) {
  const item = cart.find((i) => i.name === name);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((i) => i.name !== name);
  }
  renderCart();
}

function removeFromCart(name) {
  cart = cart.filter((i) => i.name !== name);
  renderCart();
}

function getCartTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function getCartCount() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

function renderCart() {
  const cartWidget = document.getElementById("sticky-cart");
  const countSpan = document.getElementById("cart-count");
  const totalSpan = document.getElementById("cart-total");
  const itemsWrap = document.getElementById("cartItems");
  const drawerTotal = document.getElementById("cartDrawerTotal");

  const count = getCartCount();
  const total = getCartTotal();

  countSpan.textContent = count;
  totalSpan.textContent = "₦" + total.toLocaleString();
  drawerTotal.textContent = "₦" + total.toLocaleString();
  cartWidget.classList.toggle("hidden", count === 0);

  if (cart.length === 0) {
    itemsWrap.innerHTML = '<p class="cart-empty-msg">Your cart is empty.</p>';
    return;
  }

  itemsWrap.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-line-item">
        <div class="cart-line-info">
          <h4>${item.name}</h4>
          <span>₦${item.price.toLocaleString()} each</span>
        </div>
        <div class="cart-line-controls">
          <button class="qty-btn" data-action="dec" data-name="${item.name}" aria-label="Decrease quantity">−</button>
          <span class="qty-display">${item.qty}</span>
          <button class="qty-btn" data-action="inc" data-name="${item.name}" aria-label="Increase quantity">+</button>
        </div>
        <button class="remove-item-btn" data-action="remove" data-name="${item.name}">Remove</button>
      </div>`,
    )
    .join("");

  itemsWrap.querySelectorAll("[data-action]").forEach((el) => {
    el.addEventListener("click", () => {
      const name = el.getAttribute("data-name");
      const action = el.getAttribute("data-action");
      if (action === "inc") changeQty(name, 1);
      if (action === "dec") changeQty(name, -1);
      if (action === "remove") removeFromCart(name);
    });
  });
}

function openCart() {
  document.getElementById("cartDrawer").classList.add("open");
  document.getElementById("cartOverlay").classList.add("active");
  document.getElementById("cartDrawer").setAttribute("aria-hidden", "false");
}

function closeCart() {
  document.getElementById("cartDrawer").classList.remove("open");
  document.getElementById("cartOverlay").classList.remove("active");
  document.getElementById("cartDrawer").setAttribute("aria-hidden", "true");
}

function sendCartToWhatsApp() {
  if (cart.length === 0) {
    showToast("Your cart is empty — add something first.");
    return;
  }

  const lines = cart.map(
    (item) =>
      `${item.qty} x ${item.name} - ₦${(item.price * item.qty).toLocaleString()}`,
  );
  const message =
    `Hi Budagain Spa, I'd like to order:\n\n` +
    lines.join("\n") +
    `\n\nTotal: ₦${getCartTotal().toLocaleString()}`;

  const url = `https://wa.me/${SPA_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}

// ---------------------------------------------------------
// Booking form
// ---------------------------------------------------------
function initBookingForm() {
  const dateInput = document.getElementById("date");
  if (dateInput) {
    dateInput.min = new Date().toISOString().split("T")[0];
  }

  const form = document.getElementById("appointmentForm");
  if (form) {
    form.addEventListener("submit", handleBooking);
  }
}

function handleBooking(event) {
  event.preventDefault();

  const clientName = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const selectedService = document.getElementById("service-select").value;
  const bookingDate = document.getElementById("date").value;

  const message =
    `Hi Budagain Spa, I'd like to book an appointment.\n\n` +
    `Name: ${clientName}\n` +
    `Phone: ${phone}\n` +
    `Service: ${selectedService}\n` +
    `Preferred date: ${bookingDate}`;

  const url = `https://wa.me/${SPA_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");

  showToast(
    `Thanks ${clientName}! We've opened WhatsApp so you can send your request.`,
  );
  document.getElementById("appointmentForm").reset();
}

// ---------------------------------------------------------
// Toast notifications (replaces blocking alert() pop-ups)
// ---------------------------------------------------------
function showToast(text) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = text;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3500);
}
