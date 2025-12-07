import React, { useEffect, useState } from "react";
import { getUsers, getExercises, getPersonalBest } from "../api.js";

function PersonalBest() {
  const [users, setUsers] = useState([]);
  const [exercises, setExercises] = useState([]);
  const [userId, setUserId] = useState("");
  const [exerciseId, setExerciseId] = useState("");
  const [pb, setPb] = useState(null);
  const [loading, setLoading] = useState(false);

  // Load users and exercises once
  useEffect(() => {
    async function load() {
      try {
        const [u, e] = await Promise.all([getUsers(), getExercises()]);
        setUsers(u);
        setExercises(e);
      } catch (err) {
        console.error(err);
        alert("Failed to load users or exercises. Check backend.");
      }
    }
    load();
  }, []);

  // Fetch personal best from backend
  const fetchPB = async () => {
    if (!userId || !exerciseId) {
      alert("Please select a user and an exercise.");
      return;
    }

    setLoading(true);
    try {
      const result = await getPersonalBest(Number(userId), Number(exerciseId));
      console.log("PB fetch result:", result); // Debug backend response
      // Set PB even if weight/sets/reps are 0
      if (
        result &&
        "weight" in result &&
        "sets" in result &&
        "reps" in result
      ) {
        setPb(result);
      } else {
        setPb(null);
      }
    } catch (err) {
      console.error(err);
      setPb(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>Personal Best</h2>

      <label>
        User
        <select value={userId} onChange={(e) => setUserId(e.target.value)}>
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
        >
          <option value="">-- select exercise --</option>
          {exercises.map((ex) => (
            <option key={ex.id} value={ex.id}>
              {ex.name}
            </option>
          ))}
        </select>
      </label>

      <button onClick={fetchPB} disabled={loading}>
        {loading ? "Fetching..." : "Get PB"}
      </button>

      {pb ? (
        <div>
          <p>
            <strong>Weight:</strong> {pb.weight ?? 0} kg
          </p>
          <p>
            <strong>Sets:</strong> {pb.sets ?? 0} • <strong>Reps:</strong>{" "}
            {pb.reps ?? 0}
          </p>
          <p>
            <strong>Workout ID:</strong> {pb.workout_id ?? "-"}
          </p>
        </div>
      ) : (
        <p>No PB found for this user & exercise.</p>
      )}
    </div>
  );
}

export default PersonalBest;
