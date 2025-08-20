const heading = document.getElementById("heading");
const myParaghraph = document.getElementById("my-paragraph");
const body = document.getElementById("body");
const btn = document.getElementById("btn");

heading.style.color = "blue";
heading.style.fontSize = "5rem";

myParaghraph.style.margin = "50px 100px";

const div1 = document.createElement("div");
body.appendChild(div1);

const ul = document.createElement("ul");
div1.appendChild("ul");

let lists = ["red", "green", "Yellow", "Gold", "Orange"];
for (let list of lists) {
  const li = document.createElement("li");
  li.textContent = list;
  ul.appendChild(li);
}
