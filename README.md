# FitFocus - Exercise & Meal Tracker

A small React + Bootstrap web app for my Programming Foundations class.
It has two pages:

1. **Workouts** - filter exercises by muscle group and equipment, add them to
   "Today's Session", and change the number of sets. It adds up calories burned,
   total sets and minutes.
2. **Nutrition & Calories** - type in weight, height, age, gender and activity
   level to get a daily calorie target (Mifflin-St Jeor formula), pick
   Maintenance or Fat Loss, then log Malaysian and Western meals with portion sizes.

The 4 cards at the top show the calorie target, calories burned, food eaten and
calories left for the day (target + burned - eaten).

## How to run it

You need [Node.js](https://nodejs.org) installed (version 20 or newer).

```bash
cd fitfocus
npm install      # downloads React, Bootstrap and Vite (only the first time)
npm run dev      # starts the app
```

Then open the link it prints (usually http://localhost:5173) in your browser.

## What I used

- **HTML / CSS** - `index.html` and `src/style.css` (my own colours on top of Bootstrap)
- **Bootstrap 5** - grid (`row`, `col-lg-8`), buttons, form inputs, progress bar
- **JavaScript** - arrays of objects, `map`, `filter`, `find`, `forEach`
- **React** - function components, props, and `useState`

## Files

```
src/
  main.jsx                  starts React and loads Bootstrap + my CSS
  App.jsx                   main component, holds the state and totals
  data.js                   list of exercises and meals
  style.css                 my styles
  components/
    Header.jsx              logo + tab buttons
    SummaryBar.jsx          the 4 summary cards
    FilterButtons.jsx       reusable row of filter pills
    WorkoutPage.jsx         page 1
    ExerciseCard.jsx        one exercise
    SessionPanel.jsx        today's session list
    NutritionPage.jsx       page 2
    CalorieCalculator.jsx   body details form + goal cards
    MealCard.jsx            one meal
    MealLog.jsx             today's meal log
```
