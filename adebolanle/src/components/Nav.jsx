import React, { useState } from 'react'
import Main from "./Main"
const Nav = () => {
let stylep = {
  color:"pink",
  backgroundColor: "red",
  fontSize: "20px"
}
    const clickBtn = () =>{
        console.log("ive been clicked")
    }

    const [darkMode, setDarkMode] = useState(false)


    const [userName, setuserName] = useState("")
    const [userEmail, setuserEmail] = useState("")



const [Products, setProducts] = useState([])
    const getProducts = () => {
      fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => setProducts(data))
    }
    const products =[
      {id:1,
      name:"shoes",


      }
    ]
  return (
    <div>
    <Main mystyle = {stylep} funct ={clickBtn} />

 {/* <div className={darkMode? "dark": "light"}>
  <h1>{darkMode ? "Dark Mode" : "Light Mode"}</h1>

    <p>{darkMode ? "You are currently using dark mode": "You are currently using light mode"}
            </p>
 <button onClick={() => setDarkMode(!darkMode)}>
 {darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}</button>

 </div> */}
<form onSubmit={(e)=>{
e.preventDefault();
<div><p>{userName}</p>
<p>{userEmail}</p></div>
}}>
<input onChange={(e)=>setuserName(e.target.value)} type="text" placeholder='Enter your name'/>
<input onChange={(e)=>setuserEmail(e.target.value)} type="email"placeholder='Enter your email'/>
<button type='submit'>Submit</button>

</form>


 <button onClick={getProducts}>get products</button>

 <div>
 {
  Products.map(product=> {
    return(
      <div>
    <h1>{product.id}</h1>
    <p>{product.description}</p>
    <p>{product.price}</p>
    <img src={product.image} alt={product.title} width="50"/>
      </div>
    )
  }
  )
 }
 
 </div>
        </div>
  )
}

export default Nav