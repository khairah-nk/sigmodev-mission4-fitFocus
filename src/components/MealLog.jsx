function MealLog({ mealLog, onRemove, onClear }) {
  let kcal = 0;
  let protein = 0;
  let carbs = 0;
  let fat = 0;
  mealLog.forEach((meal) => {
    kcal += meal.kcal;
    protein += meal.protein;
    carbs += meal.carbs;
    fat += meal.fat;
  });

  return (
    <aside className="white-card side-panel">
      <div className="d-flex justify-content-between align-items-center border-bottom pb-3">
        <div>
          <h2 className="h6 fw-bold mb-0">Today's Meal Log</h2>
          <small className="text-muted">Meals you've eaten today</small>
        </div>
        {mealLog.length > 0 && (
          <button className="link-btn" onClick={onClear}>
            Clear Log
          </button>
        )}
      </div>

      <div className="totals-strip row g-0 text-center my-3">
        <div className="col">
          <div className="tiny-label">Kcal</div>
          <span className="mono fw-bold">{Math.round(kcal).toLocaleString()}</span>
        </div>
        <div className="col border-start">
          <div className="tiny-label text-teal">Protein</div>
          <span className="mono fw-bold text-teal">{Math.round(protein)}g</span>
        </div>
        <div className="col border-start">
          <div className="tiny-label">Carbs</div>
          <span className="mono fw-bold">{Math.round(carbs)}g</span>
        </div>
        <div className="col border-start">
          <div className="tiny-label">Fat</div>
          <span className="mono fw-bold">{Math.round(fat)}g</span>
        </div>
      </div>

      {mealLog.length === 0 ? (
        <div className="empty-box">
          <p className="small fw-semibold mb-1">No meals logged today</p>
          <p className="small text-muted mb-0">Tap "+ Log Meal" on a meal to add it here.</p>
        </div>
      ) : (
        <div className="scroll-list">
          {mealLog.map((meal) => (
            <div className="list-item" key={meal.id}>
              <div className="d-flex justify-content-between align-items-start">
                <div className="text-truncate me-2">
                  <div className="small fw-semibold text-truncate">{meal.name}</div>
                  <div className="mono small text-muted">
                    <strong className="text-dark">{meal.kcal} kcal</strong> · {meal.protein}g protein
                  </div>
                </div>
                <button
                  className="remove-btn"
                  onClick={() => onRemove(meal.id)}
                  title="Remove meal"
                  aria-label={`Remove ${meal.name} from your log`}
                >
                  ✕
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </aside>
  );
}

export default MealLog;
