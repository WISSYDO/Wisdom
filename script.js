/* =========================================
   Savor & Co. — Restaurant Website Scripts
   ========================================= */

/* --- Menu Data --- */
const menuItems = [
  {
    id: 1,
    name: "Bruschetta Trio",
    category: "starters",
    price: "$12",
    description: "Toasted ciabatta with tomato basil, mushroom truffle, and white bean spreads.",
    emoji: "🍅",
    tags: ["Vegetarian"],
  },
  {
    id: 2,
    name: "Crispy Calamari",
    category: "starters",
    price: "$14",
    description: "Lightly fried calamari served with lemon aioli and marinara sauce.",
    emoji: "🦑",
    tags: ["Seafood"],
  },
  {
    id: 3,
    name: "Caesar Salad",
    category: "starters",
    price: "$11",
    description: "Romaine lettuce, shaved parmesan, croutons, and classic Caesar dressing.",
    emoji: "🥗",
    tags: ["Vegetarian"],
  },
  {
    id: 4,
    name: "Grilled Salmon",
    category: "mains",
    price: "$28",
    description: "Atlantic salmon with roasted seasonal vegetables and lemon-dill butter.",
    emoji: "🐟",
    tags: ["Seafood", "Gluten-Free"],
  },
  {
    id: 5,
    name: "Filet Mignon",
    category: "mains",
    price: "$38",
    description: "8oz center-cut filet with truffle mashed potatoes and red wine reduction.",
    emoji: "🥩",
    tags: ["Beef"],
  },
  {
    id: 6,
    name: "Wild Mushroom Risotto",
    category: "mains",
    price: "$24",
    description: "Creamy arborio rice with wild mushrooms, parmesan, and truffle oil.",
    emoji: "🍄",
    tags: ["Vegetarian", "Gluten-Free"],
  },
  {
    id: 7,
    name: "Tiramisu",
    category: "desserts",
    price: "$10",
    description: "Classic Italian dessert with espresso-soaked ladyfingers and mascarpone cream.",
    emoji: "🍰",
    tags: ["Vegetarian"],
  },
  {
    id: 8,
    name: "Crème Brûlée",
    category: "desserts",
    price: "$11",
    description: "Vanilla custard with caramelized sugar crust and fresh berries.",
    emoji: "🍮",
    tags: ["Vegetarian", "Gluten-Free"],
  },
  {
    id: 9,
    name: "Signature Old Fashioned",
    category: "drinks",
    price: "$14",
    description: "Bourbon, bitters, sugar cube, and orange peel.",
    emoji: "🥃",
    tags: ["Cocktail"],
  },
  {
    id: 10,
    name: "Mojito",
    category: "drinks",
    price: "$12",
    description: "White rum, fresh mint, lime, and soda water.",
    emoji: "🍸",
    tags: ["Cocktail"],
  },
  {
    id: 11,
    name: "Sparkling Water",
    category: "drinks",
    price: "$6",
    description: "Still or sparkling, served with lemon.",
    emoji: "💧",
    tags: ["Non-Alcoholic"],
  },
  {
    id: 12,
    name: "Espresso",
    category: "drinks",
    price: "$4",
    description: "Single or double shot of house espresso blend.",
    emoji: "☕",
    tags: ["Non-Alcoholic"],
  },
];

/* --- DOM Elements --- */
const navbar = document.getElementById("navbar");
const navToggle = document.getElementById("nav-toggle");
const navLinks = document.getElementById("nav-links");
const navLinkItems = document.querySelectorAll(".nav-link");
const menuGrid = document.getElementById("menu-grid");
const filterBtns = document.querySelectorAll(".filter-btn");
const reservationForm = document.getElementById("reservation-form");

/* --- State --- */
let activeFilter = "all";

/* --- Initialize --- */
document.addEventListener("DOMContentLoaded", () => {
  renderMenu("all");
  setupNavbarScroll();
  setupMobileNav();
  setupSmoothScroll();
  setupMenuFilters();
  setupReservationForm();
});

