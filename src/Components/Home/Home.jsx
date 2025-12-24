import React, { useEffect, useState } from "react";
import axios from "axios";
import MealDetails from "../MealDetails/MealDetails";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [meals, setMeals] = useState([]);
  const [isloading, setIsLoading] = useState(true);
  const navigate = useNavigate();
  const [categories, setCategories] = useState([
    "All",
    "Beef",
    "Breakfast",
    "Chicken",
    "Dessert",
    "Goat",
    "Lamb",
    "Miscellaneous",
    "Pasta",
    "Pork",
    "Seafood",
    "Side",
    "Starter",
    "Vegan",
    "Vegetarian",
  ]);
  const [activeCategory, setActiveCategory] = useState("All");

  async function getMeals(category) {
    setIsLoading(true);
    if (category === "All") {
      const requests = Array.from({ length: 15 }, () =>
        axios.get("https://www.themealdb.com/api/json/v1/1/random.php")
      );
      const responses = await Promise.all(requests);
      const result = responses.map((res) => res.data.meals[0]);
      setMeals(result);
    } else {
      let url = `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`;
      let { data } = await axios.get(url);
      setMeals(data.meals);
    }
    setIsLoading(false);
  }

  useEffect(() => {
    const savedCategory = localStorage.getItem("activeCategory") || "All";

    setActiveCategory(savedCategory);
    getMeals(savedCategory);
  }, []);

  function fireOnClickButton(cat) {
    setActiveCategory(cat);
    localStorage.setItem("activeCategory", cat);
    getMeals(cat);
  }

  async function goToMealDetails(mealId) {
    const { data } = await axios.get(
      `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`
    );
    const fullMealDetails = data.meals[0];
    navigate(`mealDetails`, { state: { meal: fullMealDetails } });
  }

  return (
    <>
      <div className="pb-5 sm:border-b sm:border-gray-400">
        <h1 className="text-4xl font-main bg-linear-to-r from-orange-400  to-orange-900 bg-clip-text text-transparent ">
          Learn, Cook, Eat Your Food
        </h1>
        <div className="hidden sm:flex flex-wrap gap-3 mt-7">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => fireOnClickButton(cat)}
              className={`btn text-gray-500 ${
                activeCategory === cat ? "bg-black text-white" : ""
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="sm:hidden">
          <select
            className="w-full border border-gray-300 rounded-lg p-2 mt-7"
            onChange={(e) => fireOnClickButton(e.target.value)}
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-20 px-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-20">
          {isloading ? (
            <div className="col-span-full flex justify-center items-center">
              <div className="sk-circle">
                <div className="sk-circle1 sk-child"></div>
                <div className="sk-circle2 sk-child"></div>
                <div className="sk-circle3 sk-child"></div>
                <div className="sk-circle4 sk-child"></div>
                <div className="sk-circle5 sk-child"></div>
                <div className="sk-circle6 sk-child"></div>
                <div className="sk-circle7 sk-child"></div>
                <div className="sk-circle8 sk-child"></div>
                <div className="sk-circle9 sk-child"></div>
                <div className="sk-circle10 sk-child"></div>
                <div className="sk-circle11 sk-child"></div>
                <div className="sk-circle12 sk-child"></div>
              </div>
            </div>
          ) : meals && meals.length > 0 ? (
            meals.map((meal) => (
              <div
                key={meal.idMeal}
                className="card text-center bg-white rounded-3xl px-8 py-7 hover:shadow-lg hover:scale-105 transition-all duration-300 group relative"
              >
                <img
                  src={meal.strMealThumb}
                  alt={meal.strMeal}
                  className="w-30 mx-auto rounded-full -mt-16 shadow-2xl transition-transform duration-500 ease-in-out group-hover:rotate-360"
                />
                <h3 className="font-semibold text-xl mt-7 mb-4">
                  {meal.strMeal.split(" ").slice(0, 2).join(" ")}
                </h3>
                {meal.strArea && (
                  <div className="flex gap-1 items-center justify-center mb-2">
                    <i className="fa-solid fa-earth-americas text-emerald-600"></i>
                    <h5 className="flex justify-center items-center gap-2 text-emerald-600">
                      {meal.strArea}
                    </h5>
                  </div>
                )}
                <button
                  onClick={() => goToMealDetails(meal.idMeal)}
                  className=" text-white cursor-pointer bg-emerald-400 mt-4 hover:bg-emerald-600 font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300 px-8 py-2 rounded-full"
                >
                  View Recipe
                </button>
              </div>
            ))
          ) : (
  <div className="col-span-full text-center text-xl text-gray-500 mt-10">
    No meals found.
  </div>
)}
        </div>
      </div>
    </>
  );
}
