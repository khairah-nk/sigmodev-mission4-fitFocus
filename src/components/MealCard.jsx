// One meal in the catalog

function MealCard({ meal, onAdd }) {
  return (
    <div className="white-card h-100 d-flex flex-column">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <span className={meal.cuisine === "Malay" ? "mini-badge amber" : "mini-badge blue"}>
          {meal.cuisine}
        </span>
        <span className="mini-badge grey mono fw-bold">{meal.kcal} kcal</span>
      </div>

      <h3 className="card-title-text">{meal.name}</h3>
      <p className="small text-muted">{meal.note}</p>

      {/* Macros: protein, carbs, fat */}
      <div className="tip-box d-flex gap-2 mono small">
        <span className="mini-badge blue">{meal.protein}g P</span>
        <span className="mini-badge grey">{meal.carbs}g C</span>
        <span className="mini-badge grey">{meal.fat}g F</span>
      </div>

      <button className="btn btn-primary w-100 mt-auto" onClick={() => onAdd(meal)}>
        + Log Meal
      </button>
    </div>
  );
}

export default MealCard;
