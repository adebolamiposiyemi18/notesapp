import React from 'react'

const Header = ({cartCount,searchItem, setSearchItem}) => {


  return (
    <div className='header'>
 <section className='headerTop'>
    < h2 className="logo">Ade's Store</h2>
    
    <nav>
    <a href="#home">Home</a>
     <a href="#products">Products</a>
     <a href="#cart">My Cart({cartCount})</a>
     <a href="#categories">Categories</a>
  </nav>
 </section>

            

    <div className="search">
    <input value={searchItem} onChange={(event)=>{setSearchItem(event.target.value)}}
    type="text" placeholder="Search products..." />
  </div>
  <div className='cont'>
    <div className='transDiv'>
   <p>Affortable goods</p>
   <p>Quality products</p>
   <p>Quick delivery</p>
</div>
  </div>
    </div>
  )
}

export default Header