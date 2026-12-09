import { useState } from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import CalorieCalculator from "./components/CalorieCalculator.jsx";
import SummaryBar from "./components/SummaryBar.jsx";
import WorkoutPage from "./components/WorkoutPage.jsx";
import NutritionPage from "./components/NutritionPage.jsx";
import Toast from "./components/Toast.jsx";

function App() {
  const [tab, setTab] = useState("workout");
  const [session, setSession] = useState([]);
  const [mealLog, setMealLog] = useState([]);

  const [weight, setWeight] = useState(72);
  const [height, setHeight] = useState(174);
  const [age, setAge] = useState(28);
  const [gender, setGender] = useState("male");
  const [activity, setActivity] = useState(1.375);
  const [goal, setGoal] = useState("Fat Loss");

  const [toast, setToast] = useState(null);

  let bmr = 10 * weight + 6.25 * height - 5 * age;
  if (gender === "male") {
    bmr = bmr + 5;
  } else {
    bmr = bmr - 161;
  }
  const maintenance = Math.round(bmr * activity);
  const fatLoss = Math.max(1200, maintenance - 450);
  let target;
  if (goal === "Fat Loss") {
    target = fatLoss;
  } else {
    target = maintenance;
  }

  let burned = 0;
  session.forEach((item) => {
    burned += item.kcalPerSet * item.chosenSets;
  });

  let eaten = 0;
  let protein = 0;
  mealLog.forEach((meal) => {
    eaten += meal.kcal;
    protein += meal.protein;
  });

  function showToast(message) {
    setToast(message);

    setTimeout(() => {
      setToast(null);
    }, 5000);
  }

  function toggleExercise(exercise) {
    const alreadyAdded = session.some((item) => item.id === exercise.id);
    if (alreadyAdded) {
      setSession(session.filter((item) => item.id !== exercise.id));
      showToast(exercise.name + " removed");
    } else {
      const newItem = { ...exercise, chosenSets: exercise.sets };
      setSession([...session, newItem]);
      showToast(exercise.name + " added");
    }
  }

  function changeSets(exercise, change) {
    const newSets = exercise.chosenSets + change;
    if (newSets === 0) {
      setSession(session.filter((item) => item.id !== exercise.id));
      showToast(exercise.name + " removed");
    } else {
      setSession(
        session.map((item) => {
          if (item.id === exercise.id) {
            return { ...item, chosenSets: newSets };
          }
          return item;
        })
      );
    }
  }

  function clearSession() {
    setSession([]);
    showToast("Session cleared");
  }

  function toggleMeal(meal) {
    const alreadyLogged = mealLog.some((item) => item.id === meal.id);
    if (alreadyLogged) {
      setMealLog(mealLog.filter((item) => item.id !== meal.id));
      showToast(meal.name + " removed");
    } else {
      setMealLog([...mealLog, meal]);
      showToast(meal.name + " logged");
    }
  }

  function removeMeal(id) {
    const meal = mealLog.find((item) => item.id === id);
    setMealLog(mealLog.filter((item) => item.id !== id));
    showToast(meal.name + " removed");
  }

  function clearMeals() {
    setMealLog([]);
    showToast("Meal log cleared");
  }

  function toggleGoal() {
    setGoal(goal === "Fat Loss" ? "Maintenance" : "Fat Loss");
  }

  return (
    <>
      <header className="app-header sticky-sm-top">
        <div className="container-xl">
          <Header />
        </div>
      </header>

      <div className="container-xl hero-area">
        <Hero />
      </div>

      <div className="container-xl about-area">
        <CalorieCalculator
          weight={weight} setWeight={setWeight}
          height={height} setHeight={setHeight}
          age={age} setAge={setAge}
          gender={gender} setGender={setGender}
          activity={activity} setActivity={setActivity}
          goal={goal} setGoal={setGoal}
          maintenance={maintenance}
          fatLoss={fatLoss}
        />
      </div>

      <div className="summary-area">
        <div className="container-xl">
          <SummaryBar
            target={target}
            goal={goal}
            onToggleGoal={toggleGoal}
            burned={burned}
            eaten={Math.round(eaten)}
            protein={Math.round(protein)}
          />
        </div>
      </div>

      <main className="container-xl main-area">
        <div className="page-tabs">
          <button
            className={tab === "workout" ? "page-tab active" : "page-tab"}
            onClick={() => setTab("workout")}
            aria-pressed={tab === "workout"}
          >
            🏋️ Workout
          </button>
          <button
            className={tab === "meals" ? "page-tab active" : "page-tab"}
            onClick={() => setTab("meals")}
            aria-pressed={tab === "meals"}
          >
            🍽 Meals
          </button>
        </div>

        {tab === "workout" && (
          <WorkoutPage
            session={session}
            onToggle={toggleExercise}
            onChangeSets={changeSets}
            onClear={clearSession}
          />
        )}

        {tab === "meals" && (
          <NutritionPage
            mealLog={mealLog}
            onToggleMeal={toggleMeal}
            onRemoveMeal={removeMeal}
            onClearMeals={clearMeals}
          />
        )}
      </main>

      <Toast message={toast} onClose={() => setToast(null)} />
    </>
  );
}

export default App;
