console.log("hej fra produktliste");
const categoryListContainer = document.querySelector(".category_list_container");
const urlParams = new URLSearchParams(window.location.search);
const category = urlParams.get("category");
productUrl = `https://kea-alt-del.dk/t7/api/products?category=${category}`;
getData();
function getData() {
  console.log("getData ....");
  fetch(productUrl).then((res) => res.json().then((data) => showProducts(data)));
}
function showProducts(products) {
  console.log("products", products);
  categoryListContainer.innerHTML = "";
  products.forEach((product) => {
    console.log("KATEGORI", product.category);

    categoryListContainer.innerHTML += `        <div>

            <h2>${product.productdisplayname}</h2>
            <img src="https://kea-alt-del.dk/t7/images/webp/640/${product.id}.webp" alt="">
            <p>${product.brandname}</p>
            <div>
            <p> ${product.price} Kr</p>
        <p class="nypris ${product.discount && "isOnSale"}">Now ${Math.floor(product.price - (product.price * product.discount) / 100)}kr.</p>
</div>
              <div class="discount ${product.discount && "isOnSale"}">
            <p>${product.discount} %</p>
            </div>
            <div class ="soldout ${product.soldout && "isSoldOut"}">
            <p>Sold out</p> 
            </div>

            
            <a href="produkt.html?id=${product.id}">read more</a>
        </div>`;
  });
}

//categoryListContainer.innerHTML += `<h1>${product.category} ${product.productdisplayname}</h1><img src="https://kea-alt-del.dk/t7/images/webp/640/${product.id}.webp" alt="">`;
