// One exercise card. "added" tells us if it is already in today's session.

function ExerciseCard({ exercise, added, onToggle }) {
  const totalKcal = exercise.kcalPerSet * exercise.sets;

  return (
    <div className="white-card h-100 d-flex flex-column">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div className="d-flex gap-1">
          <span className="mini-badge teal">{exercise.muscle}</span>
          <span className="mini-badge grey">{exercise.level}</span>
        </div>
        <span className="mini-badge amber">🔥 {totalKcal} kcal</span>
      </div>

      <h3 className="card-title-text">{exercise.name}</h3>
      <p className="small text-muted mb-0">
        {exercise.equipment} ·{" "}
        <span className="mono fw-semibold text-dark">
          {exercise.sets} × {exercise.reps}
        </span>
      </p>

      <div className="tip-box">
        <div className="tip-label">Form Tip</div>
        <p className="small text-muted mb-0">{exercise.tip}</p>
      </div>

      {/* mt-auto pushes the button to the bottom of the card */}
      <button
        className={added ? "btn added-btn w-100 mt-auto" : "btn btn-primary w-100 mt-auto"}
        onClick={() => onToggle(exercise)}
      >
        {added ? "✓ Added to Session" : "+ Add to Session"}
      </button>
    </div>
  );
}

export default ExerciseCard;
