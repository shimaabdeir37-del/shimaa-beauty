const loginPage = document.getElementById("loginPage");
const app = document.getElementById("app");
const loginBtn = document.getElementById("loginBtn");
const loginEmail = document.getElementById("loginEmail");
const loginPassword = document.getElementById("loginPassword");
const loginError = document.getElementById("loginError");
const logoutBtn = document.getElementById("logoutBtn");

const menuItems = document.querySelectorAll(".menu-item");
const pageTitle = document.getElementById("pageTitle");

const dashboardSection = document.getElementById("dashboardSection");
const productsSection = document.getElementById("productsSection");
const addProductSection = document.getElementById("addProductSection");
const buySection = document.getElementById("buySection");
const usersSection = document.getElementById("usersSection");
const ordersSection = document.getElementById("ordersSection");

const totalOrdersStat = document.getElementById("totalOrdersStat");
const availableProductsStat = document.getElementById("availableProductsStat");
const totalUsersStat = document.getElementById("totalUsersStat");
const revenueStat = document.getElementById("revenueStat");

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const statusFilter = document.getElementById("statusFilter");
const typeFilter = document.getElementById("typeFilter");
const productsGrid = document.getElementById("productsGrid");
const pagination = document.getElementById("pagination");
const loadingState = document.getElementById("loadingState");
const emptyState = document.getElementById("emptyState");

const usersList = document.getElementById("usersList");
const ordersList = document.getElementById("ordersList");

const goToAddProductBtn = document.getElementById("goToAddProductBtn");

const addProductName = document.getElementById("addProductName");
const addProductPrice = document.getElementById("addProductPrice");
const addProductCategory = document.getElementById("addProductCategory");
const addProductType = document.getElementById("addProductType");
const addProductStatus = document.getElementById("addProductStatus");
const addProductDescription = document.getElementById("addProductDescription");
const addFormError = document.getElementById("addFormError");
const saveNewProductBtn = document.getElementById("saveNewProductBtn");

const addDropZone = document.getElementById("addDropZone");
const addProductImageFile = document.getElementById("addProductImageFile");
const addUploadTriggerBtn = document.getElementById("addUploadTriggerBtn");
const addImagePreviewWrap = document.getElementById("addImagePreviewWrap");
const addImagePreview = document.getElementById("addImagePreview");

const buyProductCard = document.getElementById("buyProductCard");
const customerName = document.getElementById("customerName");
const customerPhone = document.getElementById("customerPhone");
const customerAddress = document.getElementById("customerAddress");
const orderQuantity = document.getElementById("orderQuantity");
const paymentMethod = document.getElementById("paymentMethod");
const buyFormError = document.getElementById("buyFormError");
const placeOrderBtn = document.getElementById("placeOrderBtn");

