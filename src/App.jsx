import { useState } from "react";
import { exercises, meals } from "./data.js";

import Header from "./components/Header.jsx";
import SummaryBar from "./components/SummaryBar.jsx";
import WorkoutPage from "./components/WorkoutPage.jsx";
import NutritionPage from "./components/NutritionPage.jsx";

// Starting data, so the page doesn't look empty the first time.
// Each session item is an exercise plus how many sets I chose.
const startSession = [
  { ...exercises[0], chosenSets: 4 },
  { ...exercises[4], chosenSets: 3 },
];
// Each logged meal is a meal plus a portion size (0.5, 1 or 1.5)
const startMeals = [
  { ...meals[0], portion: 1 },
  { ...meals[7], portion: 1 },
];

function App() {
  // ---------- STATE ----------
  const [tab, setTab] = useState("workouts"); // which page is showing
  const [session, setSession] = useState(startSession); // today's exercises
  const [mealLog, setMealLog] = useState(startMeals); // today's meals

  // Body info for the calorie calculator
  const [weight, setWeight] = useState(72);
  const [height, setHeight] = useState(174);
  const [age, setAge] = useState(28);
  const [gender, setGender] = useState("male");
  const [activity, setActivity] = useState(1.375);
  const [goal, setGoal] = useState("Fat Loss"); // "Fat Loss" or "Maintenance"

  // ---------- CALORIE TARGET ----------
  // Mifflin-St Jeor formula for BMR (calories your body burns at rest)
  let bmr = 10 * weight + 6.25 * height - 5 * age;
  if (gender === "male") {
    bmr = bmr + 5;
  } else {
    bmr = bmr - 161;
  }
  const maintenance = Math.round(bmr * activity);
  const fatLoss = Math.max(1200, maintenance - 450); // never go below 1200
  const target = goal === "Fat Loss" ? fatLoss : maintenance;

  // ---------- TOTALS ----------
  let burned = 0;
  session.forEach((item) => {
    burned += item.kcalPerSet * item.chosenSets;
  });

  let eaten = 0;
  let protein = 0;
  mealLog.forEach((meal) => {
    eaten += meal.kcal * meal.portion;
    protein += meal.protein * meal.portion;
  });

  // ---------- EXERCISE FUNCTIONS ----------
  // Add the exercise if it's not in the session, remove it if it is
  function toggleExercise(exercise) {
    const alreadyAdded = session.find((item) => item.id === exercise.id);
    if (alreadyAdded) {
      setSession(session.filter((item) => item.id !== exercise.id));
    } else {
      setSession([...session, { ...exercise, chosenSets: exercise.sets }]);
    }
  }

  // change = +1 or -1. If sets reach 0 the exercise is removed.
  function changeSets(id, change) {
    const updated = session.map((item) =>
      item.id === id ? { ...item, chosenSets: item.chosenSets + change } : item
    );
    setSession(updated.filter((item) => item.chosenSets > 0));
  }

  // ---------- MEAL FUNCTIONS ----------
  function addMeal(meal) {
    const alreadyLogged = mealLog.find((item) => item.id === meal.id);
    if (alreadyLogged) {
      // logging the same meal again adds another half portion (max 3x)
      setMealLog(
        mealLog.map((item) =>
          item.id === meal.id ? { ...item, portion: Math.min(3, item.portion + 0.5) } : item
        )
      );
    } else {
      setMealLog([...mealLog, { ...meal, portion: 1 }]);
    }
  }

  function changePortion(id, portion) {
    setMealLog(mealLog.map((item) => (item.id === id ? { ...item, portion: portion } : item)));
  }

  function removeMeal(id) {
    setMealLog(mealLog.filter((item) => item.id !== id));
  }

  // ---------- OTHER ----------
  function toggleGoal() {
    setGoal(goal === "Fat Loss" ? "Maintenance" : "Fat Loss");
  }

  function resetDemo() {
    setSession(startSession);
    setMealLog(startMeals);
    setWeight(72);
    setHeight(174);
    setAge(28);
    setGender("male");
    setActivity(1.375);
    setGoal("Fat Loss");
  }

  return (
    <>
      <header className="app-header sticky-lg-top">
        <div className="container-xl">
          <Header tab={tab} setTab={setTab} onReset={resetDemo} />
          <SummaryBar
            target={target}
            goal={goal}
            onToggleGoal={toggleGoal}
            burned={burned}
            eaten={Math.round(eaten)}
            protein={Math.round(protein)}
          />
        </div>
      </header>

      <main className="container-xl py-4">
        {/* Show one page at a time depending on the tab */}
        {tab === "workouts" && (
          <WorkoutPage
            session={session}
            onToggle={toggleExercise}
            onChangeSets={changeSets}
            onClear={() => setSession([])}
          />
        )}

        {tab === "nutrition" && (
          <NutritionPage
            weight={weight} setWeight={setWeight}
            height={height} setHeight={setHeight}
            age={age} setAge={setAge}
            gender={gender} setGender={setGender}
            activity={activity} setActivity={setActivity}
            goal={goal} setGoal={setGoal}
            maintenance={maintenance}
            fatLoss={fatLoss}
            mealLog={mealLog}
            onAddMeal={addMeal}
            onChangePortion={changePortion}
            onRemoveMeal={removeMeal}
            onClearMeals={() => setMealLog([])}
          />
        )}
      </main>

      <footer className="text-center small text-muted py-4">
        FitFocus · made with React &amp; Bootstrap for my Programming Foundations class
      </footer>
    </>
  );
}

export default App;
