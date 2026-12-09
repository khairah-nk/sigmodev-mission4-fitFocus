function MealCard({ meal, logged, onToggle }) {
  return (
    <div className="white-card exercise-card h-100 d-flex flex-column">
      <div className="exercise-img-wrap">
        <div className="img-placeholder" aria-hidden="true">
          <span>🍽</span>
          <small>Photo coming soon</small>
        </div>
        <img
          src={meal.image}
          alt={meal.name}
          className="exercise-img"
          onError={(e) => (e.target.style.display = "none")}
        />
      </div>

      <div className="d-flex justify-content-between align-items-center mb-3">
        <span className={meal.cuisine === "Malay" ? "mini-badge amber" : "mini-badge grey"}>
          {meal.cuisine}
        </span>
        <span className="mini-badge grey mono fw-bold">{meal.kcal} kcal</span>
      </div>

      <h3 className="card-title-text">{meal.name}</h3>
      <p className="small text-muted">{meal.note}</p>

      <div className="tip-box d-flex gap-2 mono small">
        <span className="mini-badge teal">{meal.protein}g P</span>
        <span className="mini-badge grey">{meal.carbs}g C</span>
        <span className="mini-badge grey">{meal.fat}g F</span>
      </div>

      <button
        className={logged ? "btn added-btn w-100 mt-auto" : "btn btn-primary w-100 mt-auto"}
        onClick={() => onToggle(meal)}
        aria-pressed={logged}
        title={logged ? "Click to remove from today's log" : undefined}
      >
        {logged ? "✓ Logged" : "+ Log Meal"}
      </button>
    </div>
  );
}

export default MealCard;
