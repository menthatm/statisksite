let productId = new URLSearchParams(window.location.search).get("id");
let productContainer = document.querySelector(".produkt_container");

fetch(`https://kea-alt-del.dk/t7/api/products/${productId}`)
  .then((response) => response.json())
  .then((product) => showProduct(product));
function showProduct(product) {
  productContainer.innerHTML = ` 

       

        <div>
            <img src="https://kea-alt-del.dk/t7/images/webp/640/${product.id}.webp" alt="">
</div>
<div>
            <h2>${product.productdisplayname}</h2>
            <p>${product.brandname}</p>
       
               
            <p> ${product.price} Kr</p>
        <p class="nypris ${product.discount && "isOnSale"}">Now ${Math.floor(product.price - (product.price * product.discount) / 100)}kr.</p>
         <div class="discount ${product.discount && "isOnSale"}">
            <p>${product.discount} %</p>
            </div>
            <div class ="soldout ${product.soldout && "isSoldOut"}">
            <p>Sold out</p> 
            </div>

     
</div>
             
        
         `;
}
