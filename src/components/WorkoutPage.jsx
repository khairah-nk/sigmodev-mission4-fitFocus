import { useState } from "react";
import { exercises, muscleGroups, muscleIcons } from "../data.js";
import FilterButtons from "./FilterButtons.jsx";
import ExerciseCard from "./ExerciseCard.jsx";
import SessionPanel from "./SessionPanel.jsx";

function WorkoutPage({ session, onToggle, onChangeSets, onClear }) {
  const [muscle, setMuscle] = useState("All");

  const shownExercises = exercises.filter((ex) => muscle === "All" || ex.muscle === muscle);

  const muscleCounts = {};
  muscleGroups.forEach((group) => {
    muscleCounts[group] = exercises.filter((ex) => group === "All" || ex.muscle === group).length;
  });

  return (
    <section>
      <div className="page-title">
        <h1>Build your workout</h1>
        <p className="text-muted mb-0">
          Pick a muscle group, then tap "+ Add to Session" on the exercises you'll do today.
        </p>
      </div>

      <div className="filter-toolbar">
        <FilterButtons
          options={muscleGroups}
          selected={muscle}
          onSelect={setMuscle}
          icons={muscleIcons}
          counts={muscleCounts}
        />
      </div>

      <div className="row g-4">
        <div className="col-lg-8">
          <div className="row g-4">
            {shownExercises.length === 0 && (
              <div className="col-12">
                <div className="white-card text-center p-5">
                  <p className="fw-semibold mb-1">No exercises match these filters</p>
                  <p className="small text-muted mb-0">Try another muscle group.</p>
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

        <div className="col-lg-4">
          <SessionPanel session={session} onChangeSets={onChangeSets} onRemove={onToggle} onClear={onClear} />
        </div>
      </div>
    </section>
  );
}

export default WorkoutPage;
