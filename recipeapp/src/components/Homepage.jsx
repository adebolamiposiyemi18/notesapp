import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';

const Homepage = () => {

  const [meals, setMeals] = useState([])
  const [dataIsLoaded, setDataIsLoaded] = useState(false);
  const [search, setSearch] = useState("")
  const [categories, setCategories] = useState("")


  const [favorites, setFavorites] = useState(
JSON.parse(localStorage.getItem("favorites")) || []
)
const [showFavorites, setShowFavorites] = useState(false)
const [showQuickRecipes, setShowQuickRecipes] = useState(false)
const [showMealOfDay, setShowMealOfDay] = useState(false)
 const quickRecipes = [
    "Akara and Bread",
    "Yam and Egg Sauce",
    "Gizdodo"
];

const [dailyMeal, setDailyMeal] = useState(null)

const toggleFavorite = (meal) => {
    let updatedFavorites;

    const alreadySaved = favorites.find(item => item.id === meal.id);

    if (alreadySaved) {
        updatedFavorites = favorites.filter(item => item.id !== meal.id);
    } else {
        updatedFavorites = [...favorites, meal];
    }

    setFavorites(updatedFavorites);
    localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
}

const getMealOfDay = () => {
    const today = new Date().toDateString();

    const savedDay = localStorage.getItem("mealDay");
    const savedMeal = localStorage.getItem("dailyMeal");

    if (savedDay === today && savedMeal) {
        return JSON.parse(savedMeal);
    }

    if (meals.length === 0) {
        return null;
    }

    const randomIndex = Math.floor(Math.random() * meals.length);
    const selectedMeal = meals[randomIndex];

    localStorage.setItem("mealDay", today);
    localStorage.setItem("dailyMeal", JSON.stringify(selectedMeal));

    return selectedMeal;
}

  const sendRequest = () => {

    setDataIsLoaded(true)

    fetch("https://6b01c4581c637a569e535b87.mockapi.io/api/v1/nigerianmeals")
        .then((response) => response.json())
        .then((data) => {
   setMeals(data);

    localStorage.setItem("meals",JSON.stringify(data))
        })
        .finally(() => { setDataIsLoaded(false);
  });

};

useEffect(() => {
    localStorage.removeItem("meals")

  const savedMeals = JSON.parse(localStorage.getItem("meals"));

  if (savedMeals) {
        setMeals(savedMeals);
    } else {
        sendRequest();
    }

}, [])
let mealsToShow = meals;

if (showFavorites) {
    mealsToShow = favorites;
}
if (showQuickRecipes) {
    mealsToShow = meals.filter(meal =>
        quickRecipes.includes(meal.name)
    );
}

if (showMealOfDay) {
    mealsToShow = dailyMeal ? [dailyMeal] : [];
}

const filteredMeals = mealsToShow.filter(meal => {
    return (
        meal.name.toLowerCase().includes(search.toLowerCase()) &&
        (categories === "" || meal.category === categories)
    );
});
  return(
   <div> 

    <header className="header">
         
 <h4>Naija Recipe Library</h4>
 <p>Your collection of Nigerian meals.</p>

<nav className="headerButtons">

    <button onClick={() => {
        setShowFavorites(true);
        setShowQuickRecipes(false);
        setShowMealOfDay(false);
    }}>
        Favorites
    </button>

    <button onClick={() => {
        setDailyMeal(getMealOfDay());
        setShowMealOfDay(true);
        setShowFavorites(false);
        setShowQuickRecipes(false);
    }}>
        Meal of the Day
    </button>

    <button onClick={() => {
        setShowQuickRecipes(true);
        setShowFavorites(false);
        setShowMealOfDay(false);
    }}>
        Quick Recipes
    </button>


    <button onClick={() => {
        setShowFavorites(false);
        setShowQuickRecipes(false);
        setShowMealOfDay(false);
    }}>
        All Meals
    </button>
</nav>


  <input type="text"
placeholder="Search for a recipe..." value={search}
     onChange={event => setSearch(event.target.value)} />

    
</header>


   <section className="welcome">
    <h2>Welcome to the Recipe Library</h2>
         <p>Explore and discover delicious Nigerian meals.</p>
     </section>

     <section className="categories">
  <h2>Explore Categories</h2>

 <div className="categoryButtons">
  {
     meals.map((meal, index) => (
         meals.findIndex(item =>
       item.category === meal.category  ) === index && (
 <button  key={meal.id} onClick={() => setCategories(meal.category)}
    className={  categories === meal.category ? "active" : ""
        }
     >
     {meal.category}
        </button>
        
    )
    
 ))}
 
 </div>

  {categories !== "" && (
    <button
    className="clearCategory"
     onClick={() => setCategories("")}
     > Clear Category
         </button>
      )}
 </section>

{ dataIsLoaded ? <p> Loading meals..</p> : null}
{/* <div>
    {
meals.map((meal,index)=>{
    return(
<div key={index} className='divs'>
<p>{meal.name}</p>
<img src={meal.image}  width={100}  alt={meal.name}/>
<p>{meal.description}</p>
</div>
    )
})


    }
</div> */}
<section className="collection">
                <h2>The Recipe Collection</h2>

    <div className="bookShelf">
    {filteredMeals.map(meal => (
    <div className="book" key={meal.id}>

 <Link to={"/meal/" + meal.id}>
     <img
 src={meal.image}
 alt={meal.name} />
  </Link>
  <button onClick={() => toggleFavorite(meal)}>
        {favorites.find(item => item.id === meal.id) ? "❤️" : "♡"}
      </button>

  <div className="bookDetails">
    <p>{meal.category}</p>
    <h3>{meal.name}</h3>

   <Link to={"/meal/" + meal.id}>
     View Recipe
 </Link>
 </div>

  </div>
  ))}

        {filteredMeals.length === 0 && (
      <p>No meals found.</p>
      )}
      </div>
</section>

</div>
  )
  
}


export default Homepage