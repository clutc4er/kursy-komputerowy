const checkbox = document.getElementById("dark-mode");

checkbox.addEventListener("change", function () {
  document.body.classList.toggle("dark-mode", checkbox.checked);
  const text = document.getElementById("dark");
  text.textContent = checkbox.checked ? "dark mode" : "light mode";
});

function strona1() {
  window.open("https://www.youtube.com/");
}
function strona2() {
  window.open("https://www.w3schools.com");
}
function strona3() {
  window.open("https://chatgpt.com/");
}

let a = document.getElementById("1");
a.addEventListener("click", strona1);

let b = document.getElementById("2");
b.addEventListener("click", strona2);

let c = document.getElementById("3");
c.addEventListener("click", strona3);
