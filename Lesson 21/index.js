document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("productForm");
  const container = document.getElementById("productContainer");
  const container1 = document.getElementById("productContainer1");
  const themeToggle = document.getElementById("themeToggle");
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");

  // anonymous function
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const titleInput = document.getElementById("title");
    const title = titleInput.value;
    const image = document.getElementById("image").value;
    const description = document.getElementById("description").value;
    const price = Number(document.getElementById("price").value);

    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
    <img src="${image}" alt="${title}"> 
    <div class="card-content">
    <h3>${title}</h3>
    <p>${description}</p>
    <p class="price">${price.toLocaleString()}$</p>
    <button class="buy-btn">Buy Now</button>
    </div> 
  `;

    card.querySelector(".buy-btn").addEventListener("click", function () {
      showOderForm(title, price);
    });

    container.appendChild(card);

    form.reset();
    titleInput.focus();
  });

  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    themeToggle.textContent = document.body.classList.contains("dark-mode")
      ? "☀️"
      : "🌙";
  });

  hamburger.addEventListener("click", function () {
    show();
  });

  function show() {
    navLinks.classList.toggle("show");
  }

  function showOderForm(productName, price) {
    const overlay = document.createElement("div");
    overlay.className = "overlay";
    overlay.innerHTML = `
  <div class="modal">
      <h3>Order: ${productName}</h3>
      <form action="" id="orderForm">
        <input type="text" id="buyerName" placeholder="Your Name" required />
        <input type="number" id="quantity" placeholder="How many" required />
        <input type="date" id="deliveryDate" required />
        <button type="submit">Confirm Purchase</button>
        <button type="button" id="cancelBtn">Cancel</button>
      </form>
    </div>
  `;

    document.body.appendChild(overlay);

    overlay.querySelector("#cancelBtn").addEventListener("click", function () {
      overlay.remove();
    });

    overlay
      .querySelector("#orderForm")
      .addEventListener("submit", function (e) {
        e.preventDefault();
        const buyerName = document.getElementById("buyerName").value;
        const quantity = Number(document.getElementById("quantity").value);
        const deliveryDate = document.getElementById("deliveryDate").value;

        const namePattern = /^[A-Za-z\s]+$/;

        if (!namePattern.test(buyerName)) {
          alert("Full nam has to contain letters and Space only");
          return;
        }
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const selectedDate = new Date(deliveryDate);

        if (selectedDate < today) {
          alert("The delivery has to be today or the future!");
          return;
        }

        const totalCost = price * quantity;

        alert(
          `Thank You ${buyerName}\nYou bought ${productName}.\nTotal: ${totalCost}\nYour Product Will be Delivered in ${deliveryDate}`
        );
        overlay.remove();
      });
  }

  // Fetch products from Fake Store API
  async function fetchProducts() {
    const url = "https://fakestoreapi.com/products";

    const response = await fetch(url); //promise // metadata
    if (!response.ok) throw new Error("Network response was not ok");

    const data = await response.json(); /// array object
    displayProducts(data);

    console.log(data);
  }

  fetchProducts();

  function displayProducts(products) {
    products.forEach((product) => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
      <img src="${product.image}" alt="${product.title}">
      <div class="card-content">
        <h3>${product.title}</h3>
        <p class="description">${product.description}</p>
        <p class="price">${product.price.toLocaleString()}$</p>
        <button class="buy-btn">Buy Now</button>
    </div> `;
      container1.appendChild(card);
    });
  }
});
