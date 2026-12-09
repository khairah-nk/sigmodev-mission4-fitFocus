function NumberField({ id, label, unit, value, setValue, min, max }) {
  const outOfRange = value < min || value > max;

  return (
    <div className="col-6 col-md-3">
      <label htmlFor={id} className="form-label small text-muted mb-1">
        {label}
      </label>
      <div className="input-group">
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={min}
          max={max}
          className={outOfRange ? "form-control mono is-invalid" : "form-control mono"}
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          aria-invalid={outOfRange}
          aria-describedby={outOfRange ? id + "-hint" : undefined}
        />
        <span className="input-group-text unit">{unit}</span>
      </div>
      {outOfRange && (
        <div id={id + "-hint"} className="field-hint">
          Enter {min}–{max}
        </div>
      )}
    </div>
  );
}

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
    <div className="white-card about-strip">
      <div className="d-sm-flex align-items-baseline gap-2 mb-3">
        <h2 className="about-heading mb-0">About you</h2>
        <small className="text-muted">Your details set your daily calorie target.</small>
      </div>

      <div className="row g-3">
        <NumberField id="weight" label="Weight" unit="kg" value={weight} setValue={setWeight} min={30} max={250} />
        <NumberField id="height" label="Height" unit="cm" value={height} setValue={setHeight} min={120} max={230} />
        <NumberField id="age" label="Age" unit="yrs" value={age} setValue={setAge} min={15} max={100} />
        <div className="col-6 col-md-3">
          <label htmlFor="gender" className="form-label small text-muted mb-1">Gender</label>
          <select id="gender" className="form-select" value={gender} onChange={(e) => setGender(e.target.value)}>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>
      </div>

      <div className="row g-3 mt-0">
        <div className="col-md-6">
          <label htmlFor="activity" className="form-label small text-muted mb-1">How active are you?</label>
          <select
            id="activity"
            className="form-select"
            value={activity}
            onChange={(e) => setActivity(Number(e.target.value))}
          >
            <option value={1.2}>Sedentary: desk work, little exercise</option>
            <option value={1.375}>Light: 1-3 workouts a week</option>
            <option value={1.55}>Moderate: 3-5 workouts a week</option>
            <option value={1.725}>Active: 6-7 workouts a week</option>
          </select>
        </div>
        <div className="col-md-6">
          <div className="form-label small text-muted mb-1" id="goal-label">Your goal</div>
          <div className="goal-toggle" role="group" aria-labelledby="goal-label">
            <button
              className={goal === "Fat Loss" ? "goal-option active" : "goal-option"}
              onClick={() => setGoal("Fat Loss")}
              aria-pressed={goal === "Fat Loss"}
            >
              Fat Loss <span className="mono">{fatLoss.toLocaleString()}</span>
            </button>
            <button
              className={goal === "Maintenance" ? "goal-option active" : "goal-option"}
              onClick={() => setGoal("Maintenance")}
              aria-pressed={goal === "Maintenance"}
            >
              Maintenance <span className="mono">{maintenance.toLocaleString()}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CalorieCalculator;
