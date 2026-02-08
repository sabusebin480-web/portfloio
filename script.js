// Firebase imports
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-app.js";
import { getDatabase, ref, push } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-database.js";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDoSgRgKF77unAxcLZV5gifp3F0fyuRW3Y",
  authDomain: "portfolio-44f04.firebaseapp.com",
  databaseURL: "https://portfolio-44f04-default-rtdb.firebaseio.com",
  projectId: "portfolio-44f04",
  storageBucket: "portfolio-44f04.firebasestorage.app",
  messagingSenderId: "552159547501",
  appId: "1:552159547501:web:c6e7c02f5b1f5257ea2f64"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

// Form submission
const feedbackForm = document.getElementById("feedbackForm");

feedbackForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  // Reference to database
  const feedbackRef = ref(database, "feedback");

  // Push data
  push(feedbackRef, {
    name: name,
    email: email,
    message: message,
    timestamp: new Date().toISOString()
  })
  .then(() => {
    alert("Thank you! Your feedback has been submitted.");
    feedbackForm.reset();
  })
  .catch((error) => {
    alert("Error submitting feedback. Please try again.");
    console.error(error);
  });
});
