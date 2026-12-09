function SummaryBar({ target, goal, onToggleGoal, burned, eaten, protein }) {
  const allowed = target + burned;
  const left = allowed - eaten;
  const overTarget = left < 0;

  let percent = Math.round((eaten / allowed) * 100);
  if (percent > 100) percent = 100;

  return (
    <div className="row g-3 g-lg-4">
      <div className="col-sm-6 col-lg-3">
        <div className="stat-card stat-hero d-flex justify-content-between align-items-center">
          <div>
            <div className="stat-label">Daily Calorie Target</div>
            <span className="stat-number">{target.toLocaleString()}</span> <small className="stat-unit">kcal</small>
          </div>
          <button
            className="goal-btn"
            onClick={onToggleGoal}
            title="Click to switch goal"
            aria-label={`Goal: ${goal}. Click to switch goal`}
          >
            ⇄ {goal}
          </button>
        </div>
      </div>

      <div className="col-sm-6 col-lg-3">
        <div className="stat-card accent-amber d-flex justify-content-between align-items-center">
          <div>
            <div className="stat-label">Workout Burn</div>
            <span className="stat-number text-amber">{burned}</span> <small className="stat-unit">kcal active</small>
          </div>
          <div className="icon-box amber">🔥</div>
        </div>
      </div>

      <div className="col-sm-6 col-lg-3">
        <div className="stat-card accent-neutral d-flex justify-content-between align-items-center">
          <div>
            <div className="stat-label">Food Consumed</div>
            <span className="stat-number">{eaten.toLocaleString()}</span> <small className="stat-unit">kcal</small>
            <div className="protein-chip">{protein}g protein</div>
          </div>
          <div className="icon-box neutral">📊</div>
        </div>
      </div>

      <div className="col-sm-6 col-lg-3">
        <div className={overTarget ? "stat-card accent-red" : "stat-card accent-teal"}>
          <div className="d-flex justify-content-between align-items-center">
            <div className="stat-label">Net Remaining</div>
            <span className={overTarget ? "status-badge red" : "status-badge teal"}>
              {overTarget ? "Over Target" : "On Track"}
            </span>
          </div>
          <div className="d-flex justify-content-between align-items-baseline">
            <div>
              <span className={overTarget ? "stat-number text-red" : "stat-number text-teal"}>
                {left.toLocaleString()}
              </span>{" "}
              <small className="stat-unit">kcal left</small>
            </div>
            <small className="mono text-muted">{percent}%</small>
          </div>
          <div className="glow-track">
            <div
              className={overTarget ? "glow-bar red" : "glow-bar"}
              style={{ width: percent + "%" }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SummaryBar;
