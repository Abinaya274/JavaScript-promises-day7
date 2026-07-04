let products = [
{
    name:"Laptop",
    price:50000
},
{
    name:"Mouse",
    price:500
},
{
    name:"Keyboard",
    price:1500
}
];

let output = document.getElementById("output");

// Print Product Names
function showProducts(){

    output.innerHTML="<h2>Product Names</h2>";

    for(let i=0;i<products.length;i++){

        output.innerHTML+=`
        <div class="product">
            ${products[i].name}
        </div>
        `;
    }

}

// Total Bill
function totalBill(){

    let total=0;

    for(let i=0;i<products.length;i++){

        total+=products[i].price;

    }

    output.innerHTML=`
    <h2>Total Bill</h2>

    <div class="product">
        Total Amount = ₹${total}
    </div>
    `;

}

// Search Product
function searchProduct(){

    output.innerHTML="<h2>Search Result</h2>";

    let found=false;

    for(let i=0;i<products.length;i++){

        if(products[i].name==="Mouse"){

            found=true;

            output.innerHTML+=`
            <div class="product">
                <b>Product:</b> ${products[i].name}<br>
                <b>Price:</b> ₹${products[i].price}
            </div>
            `;
        }

    }

    if(!found){

        output.innerHTML+="Product Not Found";

    }

}

// Apply 10% Discount
function applyDiscount(){

    output.innerHTML="<h2>Products After 10% Discount</h2>";

    for(let i=0;i<products.length;i++){

        let discountPrice = products[i].price - (products[i].price * 10 / 100);

        output.innerHTML+=`
        <div class="product">
            <b>${products[i].name}</b><br>
            Original Price : ₹${products[i].price}<br>
            Discount Price : ₹${discountPrice}
        </div>
        `;
    }

}

// Final Bill After Discount
function finalBill(){

    let total=0;

    for(let i=0;i<products.length;i++){

        total+=products[i].price;

    }

    let discount = total * 10 / 100;
    let finalAmount = total - discount;

    output.innerHTML=`
    <h2>Final Bill</h2>

    <div class="product">
        Total Bill : ₹${total}<br><br>
        Discount (10%) : ₹${discount}<br><br>
        <b>Final Bill : ₹${finalAmount}</b>
    </div>
    `;

}