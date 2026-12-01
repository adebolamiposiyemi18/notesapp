import React, { useEffect, useState } from 'react'
import { Link, useParams} from 'react-router-dom'
import "./Meals.css"

const Meals = () => {

  const {id} = useParams()


  const [meal, setMeal] = useState([])

   useEffect(() =>{
 fetch("https://6b01c4581c637a569e535b87.mockapi.io/api/v1/nigerianmeals/" + id)
        .then((response) => response.json())
        .then((data) => {
          console.log("Meal received:", data);
   setMeal(data);
   

        })
   .catch(error => console.log(error));
   } , [id])
if (meal === null) {
    return <h2>Loading recipe...</h2>;
}

if (!meal.recipe) {
    return <h2>Recipe information not found.</h2>;
}

  return (
    <div className="recipePage">

<Link to="/" className="backLink">
Back to Library
</Link>


 <div className="recipeHeader">
 <img src={meal.image} alt={meal.name} />

     <div className="recipeInfo">
 <p className="recipeCategory">{meal.category}</p>

     <h1>{meal.name}</h1>

   <p>{meal.description}</p>
      </div>

     </div>
   <div className="recipeContent">

   <div className="ingredients">
<h2>Ingredients</h2>

      <ul>
   {meal.recipe.ingredients.map((ingredient, index) => (
      <li key={index}>{ingredient}</li>
     ))}
       </ul>
   </div>

  <div className="instructions">
    <h2>Preparation Instructions</h2>

    <ol>
   {meal.recipe.instructions.map((step, index) => (
        <li key={index}>{step}</li>
           ))}
     </ol>
     </div>

</div>

    </div>
  )
}

export default Meals