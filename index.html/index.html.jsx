<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>My Dropshipping Store</title>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="min-h-screen bg-gray-50">
  <!-- Header -->
  <header class="bg-white shadow-md p-4 flex justify-between items-center">
    <h1 class="text-2xl font-bold text-gray-800">My Dropshipping Store</h1>
    <div class="flex items-center gap-4">
      🛒 <span id="cart-count" class="font-semibold">0 items</span>
    </div>
  </header>

  <!-- Hero Section -->
  <section class="bg-gradient-to-r from-blue-500 to-purple-500 text-white p-16 text-center">
    <h2 class="text-4xl font-extrabold mb-4">Your One-Stop Shop</h2>
    <p class="text-lg">Trending products, delivered to your door.</p>
  </section>

  <!-- Products -->
  <main id="products" class="p-8 grid grid-cols-1 md:grid-cols-3 gap-6"></main>

  <!-- Cart Section -->
  <section id="cart-section" class="bg-white p-8 shadow-inner mt-8 hidden">
    <h3 class="text-2xl font-bold mb-4">Your Cart</h3>
    <ul id="cart-items" class="space-y-3"></ul>
    <div class="flex justify-between items-center mt-4">
      <span id="cart-total" class="text-xl font-bold">Total: $0.00</span>
      <button class="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg">Checkout</button>
    </div>
  </section>

  <!-- Footer -->
  <footer class="bg-gray-800 text-white p-6 text-center mt-8">
    <p>© <span id="year"></span> My Dropshipping Store. All rights reserved.</p>
  </footer>

  <script>
    const products = [
      {
        id: 1,
        name: "Wireless Earbuds",
        description: "High-quality sound with noise cancellation.",
        price: 49.99,
        image: "https://via.placeholder.com/300x200.png?text=Wireless+Earbuds",
      },
      {
        id: 2,
        name: "Smart Watch",
        description: "Track fitness, health, and notifications.",
        price: 89.99,
        image: "https://via.placeholder.com/300x200.png?text=Smart+Watch",
      },
      {
        id: 3,
        name: "LED Desk Lamp",
        description: "Adjustable brightness and modern design.",
        price: 29.99,
        image: "https://via.placeholder.com/300x200.png?text=LED+Desk+Lamp",
      },
    ];

    let cart = [];

    const productContainer = document.getElementById("products");
    const cartCount = document.getElementById("cart-count");
    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");
    const cartSection = document.getElementById("cart-section");

    function renderProducts() {
      productContainer.innerHTML = "";
      products.forEach((product) => {
        const card = document.createElement("div");
        card.className = "rounded-2xl shadow-lg bg-white";
        card.innerHTML = `
          <img src="${product.image}" alt="${product.name}" class="rounded-t-2xl w-full" />
          <div class="p-4 space-y-3">
            <h3 class="text-xl font-bold">${product.name}</h3>
            <p class="text-gray-600">${product.description}</p>
            <p class="text-lg font-semibold">$${product.price}</p>
            <button onclick="addToCart(${product.id})" class="bg-blue-600 hover:bg-blue-700 text-white w-full px-4 py-2 rounded-lg">Add to Cart</button>
          </div>
        `;
        productContainer.appendChild(card);
      });
    }

    function addToCart(id) {
      const product = products.find((p) => p.id === id);
      cart.push(product);
      updateCart();
    }

    function removeFromCart(index) {
      cart.splice(index, 1);
      updateCart();
    }

    function updateCart() {
      cartCount.textContent = `${cart.length} items`;
      cartItems.innerHTML = "";
      let total = 0;
      cart.forEach((item, index) => {
        total += item.price;
        const li = document.createElement("li");
        li.className = "flex justify-between items-center border-b pb-2";
        li.innerHTML = `
          <span>${item.name}</span>
          <div class="flex gap-3 items-center">
            <span class="font-semibold">$${item.price}</span>
            <button onclick="removeFromCart(${index})" class="bg-red-600 hover:bg-red-700 text-white px-2 py-1 rounded">Remove</button>
          </div>
        `;
        cartItems.appendChild(li);
      });
      cartTotal.textContent = `Total: $${total.toFixed(2)}`;
      cartSection.classList.toggle("hidden", cart.length === 0);
    }

    document.getElementById("year").textContent = new Date().getFullYear();
    renderProducts();
  </script>
</body>
</html>
