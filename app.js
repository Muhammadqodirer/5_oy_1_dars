// HTML element selections
const elCardTemplate = document.getElementById("cardtemplate");
const elContainer = document.getElementById("container");
const elLoading = document.getElementById("loading");
const elError = document.getElementById("error");

// Fetch API
fetch("https://json-api.uz/api/project/fn43/cars")
  .then((res) => res.json())
  .then((res) => uiChanger(res.data))
  .catch(() => {
    console.warn("Xatolik: iltimos kodni qayta tekshirib chiqing!");
    elError.classList.remove("hidden");
  })
  .finally(() => {
    elLoading.remove();
  });

// UI renderer
function uiChanger(items) {
  items.forEach((item) => {
    const clone = elCardTemplate.content.cloneNode(true);

    const title = clone.querySelector("h2");
    const price = clone.querySelector("h4");
    const description = clone.querySelector("p");
    const button = clone.querySelector("button");

    title.textContent = item.name;
    price.textContent = item.price;
    description.textContent = item.description;
    button.textContent = item.brand;

    elContainer.appendChild(clone);
  });
}
