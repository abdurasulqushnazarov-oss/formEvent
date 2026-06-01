const birQosh = document.querySelector(".plus-btn");
const birAyir = document.querySelector(".minus-btn");
const number = document.querySelector(".counter");

let count = 0;
birQosh.addEventListener("click", () => {
  count += 1;
  number.textContent = count;
});

birAyir.addEventListener("click", () => {
  count += -1;
  number.textContent = count;
});