const productModal = document.getElementById("productModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const modalTitle = document.getElementById("modalTitle");
const saveProductBtn = document.getElementById("saveProductBtn");

const productName = document.getElementById("productName");
const productPrice = document.getElementById("productPrice");
const productCategory = document.getElementById("productCategory");
const productType = document.getElementById("productType");
const productStatus = document.getElementById("productStatus");
const productDescription = document.getElementById("productDescription");
const formError = document.getElementById("formError");

const dropZone = document.getElementById("dropZone");
const productImageFile = document.getElementById("productImageFile");
const uploadTriggerBtn = document.getElementById("uploadTriggerBtn");
const imagePreviewWrap = document.getElementById("imagePreviewWrap");
const imagePreview = document.getElementById("imagePreview");

const deleteModal = document.getElementById("deleteModal");
const cancelDeleteBtn = document.getElementById("cancelDeleteBtn");
const confirmDeleteBtn = document.getElementById("confirmDeleteBtn");

const darkModeToggle = document.getElementById("darkModeToggle");
const toast = document.getElementById("toast");

const PRODUCTS_KEY = "glow_products";
const USERS_KEY = "glow_users";
const ORDERS_KEY = "glow_orders";
const AUTH_KEY = "glow_logged_in";
const DARK_KEY = "glow_dark_mode";

let editingProductId = null;
let deletingProductId = null;
let selectedBuyProductId = null;
let currentPage = 1;
const itemsPerPage = 6;
let uploadedImage = "";
let addUploadedImage = "";
let categoryChart;

/* DEFAULT DATA */
const defaultProducts = [
  {
    id: 1,
    name: "Rose Dew Cleanser",
    price: 16,
    category: "Skincare",
    type: "Cleanser",
    status: "available",
    description: "Soft daily cleanser that removes makeup and refreshes the skin.",
    image: "images/cleanser.jpg"
  },
  {
    id: 2,
    name: "Sun Veil SPF 50",
    price: 22,
    category: "Skincare",
    type: "Sunscreen",
    status: "available",
    description: "Lightweight sunscreen with broad protection and smooth texture.",
    image: "images/sunscreen.jpg"
  },
  {
    id: 3,
    name: "Cloud Moisture Cream",
    price: 19,
    category: "Skincare",
    type: "Moisturizer",
    status: "unavailable",
    description: "Hydrating moisturizer that leaves the skin soft and glowing.",
    image: "images/moisturizer.jpg"
  },
  {
    id: 4,
    name: "Glow Drop Serum",
    price: 24,
    category: "Skincare",
    type: "Serum",
    status: "available",
    description: "Brightening serum that supports fresh radiant skin.",
    image: "images/serum.jpg"
  },
  {
    id: 5,
    name: "Velvet Nude Lipstick",
    price: 14,
    category: "Makeup",
    type: "Lipstick",
    status: "available",
    description: "Elegant matte lipstick with long lasting smooth color.",
    image: "images/lipstick.jpg"
  },
  {
    id: 6,
    name: "Silk Skin Foundation",
    price: 27,
    category: "Makeup",
    type: "Foundation",
    status: "available",
    description: "Full coverage liquid foundation with natural finish.",
    image: "images/foundation.jpg"
  },
  {
    id: 7,
    name: "Nude Bloom Palette",
    price: 31,
    category: "Makeup",
    type: "Palette",
    status: "unavailable",
    description: "Warm tone palette for daily and glam eye makeup looks.",
    image: "images/palette.jpg"
  },
  {
    id: 8,
    name: "Petal Kiss Blush",
    price: 15,
    category: "Makeup",
    type: "Blush",
    status: "available",
    description: "Soft blush powder with a natural healthy pink finish.",
    image: "images/blush.jpg"
  }
];

const defaultUsers = [
  { id: 1, name: "Lina Ahmad", email: "lina@example.com", role: "Admin" },
  { id: 2, name: "Sara Ali", email: "sara@example.com", role: "User" },
  { id: 3, name: "Mira Hasan", email: "mira@example.com", role: "User" },
  { id: 4, name: "Noor Sami", email: "noor@example.com", role: "Admin" }
];

const defaultOrders = [
  { id: 101, customer: "Sara Ali", product: "Glow Drop Serum", total: 24, status: "Delivered", payment: "Cash on Delivery" },
  { id: 102, customer: "Lina Ahmad", product: "Velvet Nude Lipstick", total: 14, status: "Pending", payment: "Card" },
  { id: 103, customer: "Noor Sami", product: "Sun Veil SPF 50", total: 22, status: "Shipped", payment: "Cash on Delivery" },
  { id: 104, customer: "Mira Hasan", product: "Silk Skin Foundation", total: 27, status: "Delivered", payment: "Card" }
];

let products = [];
let users = [];
let orders = [];

/* STORAGE */
function saveProducts() {
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
}

function saveUsers() {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function saveOrders() {
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
}

function loadData() {
  const storedProducts = JSON.parse(localStorage.getItem(PRODUCTS_KEY));
  const storedUsers = JSON.parse(localStorage.getItem(USERS_KEY));
  const storedOrders = JSON.parse(localStorage.getItem(ORDERS_KEY));

  products = storedProducts && storedProducts.length ? storedProducts : defaultProducts;
  users = storedUsers && storedUsers.length ? storedUsers : defaultUsers;
  orders = storedOrders && storedOrders.length ? storedOrders : defaultOrders;

  saveProducts();
  saveUsers();
  saveOrders();
}

/* UI HELPERS */
function showToast(message) {
  toast.textContent = message;
  toast.classList.remove("hidden");
  setTimeout(() => {
    toast.classList.add("hidden");
  }, 2500);
}

function showSection(sectionName) {
  dashboardSection.classList.add("hidden");
  productsSection.classList.add("hidden");
  addProductSection.classList.add("hidden");
  buySection.classList.add("hidden");
  usersSection.classList.add("hidden");
  ordersSection.classList.add("hidden");

  menuItems.forEach(item => item.classList.remove("active"));

  if (sectionName === "dashboard") {
    dashboardSection.classList.remove("hidden");
    pageTitle.textContent = "Dashboard";
  } else if (sectionName === "products") {
    productsSection.classList.remove("hidden");
    pageTitle.textContent = "Products";
  } else if (sectionName === "add-product") {
    addProductSection.classList.remove("hidden");
    pageTitle.textContent = "Add Product";
  } else if (sectionName === "buy") {
    buySection.classList.remove("hidden");
    pageTitle.textContent = "Buy Product";
  } else if (sectionName === "users") {
    usersSection.classList.remove("hidden");
    pageTitle.textContent = "Users";
  } else if (sectionName === "orders") {
    ordersSection.classList.remove("hidden");
    pageTitle.textContent = "Orders";
  }

  const targetMenuItem = document.querySelector(`[data-section="${sectionName}"]`);
  if (targetMenuItem) {
    targetMenuItem.classList.add("active");
  }
}

function getStatusClass(status) {
  const value = status.toLowerCase();
  if (value === "delivered") return "status-delivered";
  if (value === "pending") return "status-pending";
  if (value === "shipped") return "status-shipped";
  if (value === "available") return "status-available";
  return "status-unavailable";
}

/* LOGIN */
function checkAuth() {
  const isLoggedIn = localStorage.getItem(AUTH_KEY) === "true";
  if (isLoggedIn) {
    loginPage.classList.add("hidden");
    app.classList.remove("hidden");
  } else {
    loginPage.classList.remove("hidden");
    app.classList.add("hidden");
  }
}

loginBtn.addEventListener("click", () => {
  const email = loginEmail.value.trim();
  const password = loginPassword.value.trim();

  if (!email || !email.includes("@")) {
    loginError.textContent = "Please enter a valid email.";
    return;
  }

  if (password.length < 4) {
    loginError.textContent = "Password must be at least 4 characters.";
    return;
  }

  localStorage.setItem(AUTH_KEY, "true");
  loginError.textContent = "";
  loginPage.classList.add("hidden");
  app.classList.remove("hidden");
  showToast("Login successful");
});

logoutBtn.addEventListener("click", () => {
  localStorage.removeItem(AUTH_KEY);
  checkAuth();
  showToast("Logged out");
});

/* DASHBOARD */
function renderDashboard() {
  const totalOrders = orders.length;
  const availableProducts = products.filter(p => p.status === "available").length;
  const totalUsers = users.length;
  const totalRevenue = orders.reduce((sum, order) => sum + Number(order.total), 0);

  totalOrdersStat.textContent = totalOrders;
  availableProductsStat.textContent = availableProducts;
  totalUsersStat.textContent = totalUsers;
  revenueStat.textContent = `$${totalRevenue}`;

  renderCategoryChart();
}

function renderCategoryChart() {
  const ctx = document.getElementById("categoryChart");
  if (!ctx) return;

  if (categoryChart) {
    categoryChart.destroy();
  }

  categoryChart = new Chart(ctx, {
    type: "line",
    data: {
      labels: ["Jan", "Feb", "Mar", "Apr", "May"],
      datasets: [{
        label: "Sales",
        data: [1200, 1900, 3100, 2600, 4200],
        borderColor: "#f35b95",
        backgroundColor: "rgba(243, 91, 149, 0.2)",
        fill: true,
        tension: 0.4,
        pointBackgroundColor: "#f35b95",
        pointBorderColor: "#f35b95",
        pointRadius: 5,
        pointHoverRadius: 7,
        borderWidth: 3
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: true,
          labels: {
            color: "#555"
          }
        }
      },
      scales: {
        y: {
          beginAtZero: false,
          grid: {
            color: "#eee"
          },
          ticks: {
            color: "#777"
          }
        },
        x: {
          grid: {
            display: false
          },
          ticks: {
            color: "#777"
          }
        }
      }
    }
  });
}

/* ORDERS */
function renderOrders() {
  ordersList.innerHTML = "";

  orders.forEach(order => {
    const card = document.createElement("div");
    card.className = "user-card";

    card.innerHTML = `
      <div class="user-left">
        <h4>Order #${order.id}</h4>
        <p>Customer: ${order.customer}</p>
        <p>Product: ${order.product}</p>
        <p>Total: $${order.total}</p>
        <p>Payment: ${order.payment || "Cash on Delivery"}</p>
        <span class="role-badge ${getStatusClass(order.status)}">${order.status}</span>
      </div>
    `;

    ordersList.appendChild(card);
  });
}

/* FILTER + PAGINATION */
function getFilteredProducts() {
  const searchValue = searchInput.value.trim().toLowerCase();
  const categoryValue = categoryFilter.value;
  const statusValue = statusFilter.value;
  const typeValue = typeFilter.value;

  return products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchValue);
    const matchesCategory = categoryValue === "all" || product.category === categoryValue;
    const matchesStatus = statusValue === "all" || product.status === statusValue;
    const matchesType = typeValue === "all" || product.type === typeValue;

    return matchesSearch && matchesCategory && matchesStatus && matchesType;
  });
}

