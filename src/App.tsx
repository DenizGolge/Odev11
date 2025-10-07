import { useEffect, useState } from "react";
import RecipeCard from "./components/RecipeCard";

const API_URL = "https://www.themealdb.com/api/json/v1/1/search.php?s=";

type Meal = {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strCategory: string;
  strArea: string;
}


const ChefHatIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" viewBox="0 0 20 20" fill="currentColor">
        <path d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1z" />
        <path fillRule="evenodd" d="M.172 7.172a.5.5 0 01.656-.22l1.415.566a.5.5 0 00.556-.22L4.24 5.292a.5.5 0 01.447-.292h10.626a.5.5 0 01.447.292l1.443 2.006a.5.5 0 00.556.22l1.415-.566a.5.5 0 01.656.22l.5.5a.5.5 0 010 .708l-2.122 2.121a.5.5 0 01-.707 0l-.88-.879a.5.5 0 00-.707 0l-1.06 1.061a.5.5 0 01-.708 0l-1.06-1.06a.5.5 0 00-.707 0l-1.061 1.06a.5.5 0 01-.707 0l-1.06-1.061a.5.5 0 00-.708 0l-.88.879a.5.5 0 01-.707 0L.172 8.38a.5.5 0 010-.707l.5-.5zM10 18a8 8 0 100-16 8 8 0 000 16zM5 12a1 1 0 100 2h10a1 1 0 100-2H5z" clipRule="evenodd" />
    </svg>
);


const App = () => {


  const [meals, setMeals] = useState<Meal[]>([])

  
  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((json) => setMeals(json.meals))

   
  }, []) ;

  return (
    <div className="bg-orange-50 min-h-screen font-sans">
      <header className="p-6 bg-white shadow-md">
        <div className="container mx-auto flex items-center gap-4">
            <div className="bg-orange-500 p-2 rounded-lg">
                <ChefHatIcon />
            </div>
            <div>
                 <h1 className="text-3xl font-bold text-gray-800">RecipeHub</h1>
                 <p className="text-gray-500">Discover delicious recipes from around the world</p>
            </div>
        </div>
      </header>

      <div className="p-4 sm:p-6 lg:p-8">

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {meals.map((meal) => (
                <RecipeCard
                  key={meal.idMeal}
                  name={meal.strMeal}
                  image={meal.strMealThumb}
                  category={meal.strCategory}
                  area={meal.strArea}
                />
              ))}
            </div>
        </div>

      </div>
        
    
  );
}


export default App;