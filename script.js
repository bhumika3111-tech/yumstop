(() => {
  const PAGE = window.location.pathname.split("/").pop() || "index.html";
  const CART_KEY = "yumstop_cart";
  const USER_KEY = "yumstop_user";
  const ORDER_KEY = "yumstop_order_state";
  const REMEMBER_KEY = "yumstop_remembered_user";

  const prices = {
    "Veg Roll": 180,
    "Cheese Roll": 200,
    "Paneer Roll": 220,
    "Mexican Roll": 240,
    "Chinese Roll": 230,
    "Paneer Tikka": 250,
    "Malai Tikka": 270,
    "Achari Tikka": 280,
    "Paneer 65": 260,
    "Peri Peri Fries": 140,
    "Masala Fries": 150,
    "Loaded Fries": 180,
    Nachos: 200,
    "Manchurian Dry": 200,
    "Manchurian Gravy": 220,
    "Chilli Paneer": 240,
    Noodles: 210,
    Tomato: 150,
    "Sweet Corn": 160,
    "Hot & Sour": 170,
    Manchow: 180,
    Veg: 120,
    Grilled: 150,
    Cheese: 170,
    "Club Sandwich": 200,
    "Veg Burger": 150,
    "Cheese Burger": 180,
    "Double Patty": 220,
    "Paneer Butter Masala": 280,
    "Shahi Paneer": 300,
    "Kadai Paneer": 290,
    "Palak Paneer": 270,
    "Paneer Lababdar": 310,
    "Jeera Rice": 150,
    "Veg Pulao": 180,
    Biryani: 250,
    "Fried Rice": 220,
    "Schezwan Rice": 230,
    "Butter Naan": 40,
    "Garlic Naan": 60,
    "Tandoori Roti": 25,
    "Lachha Paratha": 50,
    "Stuffed Naan": 80,
    "Dal Makhani": 220,
    "Dal Tadka": 200,
    "Dal Fry": 180,
    "Yellow Dal": 170,
    "Mix Veg": 200,
    "Aloo Gobi": 180,
    "Malai Kofta": 260,
    "Chana Masala": 190,
    "Baingan Bharta": 210,
    "Masala Dosa": 120,
    "Plain Dosa": 100,
    Idli: 80,
    Vada: 90,
    "White Sauce Pasta": 250,
    "Red Sauce Pasta": 240,
    Lasagna: 300,
    Risotto: 320
  };

  const getCart = () => JSON.parse(localStorage.getItem(CART_KEY) || "{}");
  const setCart = (cart) => localStorage.setItem(CART_KEY, JSON.stringify(cart));
  const getUser = () => JSON.parse(localStorage.getItem(USER_KEY) || "null");
  const setUser = (user) => localStorage.setItem(USER_KEY, JSON.stringify(user));
  const getOrderState = () => JSON.parse(localStorage.getItem(ORDER_KEY) || "{\"placed\":false,\"ready\":false}");
  const setOrderState = (state) => localStorage.setItem(ORDER_KEY, JSON.stringify(state));

  const formatMoney = (value) => `Rs.${value}`;

  function bindHeaderControls() {
    const header = document.querySelector("header");
    if (!header) return;

    const controls = document.createElement("div");
    controls.className = "header-tools";
    controls.innerHTML = `
      <button class="tool-btn" id="auth-toggle" type="button">Login/Signup</button>
      <button class="tool-btn cart-btn" id="cart-toggle" type="button">Cart <span id="cart-count">0</span></button>
    `;
    header.appendChild(controls);

    document.getElementById("auth-toggle").addEventListener("click", () => {
      document.body.classList.add("show-auth");
    });

    document.getElementById("cart-toggle").addEventListener("click", () => {
      document.body.classList.toggle("show-cart");
      renderCart();
    });
  }

  function buildAuthModal() {
    const user = getUser();
    const box = document.createElement("div");
    box.className = "auth-modal";
    box.innerHTML = `
      <div class="auth-card">
        <button class="close-btn" id="auth-close" type="button">x</button>
        <h3>Welcome to YumStop</h3>
        <p class="auth-subtext">Login or create your account with User ID</p>
        <form id="auth-form">
          <label for="auth-user-id">User ID</label>
          <input type="text" id="auth-user-id" placeholder="Enter User ID" required>
          <label for="auth-pass">Password</label>
          <div class="pass-wrap">
            <input type="password" id="auth-pass" placeholder="Enter Password" required>
            <button type="button" id="pass-eye" class="eye-btn" aria-label="Show password">Show</button>
          </div>
          <div class="auth-row">
            <label class="remember-wrap"><input type="checkbox" id="remember-user"> Remember Me</label>
            <button type="button" class="link-btn" id="forgot-pass-btn">Forgot Password?</button>
          </div>
          <div class="auth-actions">
            <button type="button" class="btn-gold" id="login-btn">Sign In</button>
            <button type="button" id="logout-btn" class="tool-btn">Logout</button>
          </div>
        </form>
        <p id="auth-status">${user ? `Logged in as ${user.userId}` : "Not logged in"}</p>
      </div>
    `;
    document.body.appendChild(box);

    document.getElementById("auth-close").addEventListener("click", () => {
      document.body.classList.remove("show-auth");
    });

    document.getElementById("auth-form").addEventListener("submit", (e) => e.preventDefault());

    const rememberedUser = localStorage.getItem(REMEMBER_KEY);
    if (rememberedUser) {
      document.getElementById("auth-user-id").value = rememberedUser;
      document.getElementById("remember-user").checked = true;
    }

    const saveAuth = (type) => {
      const userId = document.getElementById("auth-user-id").value.trim();
      const password = document.getElementById("auth-pass").value.trim();
      if (!userId || !password) return;
      setUser({ userId, type });
      if (document.getElementById("remember-user").checked) {
        localStorage.setItem(REMEMBER_KEY, userId);
      } else {
        localStorage.removeItem(REMEMBER_KEY);
      }
      document.getElementById("auth-status").textContent = `${type} successful: ${userId}`;
      alert(`${type} successful for ${userId}`);
    };

    document.getElementById("login-btn").addEventListener("click", () => saveAuth("Sign In"));

    document.getElementById("pass-eye").addEventListener("click", () => {
      const passInput = document.getElementById("auth-pass");
      const show = passInput.type === "password";
      passInput.type = show ? "text" : "password";
      document.getElementById("pass-eye").textContent = show ? "Hide" : "Show";
    });

    document.getElementById("forgot-pass-btn").addEventListener("click", () => {
      const userId = document.getElementById("auth-user-id").value.trim();
      alert(userId ? `Reset link sent for ${userId}` : "Enter User ID to reset password.");
    });

    document.getElementById("logout-btn").addEventListener("click", () => {
      localStorage.removeItem(USER_KEY);
      localStorage.removeItem(REMEMBER_KEY);
      document.getElementById("auth-status").textContent = "Not logged in";
      document.getElementById("auth-user-id").value = "";
      document.getElementById("auth-pass").value = "";
      document.getElementById("remember-user").checked = false;
      document.getElementById("pass-eye").textContent = "Show";
      document.getElementById("auth-pass").type = "password";
    });
  }

  function buildCartDrawer() {
    const cart = document.createElement("aside");
    cart.className = "cart-drawer";
    cart.innerHTML = `
      <div class="cart-head">
        <h3>Your Cart</h3>
        <button class="close-btn" id="cart-close" type="button">x</button>
      </div>
      <div id="cart-items"></div>
      <div class="cart-foot">
        <p>Total: <strong id="cart-total">Rs.0</strong></p>
        <button id="checkout-btn" class="btn-gold" type="button">Checkout</button>
        <button id="cancel-order-btn" class="tool-btn" type="button">Cancel Order</button>
      </div>
    `;
    document.body.appendChild(cart);

    document.getElementById("cart-close").addEventListener("click", () => {
      document.body.classList.remove("show-cart");
    });

    document.getElementById("checkout-btn").addEventListener("click", () => {
      const cartData = getCart();
      const itemCount = Object.values(cartData).reduce((a, b) => a + b, 0);
      if (!itemCount) {
        alert("Cart is empty.");
        return;
      }
      const ready = Math.random() > 0.5;
      setOrderState({ placed: true, ready });
      alert("Checkout successful. Order placed.");
      setCart({});
      renderCart();
    });

    document.getElementById("cancel-order-btn").addEventListener("click", () => {
      if (confirm("Cancel complete order?")) {
        setCart({});
        setOrderState({ placed: false, ready: false });
        renderCart();
      }
    });
  }

  function renderCart() {
    const cart = getCart();
    const itemsWrap = document.getElementById("cart-items");
    const countTag = document.getElementById("cart-count");
    if (!itemsWrap || !countTag) return;

    const names = Object.keys(cart);
    let total = 0;
    let count = 0;
    itemsWrap.innerHTML = "";

    if (!names.length) {
      itemsWrap.innerHTML = "<p class='muted'>No items added yet.</p>";
    } else {
      names.forEach((name) => {
        const qty = cart[name];
        const price = prices[name] || 0;
        total += price * qty;
        count += qty;
        const row = document.createElement("div");
        row.className = "cart-row";
        row.innerHTML = `
          <span>${name}</span>
          <div class="qty-actions">
            <button type="button" data-action="dec" data-item="${name}">-</button>
            <span>${qty}</span>
            <button type="button" data-action="inc" data-item="${name}">+</button>
          </div>
        `;
        itemsWrap.appendChild(row);
      });
    }

    countTag.textContent = String(count);
    document.getElementById("cart-total").textContent = formatMoney(total);

    itemsWrap.querySelectorAll("button[data-action]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const action = btn.dataset.action;
        const item = btn.dataset.item;
        const updated = getCart();
        if (action === "inc") updated[item] = (updated[item] || 0) + 1;
        if (action === "dec") updated[item] = Math.max((updated[item] || 1) - 1, 0);
        if (updated[item] === 0) delete updated[item];
        setCart(updated);
        renderCart();
      });
    });
  }

  function enableMenuCartButtons() {
    if (PAGE !== "menu.html") return;
    document.querySelectorAll(".sub-items p").forEach((line) => {
      const spans = line.querySelectorAll("span");
      if (spans.length < 2) return;
      const itemName = spans[0].textContent.trim();
      const priceText = spans[1].textContent;

      const rightWrap = document.createElement("span");
      rightWrap.className = "menu-item-actions";
      rightWrap.innerHTML = `<span>${priceText}</span>`;

      const addBtn = document.createElement("button");
      addBtn.className = "mini-add-btn";
      addBtn.type = "button";
      addBtn.textContent = "Add";
      addBtn.addEventListener("click", () => {
        const cart = getCart();
        cart[itemName] = (cart[itemName] || 0) + 1;
        setCart(cart);
        renderCart();
      });
      rightWrap.appendChild(addBtn);
      spans[1].replaceWith(rightWrap);
    });
  }

  function reservationEnhancements() {
    const reservationForm = document.querySelector(".form-container form");
    const formBox = document.querySelector(".form-container .form-box");
    if (!reservationForm || !formBox) return;

    const indicator = document.createElement("div");
    indicator.className = "wait-indicator";
    const freeTables = 2 + Math.floor(Math.random() * 9);
    const wait = 10 + Math.floor(Math.random() * 30);
    indicator.innerHTML = `<strong>Table Availability:</strong> ${freeTables} tables free<br><strong>Estimated Wait:</strong> ${wait} mins`;
    formBox.insertBefore(indicator, reservationForm);

    const openingHours = document.createElement("div");
    openingHours.className = "opening-hours";
    openingHours.innerHTML = "<strong>Opening Hours:</strong> Mon-Sun 10:00 AM - 11:00 PM";
    formBox.appendChild(openingHours);

    const cancelBtn = document.createElement("button");
    cancelBtn.type = "button";
    cancelBtn.className = "tool-btn cancel-booking-btn";
    cancelBtn.textContent = "Cancel Reservation";
    reservationForm.appendChild(cancelBtn);

    reservationForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Table booked successfully.");
      reservationForm.reset();
    });

    cancelBtn.addEventListener("click", () => {
      reservationForm.reset();
      alert("Reservation cancelled.");
    });
  }

  function contactOpeningHours() {
    const contactWrap = document.querySelector(".contact-container");
    if (!contactWrap) return;
    const block = document.createElement("div");
    block.className = "info-row";
    block.innerHTML = "Opening Hours: Mon-Sun, 10:00 AM - 11:00 PM";
    contactWrap.insertBefore(block, contactWrap.querySelector("iframe"));
  }

  function markActiveNav() {
    document.querySelectorAll("nav a").forEach((a) => {
      if (a.getAttribute("href") === PAGE) {
        a.style.background = "var(--gold)";
        a.style.color = "#000";
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    bindHeaderControls();
    buildAuthModal();
    buildCartDrawer();
    markActiveNav();
    enableMenuCartButtons();
    reservationEnhancements();
    contactOpeningHours();
    renderCart();
  });
})();
