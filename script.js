

const productsDiv = document.getElementById("products");
const cartUl = document.getElementById("cart");
const buttons = productsDiv.querySelectorAll("button");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function renderCard() {
    cartUl.innerHTML = "";

    let total = 0;

    cart.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = `${item.name} - ${item.price} so'm`;
        cartUl.appendChild(li);
    });
}

renderCard()


buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const productDiv = btn.parentElement;
        const name = productDiv.querySelector("p").textContent;
        const price = productDiv.querySelector("span").textContent;

        const product = {
            name: name,
            price: price
        }

        cart.push(product)

        localStorage.setItem("cart", JSON.stringify(cart))

        renderCard();
    })
})

const products = document.getElementById("products");

let speed = 1; // tezlik

function autoSlide() {
    products.scrollLeft += speed;

    if (products.scrollLeft >= products.scrollWidth - products.clientWidth) {
        products.scrollLeft = 0; // boshiga qaytadi
    }
}

setInterval(autoSlide, 10);