import React from "react";
import LogWorkout from "./components/LogWorkout.jsx";
import ViewWorkouts from "./components/ViewWorkouts.jsx";
import PersonalBest from "./components/PersonalBest.jsx";

function App() {
  return (
    <div className="container">
      <h1>Workout Logger</h1>
      <div className="grid">
        <div className="col">
          <LogWorkout />
        </div>
        <div className="col">
          <ViewWorkouts />
          <PersonalBest />
        </div>
      </div>
    </div>
  );
}

export default App;