function renderPagination(totalItems) {
  pagination.innerHTML = "";
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  if (totalPages <= 1) return;

  for (let i = 1; i <= totalPages; i++) {
    const button = document.createElement("button");
    button.textContent = i;
    if (i === currentPage) button.classList.add("active");

    button.addEventListener("click", () => {
      currentPage = i;
      renderProducts();
    });

    pagination.appendChild(button);
  }
}

function renderProducts() {
  loadingState.classList.remove("hidden");
  emptyState.classList.add("hidden");
  productsGrid.innerHTML = "";
  pagination.innerHTML = "";

  setTimeout(() => {
    const filteredProducts = getFilteredProducts();
    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

    if (currentPage > totalPages && totalPages > 0) {
      currentPage = totalPages;
    }

    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedProducts = filteredProducts.slice(startIndex, startIndex + itemsPerPage);

    loadingState.classList.add("hidden");

    if (!filteredProducts.length) {
      emptyState.classList.remove("hidden");
      return;
    }

    paginatedProducts.forEach(product => {
      const card = document.createElement("div");
      card.className = "product-card";

      card.innerHTML = `
        <img class="product-image" src="${product.image}" alt="${product.name}">
        <div class="product-info">
          <span class="product-category">${product.category}</span>
          <p class="product-type">${product.type}</p>
          <h3 class="product-title">${product.name}</h3>
          <p class="product-desc">${product.description}</p>
          <p class="product-price">$${product.price}</p>
          <span class="status-badge ${product.status === "available" ? "status-available" : "status-unavailable"}">
            ${product.status === "available" ? "Available" : "Unavailable"}
          </span>
          <div class="product-actions">
            <button class="buy-btn" data-id="${product.id}" ${product.status !== "available" ? "disabled" : ""}>
              Buy Now
            </button>
            <button class="edit-btn" data-id="${product.id}">Edit</button>
            <button class="delete-btn" data-id="${product.id}">Delete</button>
          </div>
        </div>
      `;

      productsGrid.appendChild(card);
    });

    renderPagination(filteredProducts.length);
    attachProductActions();
  }, 400);
}