/* --- Render Menu --- */
function renderMenu(filter) {
  menuGrid.innerHTML = "";

  const filteredItems =
    filter === "all"
      ? menuItems
      : menuItems.filter((item) => item.category === filter);

  filteredItems.forEach((item, index) => {
    const menuItem = document.createElement("div");
    menuItem.className = "menu-item fade-in";
    menuItem.style.animationDelay = `${index * 0.08}s`;

    const tagsHtml = item.tags
      .map((tag) => `<span class="menu-item-tag">${tag}</span>`)
      .join("");

    menuItem.innerHTML = `
      <div class="menu-item-image" aria-hidden="true">${item.emoji}</div>
      <div class="menu-item-content">
        <div class="menu-item-header">
          <h3>${item.name}</h3>
          <span class="menu-item-price">${item.price}</span>
        </div>
        <p class="menu-item-description">${item.description}</p>
        <div class="menu-item-tags">${tagsHtml}</div>
      </div>
    `;

    menuGrid.appendChild(menuItem);
  });
}

/* --- Navbar Scroll Effect --- */
function setupNavbarScroll() {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });
}

/* --- Mobile Navigation --- */
function setupMobileNav() {
  navToggle.addEventListener("click", () => {
    const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", !isExpanded);
    navLinks.classList.toggle("active");
  });

  navLinkItems.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("click", (e) => {
    if (
      navLinks.classList.contains("active") &&
      !navLinks.contains(e.target) &&
      !navToggle.contains(e.target)
    ) {
      navLinks.classList.remove("active");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

/* --- Smooth Scroll for Nav Links --- */
function setupSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const targetId = anchor.getAttribute("href");
      if (targetId === "#") return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    });
  });
}

/* --- Menu Filter Buttons --- */
function setupMenuFilters() {
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.getAttribute("data-filter");
      activeFilter = filter;

      renderMenu(filter);
    });
  });
}

/* --- Reservation Form --- */
function setupReservationForm() {
  reservationForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const formData = new FormData(reservationForm);
    const data = Object.fromEntries(formData.entries());

    const requiredFields = ["name", "email", "phone", "date", "time", "party-size"];
    let isValid = true;

    requiredFields.forEach((field) => {
      const input = reservationForm.elements[field];
      if (!input.value.trim()) {
        input.style.borderColor = "#dc3545";
        isValid = false;
      } else {
        input.style.borderColor = "";
      }
    });

    if (!isValid) {
      showFormMessage("Please fill in all required fields.", "error");
      return;
    }

    const submitBtn = reservationForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = "Sending...";
    submitBtn.disabled = true;

    setTimeout(() => {
      showFormMessage(
        "Thank you! Your reservation request has been received. We'll confirm via email shortly.",
        "success"
      );
      reservationForm.reset();
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }, 1500);
  });
}

/* --- Form Message Helper --- */
function showFormMessage(message, type) {
  const existing = reservationForm.querySelector(".form-message");
  if (existing) existing.remove();

  const messageEl = document.createElement("div");
  messageEl.className = `form-message ${type}`;
  messageEl.textContent = message;
  messageEl.style.padding = "12px";
  messageEl.style.borderRadius = "8px";
  messageEl.style.marginBottom = "20px";
  messageEl.style.fontSize = "0.95rem";
  messageEl.style.fontWeight = "500";
  messageEl.style.textAlign = "center";

  if (type === "success") {
    messageEl.style.backgroundColor = "#d4edda";
    messageEl.style.color = "#155724";
    messageEl.style.border = "1px solid #c3e6cb";
  } else {
    messageEl.style.backgroundColor = "#f8d7da";
    messageEl.style.color = "#721c24";
    messageEl.style.border = "1px solid #f5c6cb";
  }

  reservationForm.insertBefore(messageEl, reservationForm.firstChild);

  setTimeout(() => {
    messageEl.style.opacity = "0";
    messageEl.style.transition = "opacity 0.3s ease";
    setTimeout(() => messageEl.remove(), 300);
  }, 5000);
}