import { useState } from "react";
import { meals, mealFilters } from "../data.js";
import FilterButtons from "./FilterButtons.jsx";
import MealCard from "./MealCard.jsx";
import MealLog from "./MealLog.jsx";

function NutritionPage(props) {
  const [filter, setFilter] = useState("All");

  const shownMeals =
    filter === "All" ? meals : meals.filter((meal) => meal.tags.includes(filter));

  return (
    <section>
      <div className="page-title">
        <h1>Log your meals</h1>
        <p className="text-muted mb-0">
          Tap "+ Log Meal" on anything you ate today. The cards above show what's left of your target.
        </p>
      </div>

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
          <div className="row g-4">
            {shownMeals.map((meal) => (
              <div className="col-sm-6" key={meal.id}>
                <MealCard
                  meal={meal}
                  logged={props.mealLog.some((item) => item.id === meal.id)}
                  onToggle={props.onToggleMeal}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="col-lg-4">
          <MealLog
            mealLog={props.mealLog}
            onRemove={props.onRemoveMeal}
            onClear={props.onClearMeals}
          />
        </div>
      </div>
    </section>
  );
}

export default NutritionPage;