function resetPagination() {
  currentPage = 1;
}

[searchInput, categoryFilter, statusFilter, typeFilter].forEach(element => {
  element.addEventListener("input", () => {
    resetPagination();
    renderProducts();
  });

  element.addEventListener("change", () => {
    resetPagination();
    renderProducts();
  });
});

/* USERS */
function renderUsers() {
  usersList.innerHTML = "";

  users.forEach(user => {
    const card = document.createElement("div");
    card.className = "user-card";

    card.innerHTML = `
      <div class="user-left">
        <h4>${user.name}</h4>
        <p>${user.email}</p>
        <span class="role-badge">${user.role}</span>
      </div>
      <div>
        <select data-id="${user.id}" class="role-select">
          <option value="Admin" ${user.role === "Admin" ? "selected" : ""}>Admin</option>
          <option value="User" ${user.role === "User" ? "selected" : ""}>User</option>
        </select>
      </div>
    `;

    usersList.appendChild(card);
  });

  document.querySelectorAll(".role-select").forEach(select => {
    select.addEventListener("change", (e) => {
      const userId = Number(e.target.dataset.id);
      const selectedUser = users.find(user => user.id === userId);

      if (selectedUser) {
        selectedUser.role = e.target.value;
        saveUsers();
        renderUsers();
        renderDashboard();
        showToast("User role updated");
      }
    });
  });
}

