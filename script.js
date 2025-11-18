drawui(products);
createSelectOptions(products);

var cart = JSON.parse(localStorage.getItem("cart")) || [];


var $form = document.querySelector("form");
$form.addEventListener("submit", handleSearch);

function handleSearch(event) {
  event.preventDefault();
  var search = {
    name: $form.searchTitle.value,
    category: $form.searchCategory.value,
  };
  var filterdArr = filterProdsByCategory(
    filterProdsByName(products, search.name),
    search.category
  );
  drawui(filterdArr);
}

function filterProdsByName(arrayOfProds, name) {
  var newArr = [];
  for (let i = 0; i < arrayOfProds.length; i++) {
    if (arrayOfProds[i].name.toLowerCase().includes(name.toLowerCase())) {
      newArr.push(arrayOfProds[i]);
    }
  }
  return newArr;
}

function filterProdsByCategory(arrayOfProds, category) {
  var newArr = [];
  for (let i = 0; i < arrayOfProds.length; i++) {
    if (category == "all") {
      newArr.push(arrayOfProds[i]);
    } else if (arrayOfProds[i].category == category) {
      newArr.push(arrayOfProds[i]);
    }
  }
  return newArr;
}

function createOption(category) {
  var $option = document.createElement("option");
  $option.value = category;
  $option.textContent = category;
  return $option;
}

function createSelectOptions(arr) {
  var $select = document.querySelector("select");
  var arrayOfCategories = getCategoriesFromProducts(arr);
  for (let i = 0; i < arrayOfCategories.length; i++) {
    $select.append(createOption(arrayOfCategories[i]));
  }
}

function getCategoriesFromProducts(products) {
  return [...new Set(products.map((ele) => ele.category))];
}

function drawui(arrayOfProducts) {
  const $root = document.getElementById("root");
  $root.textContent = "";
  for (let i = 0; i < arrayOfProducts.length; i++) {
    $root.append(createBox(arrayOfProducts[i]));
  }
}

function createBox(product) {
  var $box = document.createElement("div");
  $box.className = "box";
  var $icon = createElement("h2", product.icon);
  var $name = createElement("h4", product.name);
  var $category = createElement("h5", `category : ${product.category}`);
  var $price = createElement("p", `price: ${product.price} $`);
  var $btn = createElement("button", "add to cart");
  $btn.addEventListener("click", handleAddToCart(product));
  $box.append($icon, $name, $category, $price, $btn);
  return $box;
}

function handleAddToCart(product) {
  return function () {
    var test = false;
    for (let i = 0; i < cart.length; i++) {
      if (cart[i].product.id == product.id) {
        test = true;
        cart[i].qty = cart[i].qty + 1;
      }
    }
    if (!test) {
      cart.push({ product: product, qty: 1 });
    }
    alert('added to cart')
    localStorage.setItem('cart',JSON.stringify(cart))
  };
}

function createElement(tag, content) {
  var $element = document.createElement(tag);
  $element.textContent = content;
  return $element;
}
