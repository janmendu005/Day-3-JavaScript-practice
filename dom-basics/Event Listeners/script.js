const btn =
  document.getElementById("btn");

btn.addEventListener("click", () => {
  alert("Button Clicked");
});


const title =
  document.getElementById("title");

title.addEventListener(
  "mouseover",
  () => {
   title.textContent =
      "You Hovered!";
  }
);


const input =
  document.getElementById(
    "nameInput"
  );

input.addEventListener(
  "input",
  () => {
    console.log(input.value);
  }
);