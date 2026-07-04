let products = [];

async function loadProducts(){

    let response = await fetch("https://fakestoreapi.com/products");

    products = await response.json();

}

loadProducts();

let output = document.getElementById("output");

// Product Titles
function productTitles(){

    output.innerHTML="<h2>Product Titles</h2>";

    products.forEach(product=>{

        output.innerHTML+=`${product.title}<br>`;

    });

}

// Product Prices
function productPrices(){

    output.innerHTML="<h2>Product Prices</h2>";

    products.forEach(product=>{

        output.innerHTML+=`₹${product.price}<br>`;

    });

}

// Price Greater Than 100
function priceGreater(){

    output.innerHTML="<h2>Products Price > ₹100</h2>";

    let expensive = products.filter(product=>product.price>100);

    expensive.forEach(product=>{

        output.innerHTML+=`
        <b>${product.title}</b><br>
        ₹${product.price}<br><br>
        `;

    });

}

// Total Products
function totalProducts(){

    output.innerHTML=`
    <h2>Total Products</h2>

    ${products.length}
    `;

}

// Categories
function categories(){

    output.innerHTML="<h2>Categories</h2>";

    let uniqueCategories=[...new Set(products.map(product=>product.category))];

    uniqueCategories.forEach(category=>{

        output.innerHTML+=`${category}<br>`;

    });

}