/* ADD PRODUCT PAGE */
function resetAddProductForm() {
  addProductName.value = "";
  addProductPrice.value = "";
  addProductCategory.value = "Skincare";
  addProductType.value = "Cleanser";
  addProductStatus.value = "available";
  addProductDescription.value = "";
  addUploadedImage = "";
  addImagePreview.src = "";
  addImagePreviewWrap.classList.add("hidden");
  addFormError.textContent = "";
  addProductImageFile.value = "";
}

function saveNewProduct() {
  const name = addProductName.value.trim();
  const price = Number(addProductPrice.value);
  const category = addProductCategory.value;
  const type = addProductType.value;
  const status = addProductStatus.value;
  const description = addProductDescription.value.trim();

  if (!name) {
    addFormError.textContent = "Product name is required.";
    return;
  }

  if (!price || price <= 0) {
    addFormError.textContent = "Price must be a valid number greater than 0.";
    return;
  }

  if (!description) {
    addFormError.textContent = "Description is required.";
    return;
  }

  if (!addUploadedImage) {
    addFormError.textContent = "Please upload a product image.";
    return;
  }

  const newProduct = {
    id: Date.now(),
    name,
    price,
    category,
    type,
    status,
    description,
    image: addUploadedImage
  };

  products.unshift(newProduct);
  saveProducts();
  renderProducts();
  renderDashboard();
  resetAddProductForm();
  showToast("Product added successfully");
  showSection("products");
}

/* EDIT PRODUCT MODAL */
function openProductModal(product) {
  productModal.classList.remove("hidden");
  formError.textContent = "";
  modalTitle.textContent = "Edit Product";
  editingProductId = product.id;

  productName.value = product.name;
  productPrice.value = product.price;
  productCategory.value = product.category;
  productType.value = product.type;
  productStatus.value = product.status;
  productDescription.value = product.description;
  uploadedImage = product.image;

  imagePreview.src = product.image;
  imagePreviewWrap.classList.remove("hidden");
}

function closeProductModal() {
  productModal.classList.add("hidden");
  resetEditProductForm();
}

