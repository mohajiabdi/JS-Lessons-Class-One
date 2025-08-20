//       /^[A-Za-z]+$/

const section = document.getElementById("section");
const form = document.getElementById("form");
const fullName = document.getElementById("username");
const info = document.getElementById("info");
const show = document.createElement("div");
document.body.appendChild(show);
show.className = "show";

// click mouseover mouseout
section.addEventListener("mouseover", function () {
  section.className = "yellow";
});

section.addEventListener("mouseout", function () {
  section.className = "green";
});

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const namePattern = /^[A-Za-z]+$/;
  const fullNameTrim = fullName.value.trim();

  if (!namePattern.test(fullNameTrim)) {
    alert("Fullname has to contain only letters (A-Z or a-z)");
    fullName.focus();
    return;
  }
  const entry = document.createElement("div");
  entry.innerHTML = `<h1 class="h1">${fullName.value}</h1> <br> <p>${info.value} <br><br><br></p>`;

  show.appendChild(entry);

  fullName.value = "";
  info.value = "";

  fullName.focus();
});
