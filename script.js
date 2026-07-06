let products = JSON.parse(localStorage.getItem("products")) || [];
let editIndex = -1;

const form = document.getElementById("productForm");
const container = document.getElementById("productContainer");

function displayProducts() {
    container.innerHTML = "";

    products.forEach((product, index) => {
        container.innerHTML += `
        <div class="product-card">
            <img src="${product.image}" width="100%">
            <h3>${product.name}</h3>
            <p>₹ ${product.price}</p>

            <button class="edit-btn" onclick="editProduct(${index})">Edit</button>
            <button class="delete-btn" onclick="deleteProduct(${index})">Delete</button>
        </div>
        `;
    });
}

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const price = document.getElementById("price").value;
    const image = document.getElementById("image").value;

    const product = { name, price, image };

    if (editIndex === -1) {
        products.push(product);
    } else {
        products[editIndex] = product;
        editIndex = -1;
    }

    localStorage.setItem("products", JSON.stringify(products));

    form.reset();
    displayProducts();
});

function deleteProduct(index) {
    products.splice(index, 1);
    localStorage.setItem("products", JSON.stringify(products));
    displayProducts();
}

function editProduct(index) {
    const product = products[index];

    document.getElementById("name").value = product.name;
    document.getElementById("price").value = product.price;
    document.getElementById("image").value = product.image;

    editIndex = index;
}

displayProducts();