import React, { useEffect, useState } from "react";
import {
  getUsers,
  getExercises,
  getWorkouts,
  getWorkoutExercises,
  deleteWorkout,
} from "../api.js";

function ViewWorkouts() {
  const [workouts, setWorkouts] = useState([]);
  const [users, setUsers] = useState([]);
  const [exercises, setExercises] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const [u, e, w, wes] = await Promise.all([
        getUsers(),
        getExercises(),
        getWorkouts(),
        getWorkoutExercises(),
      ]);

      setUsers(u);
      setExercises(e);

      // Map exercises to workouts
      const exercisesMap = {};
      wes.forEach((ex) => {
        if (!exercisesMap[ex.workout_id]) exercisesMap[ex.workout_id] = [];
        exercisesMap[ex.workout_id].push(ex);
      });

      const detailed = w.map((workout) => ({
        ...workout,
        exercises: exercisesMap[workout.id] || [],
      }));

      setWorkouts(detailed);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch workouts.");
    } finally {
      setLoading(false);
    }
  };

  const getUserName = (id) =>
    users.find((u) => u.id === id)?.username || `User ${id}`;
  const getExerciseName = (id) =>
    exercises.find((e) => e.id === id)?.name || `Exercise ${id}`;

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
              <strong>Workout #{w.id}</strong> — {getUserName(w.user_id)} —{" "}
              {new Date(w.date).toLocaleDateString()}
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
                  <strong>{getExerciseName(ex.exercise_id)}</strong> — {ex.sets}{" "}
                  × {ex.reps} @ {ex.weight} kg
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
