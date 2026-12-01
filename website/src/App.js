import logo from './logo.svg';
import './App.css';
import Header from "./components/Header"
import { useState,useEffect, useEffectEvent } from 'react';


function App() {

  const [products, setProducts] = useState([])

const [selectedProduct, setSelectedProduct] = useState(null)

const [selectedCategory, setSelectedCategory] = useState("")
  
  const getProducts = () =>{
     fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => setProducts(data))
  }
  console.log({products})

  useEffect(() =>{
    getProducts()
  } , [])



  const showProduct = (product)=>{
    setSelectedProduct(product)
  }
  const closeDetails = ()=>{
  setSelectedProduct(null)
  }
const [cart, setCart] = useState([])

const cartCount = cart.reduce((total, product) => {
    return total + product.quantity;
}, 0);
const addToCart = (product) => {

    const alreadyExists = cart.some((item) =>{
        return item.id === product.id;
    });

 if (alreadyExists) {
setCart(cart.map((item)=> {

 if (item.id === product.id) {
  return {...item,
  quantity: item.quantity + 1
 };  
}
 return item;

  }));

} else {
setCart([...cart, { ...product,quantity: 1
}]);
 }
}

const [searchItem, setSearchItem] = useState("")

const filterProducts = products.filter((product)=>{
  return product.title.toLowerCase().includes(searchItem.toLowerCase())
})
  return (
    <div>

<Header cartCount={cartCount} searchItem={searchItem} setSearchItem={setSearchItem}/>

<section className='products'>
{filterProducts.map((product)=> {
    return(
      <div className='product' key={product.id} onClick={()=>{showProduct(product)}}>
    <h3>{product.title}</h3>
    <h4>${product.price}</h4>
    <img src={product.image} alt={product.title} width="100" height="100"/>
    <button className='addToCart' onClick={(event) => {
    event.stopPropagation();
    addToCart(product);}}>Add to Cart</button>
      </div>
    )
  }
  )
 }
</section>

{
  selectedProduct !== null && (
    <div className='details'>
  <button onClick={closeDetails}>X</button>
  <img src={selectedProduct.image} alt={selectedProduct.title} />
   <h3>{selectedProduct.title}</h3>
   <h4>${selectedProduct.price}</h4>
   <p>{selectedProduct.description}</p>

    </div>
  )
}
<div className='cart'>
<h2>My Cart ({cart.length})</h2>

{
  cart.map((product,index) =>{
    return(
<div key={index}>
  <h3>{product.title}</h3>
  <p>${product.price}</p>
  <img src={product.image} alt={product.title} />
  <p>Quantity: {product.quantity}</p>
 <p> Subtotal: ${(product.price * product.quantity).toFixed(2)}</p>
 


  </div>
    )
  


  })
}
</div>

    </div>
  );
}

export default App;
