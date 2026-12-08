import { useState } from "react";
import { exercises, muscleGroups, equipmentTypes } from "../data.js";
import FilterButtons from "./FilterButtons.jsx";
import ExerciseCard from "./ExerciseCard.jsx";
import SessionPanel from "./SessionPanel.jsx";

// Page 1: pick exercises and build today's workout

function WorkoutPage({ session, onToggle, onChangeSets, onClear }) {
  // The filters only matter on this page, so the state lives here
  const [muscle, setMuscle] = useState("All");
  const [equipment, setEquipment] = useState("All");

  // Keep only the exercises that match both filters
  const shownExercises = exercises.filter((ex) => {
    const muscleOk = muscle === "All" || ex.muscle === muscle;
    const equipmentOk = equipment === "All" || ex.equipment === equipment;
    return muscleOk && equipmentOk;
  });

  return (
    <section>
      {/* Page title + equipment dropdown */}
      <div className="page-title d-md-flex justify-content-between align-items-end">
        <div>
          <div className="section-tag">MODULE 01 · STRENGTH &amp; CONDITIONING</div>
          <h1>Target Muscle Workout Finder</h1>
          <p className="text-muted mb-0">
            Filter exercises by muscle group and equipment, read the form tips, and build today's session.
          </p>
        </div>
        <div className="d-flex align-items-center gap-2 mt-3 mt-md-0">
          <label htmlFor="equipment" className="small fw-semibold text-muted text-nowrap">
            Equipment:
          </label>
          <select
            id="equipment"
            className="form-select form-select-sm"
            value={equipment}
            onChange={(e) => setEquipment(e.target.value)}
          >
            {equipmentTypes.map((type) => (
              <option key={type} value={type}>
                {type === "All" ? "All Equipment" : type}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="my-4">
        <FilterButtons options={muscleGroups} selected={muscle} onSelect={setMuscle} />
      </div>

      <div className="row g-4">
        {/* Left: exercise cards */}
        <div className="col-lg-8">
          <div className="row g-3">
            {shownExercises.length === 0 && (
              <div className="col-12">
                <div className="white-card text-center p-5">
                  <p className="fw-semibold mb-1">No exercises match these filters</p>
                  <p className="small text-muted mb-0">Try "All Equipment" or another muscle group.</p>
                </div>
              </div>
            )}

            {shownExercises.map((ex) => (
              <div className="col-sm-6" key={ex.id}>
                <ExerciseCard
                  exercise={ex}
                  added={session.some((item) => item.id === ex.id)}
                  onToggle={onToggle}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Right: today's session */}
        <div className="col-lg-4">
          <SessionPanel session={session} onChangeSets={onChangeSets} onClear={onClear} />
        </div>
      </div>
    </section>
  );
}

export default WorkoutPage;
