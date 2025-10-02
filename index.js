console.log("hej");
const categoryListContainer = document.querySelector(".category_list_container");
productUrl = "https://kea-alt-del.dk/t7/api/categories";
getData();
function getData() {
  console.log("getData ....");
  fetch(productUrl).then((res) => res.json().then((data) => showCategories(data)));
}
function showCategories(categories) {
  console.log("categories", categories);

  categories.forEach((category) => {
    console.log("KATEGORI", category.category);
    categoryListContainer.innerHTML += `<a href=/produktliste.html?category=${category.category}><h1>${category.category}</h1></a>`;
  });
}

/*
console sangliste = document.querySelector("#sangliste");
function hentData() {
  console.log("hentData");
  fetch("https://kea-alt-del.dk/t7/api/categories")
    .then((res) => res.json())
    .then(visSange);
}

function visSange(data) {
console.log("visSange");

const alleSange =data.sange;
let arrayMedSange = alleSange.map((sang)=>)

`<article class="sang_card>
<h3>${sang.titel}</h3>
</article>
`
};
console.log{"arrayMedSange", arrayMedSange};

sangliste.innerHTML = arrayMedSange.join ("");
}
hentData();
*/
