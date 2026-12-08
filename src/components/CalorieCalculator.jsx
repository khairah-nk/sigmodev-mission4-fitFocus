// Form for weight / height / age / gender / activity,
// plus two cards: Maintenance and Fat Loss. Click one to make it the goal.

function CalorieCalculator({
  weight, setWeight,
  height, setHeight,
  age, setAge,
  gender, setGender,
  activity, setActivity,
  goal, setGoal,
  maintenance, fatLoss,
}) {
  return (
    <div className="white-card p-4 mb-5">
      <div className="row g-4 align-items-center">
        {/* Left: inputs */}
        <div className="col-lg-7">
          <div className="d-flex justify-content-between mb-2">
            <h2 className="small fw-bold text-uppercase mb-0">Body Details</h2>
            <small className="mono text-muted">Mifflin-St Jeor Formula</small>
          </div>

          <div className="row g-2">
            <div className="col-6 col-sm-3">
              <label className="form-label small text-muted mb-1">Weight (kg)</label>
              <input
                type="number"
                className="form-control mono"
                value={weight}
                onChange={(e) => setWeight(Number(e.target.value))}
              />
            </div>
            <div className="col-6 col-sm-3">
              <label className="form-label small text-muted mb-1">Height (cm)</label>
              <input
                type="number"
                className="form-control mono"
                value={height}
                onChange={(e) => setHeight(Number(e.target.value))}
              />
            </div>
            <div className="col-6 col-sm-3">
              <label className="form-label small text-muted mb-1">Age (yrs)</label>
              <input
                type="number"
                className="form-control mono"
                value={age}
                onChange={(e) => setAge(Number(e.target.value))}
              />
            </div>
            <div className="col-6 col-sm-3">
              <label className="form-label small text-muted mb-1">Gender</label>
              <select className="form-select" value={gender} onChange={(e) => setGender(e.target.value)}>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
          </div>

          <label className="form-label small text-muted mb-1 mt-3">Activity Level</label>
          <select
            className="form-select"
            value={activity}
            onChange={(e) => setActivity(Number(e.target.value))}
          >
            <option value={1.2}>Sedentary - desk work, little exercise (1.2×)</option>
            <option value={1.375}>Light - 1-3 workouts a week (1.375×)</option>
            <option value={1.55}>Moderate - 3-5 workouts a week (1.55×)</option>
            <option value={1.725}>Active - 6-7 workouts a week (1.725×)</option>
          </select>
        </div>

        {/* Right: result cards */}
        <div className="col-lg-5">
          <div className="row g-3">
            <div className="col-sm-6">
              <div className={goal === "Maintenance" ? "goal-card selected-blue" : "goal-card"}>
                <div className="stat-label">Maintenance</div>
                <span className="stat-number big">{maintenance.toLocaleString()}</span>{" "}
                <small className="text-muted">kcal/day</small>
                <p className="small text-muted mt-2">Calories to keep your weight the same.</p>
                <button
                  className={goal === "Maintenance" ? "btn btn-primary btn-sm w-100" : "btn btn-light border btn-sm w-100"}
                  onClick={() => setGoal("Maintenance")}
                >
                  {goal === "Maintenance" ? "Active Goal" : "Set as Goal"}
                </button>
              </div>
            </div>
            <div className="col-sm-6">
              <div className={goal === "Fat Loss" ? "goal-card selected-teal" : "goal-card"}>
                <div className="stat-label text-teal">Fat Loss (−450)</div>
                <span className="stat-number big text-teal">{fatLoss.toLocaleString()}</span>{" "}
                <small className="text-muted">kcal/day</small>
                <p className="small text-muted mt-2">Small deficit, about 0.4 kg loss per week.</p>
                <button
                  className={goal === "Fat Loss" ? "btn btn-teal btn-sm w-100" : "btn btn-light border btn-sm w-100"}
                  onClick={() => setGoal("Fat Loss")}
                >
                  {goal === "Fat Loss" ? "Active Goal" : "Set as Goal"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CalorieCalculator;
