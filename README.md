# Rep & Plate - Exercise & Meal Tracker

Rep & Plate is a small React + Bootstrap web app for my Programming Foundations class.
At the top, an **About you** strip takes weight, height, age, gender, activity
level and goal (Fat Loss or Maintenance) to work out a daily calorie target
(Mifflin-St Jeor formula).

Under it, the 4 cards show the calorie target, calories burned, food eaten and
calories left for the day (target + burned - eaten).

Then two tabs:

1. **Workout** - filter exercises by muscle group, add them to "Today's
   Session", and change the number of sets. It adds up calories burned, total
   sets and minutes.
2. **Meals** - log Malaysian and Western meals.
The session and meal log start empty.

## How to run it

You need [Node.js](https://nodejs.org) installed (version 20 or newer).

```bash
cd sigmodev-mission4-fitfocus
npm install      # downloads React, Bootstrap and Vite (only the first time)
npm run dev      # starts the app
```

Then open the link it prints (usually http://localhost:5173) in your browser.

## Image credits

Exercise images in `public/images` were generated with AI (Google Gemini) by the author.

## What I used

- **HTML / CSS** - `index.html` and `src/style.css` (my own colours on top of Bootstrap)
- **Bootstrap 5** - grid (`row`, `col-lg-8`), buttons, form inputs, progress bar
- **JavaScript** - arrays of objects, `map`, `filter`, `find`, `forEach`
- **React** - function components, props, and `useState`

## Files

```
public/images/             exercise photos
src/
  main.jsx                  starts React and loads Bootstrap + my CSS
  App.jsx                   main component, holds the state and totals
  data.js                   list of exercises and meals
  style.css                 my styles
  components/
    Header.jsx              logo + app name
    Hero.jsx                headline
    SummaryBar.jsx          the 4 summary cards
    FilterButtons.jsx       reusable row of filter pills
    WorkoutPage.jsx         Workout tab
    ExerciseCard.jsx        one exercise
    SessionPanel.jsx        today's session list
    NutritionPage.jsx       Meals tab
    CalorieCalculator.jsx   "About you" strip at the top
    MealCard.jsx            one meal
    MealLog.jsx             today's meal log
```