function resetEditProductForm() {
  productName.value = "";
  productPrice.value = "";
  productCategory.value = "Skincare";
  productType.value = "Cleanser";
  productStatus.value = "available";
  productDescription.value = "";
  uploadedImage = "";
  imagePreview.src = "";
  imagePreviewWrap.classList.add("hidden");
  formError.textContent = "";
  productImageFile.value = "";
  editingProductId = null;
}

function saveEditedProduct() {
  const name = productName.value.trim();
  const price = Number(productPrice.value);
  const category = productCategory.value;
  const type = productType.value;
  const status = productStatus.value;
  const description = productDescription.value.trim();

  if (!name) {
    formError.textContent = "Product name is required.";
    return;
  }

  if (!price || price <= 0) {
    formError.textContent = "Price must be a valid number greater than 0.";
    return;
  }

  if (!description) {
    formError.textContent = "Description is required.";
    return;
  }

  if (!uploadedImage) {
    formError.textContent = "Please upload a product image.";
    return;
  }

  const productIndex = products.findIndex(p => p.id === editingProductId);

  if (productIndex !== -1) {
    products[productIndex] = {
      ...products[productIndex],
      name,
      price,
      category,
      type,
      status,
      description,
      image: uploadedImage
    };

    saveProducts();
    renderProducts();
    renderDashboard();
    closeProductModal();
    showToast("Product updated successfully");
  }
}

/* BUY PRODUCT PAGE */
function renderBuyProduct(productId) {
  const product = products.find(item => item.id === productId);
  if (!product) return;

  selectedBuyProductId = productId;
  orderQuantity.value = 1;
  customerName.value = "";
  customerPhone.value = "";
  customerAddress.value = "";
  paymentMethod.value = "Cash on Delivery";
  buyFormError.textContent = "";

  buyProductCard.innerHTML = `
    <div class="buy-product-preview">
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>${product.description}</p>
      <p><strong>Category:</strong> ${product.category}</p>
      <p><strong>Type:</strong> ${product.type}</p>
      <p class="buy-product-price">$${product.price}</p>
      <span class="status-badge ${product.status === "available" ? "status-available" : "status-unavailable"}">
        ${product.status === "available" ? "Available" : "Unavailable"}
      </span>
    </div>
  `;

  showSection("buy");
}

function placeOrder() {
  const product = products.find(item => item.id === selectedBuyProductId);

  if (!product) {
    buyFormError.textContent = "Product not found.";
    return;
  }

  const name = customerName.value.trim();
  const phone = customerPhone.value.trim();
  const address = customerAddress.value.trim();
  const quantity = Number(orderQuantity.value);
  const payment = paymentMethod.value;

  if (!name) {
    buyFormError.textContent = "Customer name is required.";
    return;
  }

  if (!phone) {
    buyFormError.textContent = "Phone number is required.";
    return;
  }

  if (!address) {
    buyFormError.textContent = "Address is required.";
    return;
  }

  if (!quantity || quantity < 1) {
    buyFormError.textContent = "Quantity must be at least 1.";
    return;
  }

  const newOrder = {
    id: Math.floor(Date.now() / 1000),
    customer: name,
    product: `${product.name} x${quantity}`,
    total: product.price * quantity,
    status: "Pending",
    payment
  };

  orders.unshift(newOrder);
  saveOrders();
  renderOrders();
  renderDashboard();
  showToast("Order placed successfully");
  showSection("orders");
}

/* DELETE */
function openDeleteModal(productId) {
  deletingProductId = productId;
  deleteModal.classList.remove("hidden");
}

function closeDeleteModal() {
  deletingProductId = null;
  deleteModal.classList.add("hidden");
}

cancelDeleteBtn.addEventListener("click", closeDeleteModal);

confirmDeleteBtn.addEventListener("click", () => {
  if (deletingProductId !== null) {
    products = products.filter(product => product.id !== deletingProductId);
    saveProducts();
    renderProducts();
    renderDashboard();
    closeDeleteModal();
    showToast("Product deleted successfully");
  }
});

