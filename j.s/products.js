

var products = ["item 1", "item 2", "item 3"];
var prices = [100, 200, 300];



function displayProducts() {
    console.clear();

    if (products.length === 0) {
        alert("No Products!");
    } else {
        products.forEach(function (product, i) {
            console.log((i + 1) + " => " + product + " : " + prices[i]);
        });
    }
}





function addProduct() {
    var productName = prompt("Enter Product Name");
    var productPrice = +prompt("Enter Product Price");

    products.push(productName);
    prices.push(productPrice);

    displayProducts();
}




function deleteProduct() {
    var productIndex = +prompt("Enter Product Number");

    products.splice(productIndex - 1, 1);
    prices.splice(productIndex - 1, 1);

    displayProducts();
}





function updateProduct() {
    var productIndex = +prompt("Enter Product Number");
    var newName = prompt("Enter New Product Name");
    var newPrice = +prompt("Enter New Product Price");

    products.splice(productIndex - 1, 1, newName);
    prices.splice(productIndex - 1, 1, newPrice);

    displayProducts();
}

