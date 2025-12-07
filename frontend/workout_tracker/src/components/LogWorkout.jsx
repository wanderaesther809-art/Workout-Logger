import React, { useEffect, useState } from "react";
import {
  getUsers,
  getExercises,
  getWorkouts,
  createWorkout,
  createWorkoutExercise,
} from "../api.js";

function LogWorkout() {
  const [users, setUsers] = useState([]);
  const [exercises, setExercises] = useState([]);
  const [workouts, setWorkouts] = useState([]);
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [userId, setUserId] = useState("");
  const [exerciseId, setExerciseId] = useState("");
  const [weight, setWeight] = useState("");
  const [sets, setSets] = useState("");
  const [reps, setReps] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const [u, e, w] = await Promise.all([
          getUsers(),
          getExercises(),
          getWorkouts(),
        ]);
        setUsers(u);
        setExercises(e);
        setWorkouts(w);
      } catch (err) {
        console.error(err);
        alert("Failed to load users/exercises/workouts. Check backend.");
      }
    }
    load();
  }, []);

  const handleLog = async (e) => {
    e.preventDefault();

    // Validate inputs
    if (!userId || !exerciseId || !weight || !sets || !reps) {
      alert("Please fill in all fields with valid numbers!");
      return;
    }

    // Prevent negative or zero values
    if (weight <= 0 || sets <= 0 || reps <= 0) {
      alert("Weight, sets, and reps must be greater than 0.");
      return;
    }

    // Frontend check for duplicate workout
    const existing = workouts.find(
      (w) => w.user_id === parseInt(userId) && w.date === date
    );
    if (existing) {
      alert("A workout for this user on this date already exists!");
      return;
    }

    setLoading(true);
    try {
      const workoutPayload = { user_id: parseInt(userId), date };
      const workout = await createWorkout(workoutPayload);

      const wePayload = {
        workout_id: workout.id,
        exercise_id: parseInt(exerciseId),
        weight: Number(weight),
        sets: Number(sets),
        reps: Number(reps),
      };
      await createWorkoutExercise(wePayload);

      alert("Workout logged!");
      setExerciseId("");
      setWeight("");
      setSets("");
      setReps("");

      // Update local workouts state
      setWorkouts([...workouts, workout]);
    } catch (err) {
      console.error(err);
      alert(err?.message || "Could not log workout — see console.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>Log a Workout</h2>
      <form onSubmit={handleLog} className="form">
        <label>
          Date
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </label>
        <label>
          User
          <select
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            required
          >
            <option value="">-- select user --</option>
            {users.map((u) => (
              <option key={u.id} value={u.id}>
                {u.username}
              </option>
            ))}
          </select>
        </label>
        <label>
          Exercise
          <select
            value={exerciseId}
            onChange={(e) => setExerciseId(e.target.value)}
            required
          >
            <option value="">-- select exercise --</option>
            {exercises.map((ex) => (
              <option key={ex.id} value={ex.id}>
                {ex.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Weight
          <input
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            min="1"
            required
          />
        </label>
        <label>
          Sets
          <input
            type="number"
            value={sets}
            onChange={(e) => setSets(e.target.value)}
            min="1"
            required
          />
        </label>
        <label>
          Reps
          <input
            type="number"
            value={reps}
            onChange={(e) => setReps(e.target.value)}
            min="1"
            required
          />
        </label>
        <button type="submit" disabled={loading}>
          {loading ? "Logging..." : "Log Workout"}
        </button>
      </form>
    </div>
  );
}

export default LogWorkout;
