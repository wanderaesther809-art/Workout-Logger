import React, { useEffect, useState } from "react";
import {
  getWorkouts,
  getWorkoutExercises,
  getUsers,
  getExercises,
  deleteWorkout,
} from "../api.js";

function ViewWorkouts() {
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchAll = async () => {
    setLoading(true);
    try {
      // Fetch workouts, workout_exercises, users, and exercises
      const [w, wes, usersList, exercisesList] = await Promise.all([
        getWorkouts(),
        getWorkoutExercises(),
        getUsers(),
        getExercises(),
      ]);

      // Map exercises by workout
      const exercisesMap = {};
      wes.forEach((ex) => {
        if (!exercisesMap[ex.workout_id]) exercisesMap[ex.workout_id] = [];
        exercisesMap[ex.workout_id].push(ex);
      });

      // Map user IDs to usernames
      const usersMap = {};
      usersList.forEach((u) => (usersMap[u.id] = u.username));

      // Map exercise IDs to names
      const exercisesNameMap = {};
      exercisesList.forEach((ex) => (exercisesNameMap[ex.id] = ex.name));

      // Combine data
      const detailed = w.map((workout) => ({
        ...workout,
        username: usersMap[workout.user_id] || "Unknown User",
        exercises: (exercisesMap[workout.id] || []).map((ex) => ({
          ...ex,
          exercise_name: exercisesNameMap[ex.exercise_id] || "Unknown Exercise",
        })),
      }));

      setWorkouts(detailed);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch workouts.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this workout?"))
      return;
    try {
      await deleteWorkout(id);
      fetchAll();
    } catch (err) {
      console.error(err);
      alert("Failed to delete workout.");
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  return (
    <div className="card">
      <h2>All Workouts</h2>
      <button onClick={fetchAll} disabled={loading}>
        {loading ? "Loading..." : "Refresh"}
      </button>
      {workouts.length === 0 ? (
        <p>No workouts logged yet.</p>
      ) : (
        workouts.map((w) => (
          <div key={w.id} className="workout">
            <div>
              <strong>Workout #{w.id}</strong> — {w.username} —{" "}
              {new Date(w.date).toLocaleString()}
              <button
                style={{ marginLeft: "10px" }}
                onClick={() => handleDelete(w.id)}
              >
                Delete
              </button>
            </div>
            <ul>
              {w.exercises.map((ex) => (
                <li key={ex.id}>
                  <strong>{ex.exercise_name}</strong> — {ex.sets} × {ex.reps} @{" "}
                  {ex.weight} kg
                </li>
              ))}
            </ul>
          </div>
        ))
      )}
    </div>
  );
}

export default ViewWorkouts;
