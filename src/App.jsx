import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [page, setPage] = useState("Dashboard");

  const [mood, setMood] = useState("");
  const [energy, setEnergy] = useState("");
  const [sleep, setSleep] = useState("");
  const [pain, setPain] = useState("");
  const [saved, setSaved] = useState(false);

  // Load saved check-in when the app starts
  useEffect(() => {
    const savedData = localStorage.getItem(
      "postpartum-checkin"
    );

    if (savedData) {
      const data = JSON.parse(savedData);

      setMood(data.mood || "");
      setEnergy(data.energy || "");
      setSleep(data.sleep || "");
      setPain(data.pain || "");
      setSaved(true);
    }
  }, []);

  const navItems = [
    ["Dashboard", "🏠"],
    ["Daily Check-in", "🌸"],
    ["Mental Wellness", "💗"],
    ["Recovery", "📊"],
    ["Reminders", "🔔"],
    ["Health Guidance", "🩺"],
  ];

  // Calculate wellness score
  const calculateScore = () => {
    let score = 50;

    if (mood === "Great") score += 20;
    else if (mood === "Good") score += 15;
    else if (mood === "Okay") score += 8;
    else if (mood === "Low") score -= 5;
    else if (mood === "Sad") score -= 10;

    if (energy === "High") score += 10;
    else if (energy === "Normal") score += 7;
    else if (energy === "Low") score += 2;

    const sleepHours = Number(sleep);

    if (sleepHours >= 7) score += 10;
    else if (sleepHours >= 5) score += 5;
    else if (sleepHours > 0) score -= 5;

    if (pain === "None") score += 10;
    else if (pain === "Mild") score += 5;
    else if (pain === "Moderate") score -= 5;
    else if (pain === "Severe") score -= 15;

    return Math.max(0, Math.min(100, score));
  };

  const wellnessScore = saved ? calculateScore() : 82;

  const getStatus = () => {
    if (wellnessScore >= 75) return "Low Concern";
    if (wellnessScore >= 50) return "Moderate Concern";
    return "Needs Attention";
  };

  // Save check-in
  const saveCheckIn = () => {
    const checkInData = {
      mood,
      energy,
      sleep,
      pain,
      date: new Date().toLocaleDateString(),
    };

    localStorage.setItem(
      "postpartum-checkin",
      JSON.stringify(checkInData)
    );

    setSaved(true);
  };

  // Clear saved check-in
  const clearCheckIn = () => {
    localStorage.removeItem("postpartum-checkin");

    setMood("");
    setEnergy("");
    setSleep("");
    setPain("");
    setSaved(false);

    setPage("Dashboard");
  };

  return (
    <div className="app">

      {/* SIDEBAR */}

      <aside className="sidebar">

        <div className="logo">

          <div className="logo-icon">
            ♡
          </div>

          <div>
            <h2>Postpartum</h2>
            <span>Guardian</span>
          </div>

        </div>


        <nav>

          {navItems.map(([name, icon]) => (

            <button
              key={name}
              className={`nav-item ${
                page === name ? "active" : ""
              }`}
              onClick={() => setPage(name)}
            >
              {icon} {name}
            </button>

          ))}

        </nav>


        <div className="sidebar-bottom">

          <button
            className={`nav-item ${
              page === "Settings" ? "active" : ""
            }`}
            onClick={() => setPage("Settings")}
          >
            ⚙️ Settings
          </button>

        </div>

      </aside>


      {/* MAIN CONTENT */}

      <main className="main-content">

        {/* HEADER */}

        <header className="top-header">

          <div>

            <p className="small-title">
              POSTPARTUM GUARDIAN 🌷
            </p>

            <h1>
              {page}
            </h1>

            <p className="subtitle">
              Your wellbeing matters. We're here with you.
            </p>

          </div>


          <div className="profile">

            <div className="profile-avatar">
              M
            </div>

            <div>
              <strong>Mother</strong>
              <span>My Profile</span>
            </div>

          </div>

        </header>


        {/* ================= DASHBOARD ================= */}

        {page === "Dashboard" && (

          <>

            <section className="welcome-banner">

              <div>

                <span className="banner-label">
                  🌸 YOUR WELLNESS MATTERS
                </span>

                <h2>
                  Take a moment for yourself today.
                </h2>

                <p>
                  A healthy mother means a healthy family.
                  Check in with yourself and see how you're doing.
                </p>

                <button
                  className="primary-button"
                  onClick={() =>
                    setPage("Daily Check-in")
                  }
                >
                  {saved
                    ? "Update Daily Check-in →"
                    : "Start Daily Check-in →"}
                </button>

              </div>


              <div className="banner-heart">
                ♡
              </div>

            </section>


            {/* STATS */}

            <section className="stats-grid">

              <div className="stat-card">

                <div className="stat-icon pink">
                  💗
                </div>

                <div>

                  <span>
                    Wellness Score
                  </span>

                  <strong>
                    {wellnessScore}%
                  </strong>

                </div>

              </div>


              <div className="stat-card">

                <div className="stat-icon purple">
                  😊
                </div>

                <div>

                  <span>
                    Mood
                  </span>

                  <strong>
                    {mood || "Not checked"}
                  </strong>

                </div>

              </div>


              <div className="stat-card">

                <div className="stat-icon peach">
                  😴
                </div>

                <div>

                  <span>
                    Sleep
                  </span>

                  <strong>
                    {sleep
                      ? `${sleep} hrs`
                      : "Not checked"}
                  </strong>

                </div>

              </div>


              <div className="stat-card">

                <div className="stat-icon rose">
                  🔥
                </div>

                <div>

                  <span>
                    Check-in Status
                  </span>

                  <strong>
                    {saved ? "Completed" : "Pending"}
                  </strong>

                </div>

              </div>

            </section>


            {/* DASHBOARD CARDS */}

            <section className="dashboard-grid">

              <div className="dashboard-card">

                <div className="card-header">

                  <div>

                    <span className="card-label">
                      TODAY
                    </span>

                    <h3>
                      How are you feeling?
                    </h3>

                  </div>

                  <span className="card-icon">
                    🌸
                  </span>

                </div>


                <p className="card-description">

                  {saved
                    ? "Your latest check-in has been saved."
                    : "Complete your daily check-in to track your wellbeing."}

                </p>


                <button
                  className="primary-button"
                  onClick={() =>
                    setPage("Daily Check-in")
                  }
                >
                  {saved
                    ? "Update Check-in →"
                    : "Complete Check-in →"}
                </button>

              </div>


              <div className="dashboard-card">

                <div className="card-header">

                  <div>

                    <span className="card-label">
                      WELLNESS STATUS
                    </span>

                    <h3>
                      {getStatus()}
                    </h3>

                  </div>

                  <span className="status-badge">
                    {wellnessScore >= 75
                      ? "Low Concern"
                      : wellnessScore >= 50
                      ? "Moderate"
                      : "Attention"}
                  </span>

                </div>


                <div className="progress-section">

                  <div className="progress-circle">

                    <strong>
                      {wellnessScore}
                    </strong>

                    <span>
                      /100
                    </span>

                  </div>


                  <div>

                    <p>
                      Your score is based on
                      your latest wellness check-in.
                    </p>

                    <span className="updated">
                      {saved
                        ? "Saved on this device"
                        : "Complete a check-in to update"}
                    </span>

                  </div>

                </div>

              </div>

            </section>

          </>

        )}


        {/* ================= DAILY CHECK-IN ================= */}

        {page === "Daily Check-in" && (

          <section className="dashboard-card">

            {!saved ? (

              <>

                <span className="card-label">
                  DAILY WELLNESS CHECK
                </span>

                <h3>
                  How are you feeling today? 🌸
                </h3>

                <p className="card-description">
                  Take a moment for yourself.
                  Your answers help you track your wellbeing.
                </p>


                {/* MOOD */}

                <h4>
                  1. How is your mood today?
                </h4>

                <div className="mood-options">

                  {[
                    ["Great", "😄"],
                    ["Good", "🙂"],
                    ["Okay", "😐"],
                    ["Low", "😔"],
                    ["Sad", "😢"],
                  ].map(([name, emoji]) => (

                    <button
                      key={name}
                      onClick={() => setMood(name)}
                      style={{
                        borderColor:
                          mood === name
                            ? "#db2777"
                            : undefined,
                        background:
                          mood === name
                            ? "#fce7f3"
                            : undefined,
                      }}
                    >
                      {emoji}
                      <span>{name}</span>
                    </button>

                  ))}

                </div>


                {/* ENERGY */}

                <h4>
                  2. How is your energy level?
                </h4>

                <div className="mood-options">

                  {[
                    ["High", "⚡"],
                    ["Normal", "🙂"],
                    ["Low", "🪫"],
                  ].map(([name, emoji]) => (

                    <button
                      key={name}
                      onClick={() => setEnergy(name)}
                      style={{
                        borderColor:
                          energy === name
                            ? "#db2777"
                            : undefined,
                        background:
                          energy === name
                            ? "#fce7f3"
                            : undefined,
                      }}
                    >
                      {emoji}
                      <span>{name}</span>
                    </button>

                  ))}

                </div>


                {/* SLEEP */}

                <h4>
                  3. How many hours did you sleep?
                </h4>

                <input
                  type="number"
                  min="0"
                  max="24"
                  step="0.5"
                  value={sleep}
                  onChange={(e) =>
                    setSleep(e.target.value)
                  }
                  placeholder="Example: 7.5"
                  style={{
                    width: "100%",
                    padding: "14px",
                    borderRadius: "12px",
                    border: "1px solid #f8d8e7",
                    outline: "none",
                    fontSize: "14px",
                    marginBottom: "20px",
                  }}
                />


                {/* PAIN */}

                <h4>
                  4. What is your pain level?
                </h4>

                <div className="mood-options">

                  {[
                    ["None", "😊"],
                    ["Mild", "🙂"],
                    ["Moderate", "😐"],
                    ["Severe", "😣"],
                  ].map(([name, emoji]) => (

                    <button
                      key={name}
                      onClick={() => setPain(name)}
                      style={{
                        borderColor:
                          pain === name
                            ? "#db2777"
                            : undefined,
                        background:
                          pain === name
                            ? "#fce7f3"
                            : undefined,
                      }}
                    >
                      {emoji}
                      <span>{name}</span>
                    </button>

                  ))}

                </div>


                <button
                  className="primary-button"
                  onClick={saveCheckIn}
                  disabled={!mood}
                >
                  Save Today's Check-in 💗
                </button>

                {!mood && (

                  <p
                    style={{
                      color: "#be185d",
                      fontSize: "12px",
                      marginTop: "10px",
                    }}
                  >
                    Please select your mood before saving.
                  </p>

                )}

              </>

            ) : (

              <div
                style={{
                  textAlign: "center",
                  padding: "30px",
                }}
              >

                <div
                  style={{
                    fontSize: "60px",
                    marginBottom: "15px",
                  }}
                >
                  🌸
                </div>

                <h3>
                  Check-in saved successfully!
                </h3>

                <p className="card-description">
                  Your latest check-in is saved on this device.
                </p>


                <div className="mini-card">

                  <div className="mini-icon">
                    💗
                  </div>

                  <div>

                    <h4>
                      Your Wellness Score
                    </h4>

                    <p>
                      {wellnessScore}/100
                    </p>

                  </div>

                </div>


                <br />


                <button
                  className="secondary-button"
                  onClick={() => setSaved(false)}
                >
                  Update Today's Check-in
                </button>


                <br />
                <br />


                <button
                  className="primary-button"
                  onClick={() =>
                    setPage("Dashboard")
                  }
                >
                  Back to Dashboard →
                </button>

              </div>

            )}

          </section>

        )}


        {/* ================= MENTAL WELLNESS ================= */}

        {page === "Mental Wellness" && (

          <section className="dashboard-card">

            <span className="card-label">
              MENTAL WELLNESS
            </span>

            <h3>
              Your emotional wellbeing matters 💗
            </h3>

            <p className="card-description">
              Track your mood and emotional wellbeing.
              This is a wellness-support feature and
              not a medical diagnosis.
            </p>


            <div className="stats-grid">

              <div className="stat-card">

                <div className="stat-icon pink">
                  😊
                </div>

                <div>

                  <span>
                    Current Mood
                  </span>

                  <strong>
                    {mood || "Not checked"}
                  </strong>

                </div>

              </div>


              <div className="stat-card">

                <div className="stat-icon purple">
                  🧘
                </div>

                <div>

                  <span>
                    Energy
                  </span>

                  <strong>
                    {energy || "Not checked"}
                  </strong>

                </div>

              </div>

            </div>

          </section>

        )}


        {/* ================= RECOVERY ================= */}

        {page === "Recovery" && (

          <section className="dashboard-card">

            <span className="card-label">
              RECOVERY
            </span>

            <h3>
              Your recovery journey 🌷
            </h3>

            <p className="card-description">
              Your latest wellness information
              is shown below.
            </p>


            <div className="progress-section">

              <div className="progress-circle">

                <strong>
                  {wellnessScore}
                </strong>

                <span>
                  /100
                </span>

              </div>


              <div>

                <p>
                  Current status:
                  {" "}
                  <strong>
                    {getStatus()}
                  </strong>
                </p>

                <span className="updated">
                  Keep checking in regularly.
                </span>

              </div>

            </div>

          </section>

        )}


        {/* ================= REMINDERS ================= */}

        {page === "Reminders" && (

          <section className="dashboard-card">

            <span className="card-label">
              REMINDERS
            </span>

            <h3>
              Today's reminders 🔔
            </h3>

            <p className="card-description">
              Keep track of your recovery routine.
            </p>


            <div className="mini-card">

              <div className="mini-icon">
                💧
              </div>

              <div>

                <h4>
                  Stay Hydrated
                </h4>

                <p>
                  Remember to drink water regularly.
                </p>

              </div>

            </div>


            <br />


            <div className="mini-card">

              <div className="mini-icon">
                💊
              </div>

              <div>

                <h4>
                  Medication
                </h4>

                <p>
                  Follow instructions from your healthcare professional.
                </p>

              </div>

            </div>


            <br />


            <div className="mini-card">

              <div className="mini-icon">
                🩺
              </div>

              <div>

                <h4>
                  Healthcare Follow-up
                </h4>

                <p>
                  Keep track of scheduled healthcare visits.
                </p>

              </div>

            </div>

          </section>

        )}


        {/* ================= HEALTH GUIDANCE ================= */}

        {page === "Health Guidance" && (

          <section className="dashboard-card">

            <span className="card-label">
              HEALTH GUIDANCE
            </span>

            <h3>
              Postpartum health information 🩺
            </h3>

            <p className="card-description">
              Learn about postpartum recovery,
              healthy habits and warning signs.
            </p>


            <div className="mini-card">

              <div className="mini-icon">
                🌸
              </div>

              <div>

                <h4>
                  Recovery Tips
                </h4>

                <p>
                  General educational information
                  about postpartum wellbeing.
                </p>

              </div>

            </div>


            <br />


            <div className="mini-card">

              <div className="mini-icon">
                🚨
              </div>

              <div>

                <h4>
                  Warning Signs
                </h4>

                <p>
                  Seek professional medical care
                  for severe or concerning symptoms.
                </p>

              </div>

            </div>

          </section>

        )}


        {/* ================= SETTINGS ================= */}

        {page === "Settings" && (

          <section className="dashboard-card">

            <span className="card-label">
              SETTINGS
            </span>

            <h3>
              Account Settings ⚙️
            </h3>

            <p className="card-description">
              Manage your Postpartum Guardian preferences.
            </p>


            <div className="mini-card">
              👤 Profile Settings
            </div>

            <br />

            <div className="mini-card">
              🔔 Notification Settings
            </div>

            <br />

            <div className="mini-card">
              🔒 Privacy & Security
            </div>


            <br />


            <button
              className="secondary-button"
              onClick={clearCheckIn}
            >
              Clear Saved Check-in
            </button>

          </section>

        )}

      </main>

    </div>
  );
}

export default App;