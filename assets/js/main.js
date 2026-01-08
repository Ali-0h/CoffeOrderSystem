// ========== ADMIN MODAL CONTROLS ==========
function openAddModal() {
  productId.value = "";
  productName.value = "";
  productPrice.value = "";
  productImage.value = "";
  modalTitle.innerText = "Add Product";
  productModal.style.display = "flex";
  loadCategoriesForModal();
}

function openEditModal(p) {
  productId.value = p.id;
  productName.value = p.name;
  productPrice.value = p.price;
  productImage.value = p.image;
  modalTitle.innerText = "Edit Product";
  productModal.style.display = "flex";
  loadCategoriesForModal(p.category_id);
}

function closeModal() {
  productModal.style.display = "none";
}

function loadCategoriesForModal(selectedId) {
  fetch("../api/get_categories.php")
    .then(r => r.json())
    .then(cats => {
      productCategory.innerHTML = "";
      cats.forEach(c => {
        const opt = document.createElement("option");
        opt.value = c.id;
        opt.innerText = c.name;
        if (selectedId && c.id == selectedId) opt.selected = true;
        productCategory.appendChild(opt);
      });
    });
}

function saveProduct() {
  const data = {
    id: productId.value,
    name: productName.value,
    price: productPrice.value,
    image: productImage.value,
    category: productCategory.value
  };

  fetch("../api/add_product.php", {
    method: "POST",
    body: JSON.stringify(data)
  })
  .then(() => location.reload());
}
// Sync total on checkout page
const totalEl = document.getElementById("total");
if (totalEl) {
  let sum = 0;
  cart.forEach(i => sum += i.price * (i.qty || 1));
  totalEl.innerText = sum.toFixed(2);
}

let cart = JSON.parse(localStorage.getItem("cart") || "[]");

// Category tabs and filtering
const catContainer = document.getElementById("categories");
if (catContainer) {
  fetch("api/get_categories.php")
    .then(r => r.json())
    .then(cats => {
      cats.forEach((c, i) => {
        const tab = document.createElement("div");
        tab.className = "category-tab" + (i === 0 ? " active" : "");
        tab.innerText = c.name;
        tab.onclick = () => {
          document.querySelectorAll(".category-tab").forEach(t => t.classList.remove("active"));
          tab.classList.add("active");
          loadProducts(c.id);
        };
        catContainer.appendChild(tab);
        if (i === 0) loadProducts(c.id);
      });
    });
}

function loadProducts(categoryId) {
  fetch(`api/get_products.php?category=${categoryId}`)
    .then(r => r.json())
    .then(products => {
      const menu = document.getElementById("menu");
      if (!menu) return;
      menu.innerHTML = "";
      products.forEach(p => {
        menu.innerHTML += `
          <div class="card">
            <img src="assets/images/${p.image}">
            <h3>${p.name}</h3>
            <p>${p.description || ""}</p>
            <div class="price">$${p.price}</div>
            <button class="add-btn" onclick="addToCart(${p.id}, '${p.name}', ${p.price})">
              + Add
            </button>
          </div>
        `;
      });
    });
}

function addToCart(id, name, price) {
  cart.push({id, name, price});
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Added!");
}

function placeOrder() {
  fetch("api/add_order.php", {
    method: "POST",
    body: JSON.stringify({
      name: name.value,
      phone: phone.value,
      email: email.value,
      cart
    })
  })
  .then(r => r.text())
  .then(id => {
    localStorage.setItem("order_id", id);
    localStorage.removeItem("cart");
    location.href = "success.html";
  });
}
