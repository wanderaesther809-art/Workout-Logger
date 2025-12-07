const API_URL = "http://localhost:8000"; // <- make sure this matches your FastAPI port

// ---- USERS ----
export async function getUsers() {
  const res = await fetch(`${API_URL}/users`);
  return res.json();
}

// ---- EXERCISES ----
export async function getExercises() {
  const res = await fetch(`${API_URL}/exercises`);
  return res.json();
}

// ---- PERSONAL BEST ----
export async function getPersonalBest(userId, exerciseId) {
  const res = await fetch(
    `${API_URL}/personal_best?user_id=${userId}&exercise_id=${exerciseId}`
  );
  return res.json();
}

// ---- LOG WORKOUT ----
export async function createWorkout(workoutData) {
  const res = await fetch(`${API_URL}/workouts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(workoutData),
  });
  return res.json();
}

export async function createWorkoutExercise(exerciseData) {
  const res = await fetch(`${API_URL}/workout_exercises`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(exerciseData),
  });
  return res.json();
}

// ---- GET ALL WORKOUTS ----
export async function getWorkouts() {
  const res = await fetch(`${API_URL}/workouts`);
  return res.json();
}

// ---- GET ALL WORKOUT EXERCISES ----
export async function getWorkoutExercises() {
  const res = await fetch(`${API_URL}/workout_exercises`);
  return res.json();
}

// ---- DELETE WORKOUT ----
export async function deleteWorkout(workoutId) {
  const res = await fetch(`${API_URL}/workouts/${workoutId}`, {
    method: "DELETE",
  });
  return res.json();
}
