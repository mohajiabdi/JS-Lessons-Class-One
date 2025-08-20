const btn = document.getElementById("btn");
const div1 = document.createElement("div");
const body = document.getElementById("body");
const p = document.createElement("p");
const btn1 = document.getElementById("btn1");

let names = "Ali ahmed";
body.appendChild(div1);
// div1.appendChild(p);

p.textContent =
  "Lorem ipsum dolor sit amet consectetur adipisicing elit. Est enim quo illo similique iste consequatur corporis quia voluptates, voluptatum maiores distinctio repudiandae voluptate, ab aliquid fuga? Voluptatem possimus molestiae quidem!";

// event listner  click, mouseover, change

let chosen = false;
btn.addEventListener("click", function () {
  if (chosen == true) {
    if (div1.contains(p)) {
      div1.removeChild(p);
    }
  } else {
    div1.appendChild(p);
  }
  chosen = !chosen;
});

let isGreen = false;
btn1.addEventListener("click", function () {
  if (isGreen) {
    btn1.textContent = "Green Btn";
    p.className = "green-text";
  } else {
    btn1.textContent = "Blue Btn";
    p.className = "blue-text";
  }
  isGreen = !isGreen;
});
