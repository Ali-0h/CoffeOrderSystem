fetch('api/get_products.php')
  .then(response => response.json())
  .then(products => {
    const menu = document.getElementById('menu');

    products.forEach(item => {
      menu.innerHTML += `
        <div class="card">
          <img src="assets/images/${item.image}" alt="${item.name}">
          <h3>${item.name}</h3>
          <p>${item.description}</p>
          <strong>₱${item.price}</strong>
          <br><br>
          <button onclick="addToCart(${item.id})">
            Add to Cart
          </button>
        </div>
      `;
    });
  });

function addToCart(id) {
  alert("Added product ID: " + id);
}
