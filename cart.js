

var cart=JSON.parse(localStorage.getItem('cart'))
drawui(cart)



  function createBox(item) {
  var $box = document.createElement("div");
  $box.className = "cart-box";
  var $name = createElement("h4", item.product.name);
  var $price = createElement("p", `price: ${item.product.price*item.qty} $`);
  var $qty = createElement("p", `qty: ${item.qty} `);
  var $btn = createElement("button", "delete");
  $btn.addEventListener("click",deleteFromCart(item))
  $box.append( $name,  $price,$qty, $btn);
  return $box;
}     

function deleteFromCart(ele){
    return function(){
        var newarr=cart.filter(item=>item.product.id != ele.product.id )
        cart=newarr
        localStorage.setItem('cart',JSON.stringify(newarr))
        drawui(newarr)
    }
}


function createElement(tag, content) {
  var $element = document.createElement(tag);
  $element.textContent = content;
  return $element;
}

function drawui(arrayOfProducts) {
  const $root = document.getElementById("cart-container");
  const $total=document.getElementById('total')
  $root.textContent = "";
  var sum=0
  for (let i = 0; i < arrayOfProducts.length; i++) {
    $root.append(createBox(arrayOfProducts[i]));
    sum=sum+(arrayOfProducts[i].product.price*arrayOfProducts[i].qty)
  }
$total.textContent=sum.toFixed(2)+"$"
}


