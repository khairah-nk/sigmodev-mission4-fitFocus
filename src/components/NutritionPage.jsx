import { useState } from "react";
import { meals, mealFilters } from "../data.js";
import CalorieCalculator from "./CalorieCalculator.jsx";
import FilterButtons from "./FilterButtons.jsx";
import MealCard from "./MealCard.jsx";
import MealLog from "./MealLog.jsx";

// Page 2: calorie calculator + meal list + today's meal log

function NutritionPage(props) {
  const [filter, setFilter] = useState("All");

  // "All" shows everything, otherwise only meals that have that tag
  const shownMeals =
    filter === "All" ? meals : meals.filter((meal) => meal.tags.includes(filter));

  return (
    <section>
      <div className="page-title">
        <div className="section-tag">MODULE 02 · CALORIES &amp; MACROS</div>
        <h1>Nutrition &amp; Calorie Target Planner</h1>
        <p className="text-muted mb-0">
          Work out your daily calories with the Mifflin-St Jeor formula and log Malaysian and Western meals.
        </p>
      </div>

      {/* I pass all the props straight through to the calculator */}
      <CalorieCalculator {...props} />

      <div className="d-md-flex justify-content-between align-items-center mb-3">
        <div>
          <h2 className="h5 fw-bold mb-0">Meal Catalog</h2>
          <small className="text-muted">Local Malaysian &amp; Western meals with full macros.</small>
        </div>
        <div className="mt-2 mt-md-0">
          <FilterButtons options={mealFilters} selected={filter} onSelect={setFilter} />
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-8">
          <div className="row g-3">
            {shownMeals.map((meal) => (
              <div className="col-sm-6" key={meal.id}>
                <MealCard meal={meal} onAdd={props.onAddMeal} />
              </div>
            ))}
          </div>
        </div>

        <div className="col-lg-4">
          <MealLog
            mealLog={props.mealLog}
            onChangePortion={props.onChangePortion}
            onRemove={props.onRemoveMeal}
            onClear={props.onClearMeals}
          />
        </div>
      </div>
    </section>
  );
}

export default NutritionPage;