function attachProductActions() {
  document.querySelectorAll(".edit-btn").forEach(button => {
    button.addEventListener("click", () => {
      const id = Number(button.dataset.id);
      const product = products.find(p => p.id === id);
      if (product) openProductModal(product);
    });
  });

  document.querySelectorAll(".delete-btn").forEach(button => {
    button.addEventListener("click", () => {
      const id = Number(button.dataset.id);
      openDeleteModal(id);
    });
  });

  document.querySelectorAll(".buy-btn").forEach(button => {
    button.addEventListener("click", () => {
      const id = Number(button.dataset.id);
      renderBuyProduct(id);
    });
  });
}

/* IMAGE HANDLERS */
function handleImageFile(file, mode = "edit") {
  if (!file || !file.type.startsWith("image/")) {
    if (mode === "edit") {
      formError.textContent = "Please upload a valid image file.";
    } else {
      addFormError.textContent = "Please upload a valid image file.";
    }
    return;
  }

  const reader = new FileReader();
  reader.onload = function (event) {
    if (mode === "edit") {
      uploadedImage = event.target.result;
      imagePreview.src = uploadedImage;
      imagePreviewWrap.classList.remove("hidden");
      formError.textContent = "";
    } else {
      addUploadedImage = event.target.result;
      addImagePreview.src = addUploadedImage;
      addImagePreviewWrap.classList.remove("hidden");
      addFormError.textContent = "";
    }
  };
  reader.readAsDataURL(file);
}

/* EDIT IMAGE */
uploadTriggerBtn.addEventListener("click", () => {
  productImageFile.click();
});

productImageFile.addEventListener("change", (e) => {
  handleImageFile(e.target.files[0], "edit");
});

dropZone.addEventListener("click", () => {
  productImageFile.click();
});

dropZone.addEventListener("dragover", (e) => {
  e.preventDefault();
  dropZone.classList.add("drag-over");
});

dropZone.addEventListener("dragleave", () => {
  dropZone.classList.remove("drag-over");
});

dropZone.addEventListener("drop", (e) => {
  e.preventDefault();
  dropZone.classList.remove("drag-over");
  handleImageFile(e.dataTransfer.files[0], "edit");
});

/* ADD IMAGE */
addUploadTriggerBtn.addEventListener("click", () => {
  addProductImageFile.click();
});

addProductImageFile.addEventListener("change", (e) => {
  handleImageFile(e.target.files[0], "add");
});

addDropZone.addEventListener("click", () => {
  addProductImageFile.click();
});

addDropZone.addEventListener("dragover", (e) => {
  e.preventDefault();
  addDropZone.classList.add("drag-over");
});

addDropZone.addEventListener("dragleave", () => {
  addDropZone.classList.remove("drag-over");
});

addDropZone.addEventListener("drop", (e) => {
  e.preventDefault();
  addDropZone.classList.remove("drag-over");
  handleImageFile(e.dataTransfer.files[0], "add");
});

/* DARK MODE */
function applySavedTheme() {
  const darkEnabled = localStorage.getItem(DARK_KEY) === "true";
  if (darkEnabled) {
    document.body.classList.add("dark-mode");
  }
}

darkModeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  const isDark = document.body.classList.contains("dark-mode");
  localStorage.setItem(DARK_KEY, isDark);
});

/* NAVIGATION */
menuItems.forEach(item => {
  item.addEventListener("click", () => {
    const section = item.dataset.section;
    showSection(section);
  });
});

goToAddProductBtn.addEventListener("click", () => {
  showSection("add-product");
});

saveNewProductBtn.addEventListener("click", saveNewProduct);
closeModalBtn.addEventListener("click", closeProductModal);
saveProductBtn.addEventListener("click", saveEditedProduct);
placeOrderBtn.addEventListener("click", placeOrder);

/* INIT */
function init() {
  loadData();
  checkAuth();
  applySavedTheme();
  renderDashboard();
  renderOrders();
  renderProducts();
  renderUsers();
  showSection("dashboard");
}

init();