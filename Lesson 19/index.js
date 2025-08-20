const form = document.getElementById("productForm");
const container = document.getElementById("productContainer");
const themeToggle = document.getElementById("themeToggle");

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
