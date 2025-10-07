const url = "https://fakestoreapi.com/products";
const contenu = document.getElementById("contenu");
const titleInput = document.getElementById("title");
const pricelInput = document.getElementById("price");
const descInput = document.getElementById("description");

const userForm = document.getElementById("productForm");
    let jsonData = [];

    
async function getData() {
      const data = await fetch(url);
      jsonData = await data.json();
      afficheProducts();
    }

   
async function afficheProducts() {
      contenu.innerHTML = "";
      jsonData.forEach(element => {
        let div = document.createElement("div");
        div.classList.add("product", "card");
        div.innerHTML = `
          <h2> ${element.title}</h2>
          <p>${element.description}</p>
          <img src="${element.image}">
           <h3> ${element.price}</h3>
          <br>
          <button onclick="buyProduct(${element.id})">buy</button>
          <button   id="fav${element.id}" onclick="favProduct(${element.id})">fav</button>
        `;
        contenu.appendChild(div);
      });
    }


async function addProduct(event) {
      event.preventDefault();
      const newProduct = {
        title: titleInput.value,
        price: pricelInput.value,
        description: descInput.value,
      };
      const data = await fetch(url, {
        method: "POST",
        body: JSON.stringify(newProduct),
        headers: {
          "Content-type": "application/json",
        },
      });
      const product = await data.json();
      jsonData.push(product);
     afficheProducts();
      productForm.reset();
    }

  productForm.addEventListener("submit", addProduct);


  
   var panier = [];
async function buyProduct(id) {
  var prod= jsonData.find((element) => element.id === id);
  let item = panier.find((elm) => elm.id === id);
  item ? item.quantite++ : panier.push({ ...prod, quantite: 1 });

  console.log(panier);
    updateCount();
}

function updateCount() {
    var total = panier.length
    document.getElementById("count").textContent = total;
}

   var favoris=[];
async function favProduct(id) {
  const product = jsonData.find(product => product.id === id);

     if (!product) {
        alert("Produit non trouvé !");
        return;
    }
    
    else {
   
        favoris.push({product});
        var btn = document.getElementById("fav" + id);
        btn.classList.add("fav-active");
    }
    updateFavoris();
}
function updateFavoris() {
    var total = favoris.length
    document.getElementById("fav").textContent = total;
}


onload = getData();