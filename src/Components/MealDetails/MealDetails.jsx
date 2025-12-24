import { useLocation } from "react-router-dom";
import { useState } from "react";




export default function MealDetails() {
  const { state } = useLocation();
  let meal = state.meal;
  
  const [index, setIndex] = useState([1, 2, 3, 4, 5, 6, 7]);


  return (
    <>
      <h1 className="font-main text-4xl mb-10">{meal.strMeal}</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6 p-3">
        <div className=" flex flex-col gap-3">
          <img
            src={meal.strMealThumb}
            alt={meal.strMeal}
            className="w-full rounded-xl shadow-lg"
          />
         <div className="flex gap-9 mt-5 justify-center">
             <a href={meal.strYoutube} target="_blank" className="py-2 px-4 rounded-lg bg-red-600 text-white ">
          <i className="fa-brands fa-youtube me-1"></i>
          YouTube
          </a>
             <a href={meal.strSource} target="_blank" className="py-2 px-4 rounded-lg bg-[#21BA75] text-white ">
          <i className="fa-solid fa-globe me-1"></i>
          Source
          </a>
         </div>
        </div>

        <div>
          <p>
            {meal.strInstructions
              ? meal.strInstructions
              : "No instructions available."}
          </p>
        </div>

        <div className="px-4">
          <div className="innner bg-white p-4 rounded-2xl">
            <h4 className="font-semibold text-3xl relative after:block after:w-full after:h-1 after:bg-gray-300 after:mt-2 mb-3">
              Ingredients
            </h4>
            <div className="flex flex-col">
              {index.map((i) => {
                const ingredient = meal[`strIngredient${i}`];
                const measure = meal[`strMeasure${i}`];
                return (
                  <div
                    key={i}
                    className="flex items-center justify-between p-2 relative after:block after:w-full after:h-0.5 after:bg-gray-300 after:absolute after:bottom-0"
                  >
                    <p className="text-[17px] font-medium">{ingredient ? `${ingredient.split(" ").slice(0,2).join(" ")} :` : "No ingredient"} </p>
                    <p className="text-[17px] font-medium">{measure ? `${measure}  ` : "No Measure"} </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
