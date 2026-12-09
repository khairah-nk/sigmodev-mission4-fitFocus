import { muscleIcons } from "../data.js";

const FLAME_COUNT = { Beginner: 1, Intermediate: 2, Advanced: 3 };

function DifficultyFlames({ level }) {
  const lit = FLAME_COUNT[level] || 1;

  return (
    <span className="flame-rating" title={level} role="img" aria-label={`Difficulty: ${level}`}>
      {[1, 2, 3].map((n) => (
        <span key={n} className={n <= lit ? "flame lit" : "flame"}>
          🔥
        </span>
      ))}
      <span className="flame-text">{level}</span>
    </span>
  );
}

function ExerciseCard({ exercise, added, onToggle }) {
  const totalKcal = exercise.kcalPerSet * exercise.sets;

  return (
    <div className="white-card exercise-card h-100 d-flex flex-column">
      <div className="exercise-img-wrap">
        <div className="img-placeholder" aria-hidden="true">
          <span>{muscleIcons[exercise.muscle]}</span>
          <small>Photo coming soon</small>
        </div>
        <img
          src={exercise.image}
          alt={exercise.name}
          className="exercise-img"
          onError={(e) => (e.target.style.display = "none")}
        />
      </div>

      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
        <div className="d-flex gap-1">
          <span className="mini-badge teal">{exercise.muscle}</span>
          <DifficultyFlames level={exercise.level} />
        </div>
        <span className="mini-badge amber">⚡ {totalKcal} kcal</span>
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

      <button
        className={added ? "btn added-btn w-100 mt-auto" : "btn btn-primary w-100 mt-auto"}
        onClick={() => onToggle(exercise)}
        aria-pressed={added}
        title={added ? "Click to remove from today's session" : undefined}
      >
        {added ? "✓ Added to Session" : "+ Add to Session"}
      </button>
    </div>
  );
}

export default ExerciseCard;
