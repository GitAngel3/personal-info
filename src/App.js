import React from "react";

import "./App.css";

function App() {
  // Personal Information
  const name = "Alex";
  const age = 20;
  const isStudent = true;

  // Hobbies Array
  const favoriteHobbies = ["Reading", "Hiking", "Coding"];

  // Heading background color
  const headingColor = "lightblue";

  // ---------- Using FOR LOOP ----------
  let hobbyListFor = [];
  for (let i = 0; i < favoriteHobbies.length; i++) {
    hobbyListFor.push(<li key={i}>{favoriteHobbies[i]}</li>);
  }

  // ---------- Button Click Function ----------
  function showMessage() {
    // Update message using basic JS
    document.getElementById("message").innerText =
      "Hello from React! I love my hobbies!";

    // Change heading background color
    document.getElementById("mainHeading").style.backgroundColor =
      headingColor;
  }

  return (
    <div className="container mt-5">

      {/* Heading */}
      <h1 id="mainHeading" className="text-center p-2">
        Personal Info & Hobbies
      </h1>

      {/* Bootstrap Card */}
      <div className="card mx-auto mt-4" style={{ width: "18rem" }}>
        <div className="card-body">
          <h5 className="card-title">Personal Details</h5>
          <p>Name: {name}</p>
          <p>Age: {age}</p>
          <p>Student: {isStudent.toString()}</p>
        </div>
      </div>

      {/* Hobbies Section */}
      <div className="mt-4">

        {/* Using FOR LOOP */}
        <h3>Hobbies (Using For Loop)</h3>
        <ul>{hobbyListFor}</ul>

        {/* Using MAP */}
        <h3>Hobbies (Using map())</h3>
        <ul>
          {favoriteHobbies.map((hobby, index) => (
            <li key={index}>{hobby}</li>
          ))}
        </ul>

        {/* Button */}
        <button className="btn btn-primary mt-3" onClick={showMessage}>
          Show Enthusiasm
        </button>

        {/* Message */}
        <p id="message" className="mt-3">
          Click the button to see my enthusiasm!
        </p>
      </div>
    </div>
  );
}

export default App;