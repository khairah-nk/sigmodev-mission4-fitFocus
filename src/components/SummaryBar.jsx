// The 4 summary cards under the header.
// Calories left = target + calories burned - calories eaten

function SummaryBar({ target, goal, onToggleGoal, burned, eaten, protein }) {
  const allowed = target + burned;
  const left = allowed - eaten;
  const overTarget = left < 0;

  // how much of today's allowance is used, max 100%
  let percent = Math.round((eaten / allowed) * 100);
  if (percent > 100) percent = 100;

  return (
    <div className="row g-3 pb-3 pt-3 border-top">
      {/* Card 1: daily target */}
      <div className="col-sm-6 col-lg-3">
        <div className="stat-card d-flex justify-content-between align-items-center">
          <div>
            <div className="stat-label">Daily Calorie Target</div>
            <span className="stat-number">{target.toLocaleString()}</span> <small className="text-muted">kcal</small>
          </div>
          <button
            className={goal === "Fat Loss" ? "goal-btn teal" : "goal-btn blue"}
            onClick={onToggleGoal}
            title="Click to switch goal"
          >
            {goal}
          </button>
        </div>
      </div>

      {/* Card 2: burned */}
      <div className="col-sm-6 col-lg-3">
        <div className="stat-card d-flex justify-content-between align-items-center">
          <div>
            <div className="stat-label">Workout Burn</div>
            <span className="stat-number text-amber">{burned}</span> <small className="text-muted">kcal active</small>
          </div>
          <div className="icon-box amber">🔥</div>
        </div>
      </div>

      {/* Card 3: eaten */}
      <div className="col-sm-6 col-lg-3">
        <div className="stat-card d-flex justify-content-between align-items-center">
          <div>
            <div className="stat-label">Food Consumed</div>
            <span className="stat-number">{eaten.toLocaleString()}</span> <small className="text-muted">kcal</small>
            <span className="text-muted mx-2">|</span>
            <span className="mono small fw-semibold text-blue">{protein}g PRO</span>
          </div>
          <div className="icon-box blue">📊</div>
        </div>
      </div>

      {/* Card 4: remaining + progress bar */}
      <div className="col-sm-6 col-lg-3">
        <div className="stat-card">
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
              <small className="text-muted">kcal left</small>
            </div>
            <small className="mono text-muted">{percent}%</small>
          </div>
          <div className="progress mt-1" style={{ height: "6px" }}>
            <div
              className={overTarget ? "progress-bar bg-danger" : "progress-bar bar-teal"}
              style={{ width: percent + "%" }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SummaryBar;
