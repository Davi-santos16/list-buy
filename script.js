const input = document.querySelector("input");
const ul = document.querySelector("ul");
const button = document.querySelector("button");
const form = document.querySelector("form");
const trash = document.querySelector(".btn-remove");

input.addEventListener("input", () => {
  // console.log(input.value);
});

form.onsubmit = (e) => {
  e.preventDefault();

  const buy = input.value;

  if (buy == "") {
    return;
  }

  const li = document.createElement("li");
  const checkbox = document.createElement("input");
  const span = document.createElement("span");
  const button = document.createElement("button");
  const img = document.createElement("img");

  
  checkbox.type = "checkbox";
  span.textContent = buy;
  button.classList.add("btn-remove");
  button.append(img);

  li.append(checkbox, span, button);
  ul.prepend(li);

  input.value = "";
};
