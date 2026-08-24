import React, { useState } from "react";
import "./AIPlanner.css";

function AIPlanner() {
  const [formData, setFormData] = useState({
    subjects: "",
    studyHours: "",
    examDate: "",
    priority: "Medium",
    difficulty: "Medium",
  });

  const [generatedPlan, setGeneratedPlan] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleGeneratePlan = (e) => {
    e.preventDefault();

    if (
      !formData.subjects.trim() ||
      !formData.studyHours ||
      !formData.examDate
    ) {
      alert("Please fill in all required fields.");
      return;
    }

    setLoading(true);
    setGeneratedPlan(null);

    // Temporary frontend simulation.
    // This will be replaced by the Django + AI API in the next task.
    setTimeout(() => {
      const subjects = formData.subjects
        .split(",")
        .map((subject) => subject.trim())
        .filter(Boolean);

      const totalHours = Number(formData.studyHours);

      const hoursPerSubject =
        subjects.length > 0
          ? (totalHours / subjects.length).toFixed(1)
          : totalHours;

      const plan = subjects.map((subject, index) => ({
        day: index + 1,
        subject,
        duration: `${hoursPerSubject} hour`,
        activity:
          index % 2 === 0
            ? "Learn concepts + make short notes"
            : "Practice questions + revision",
      }));

      setGeneratedPlan(plan);
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="ai-planner-container">
      {/* HEADER */}
      <header className="ai-planner-header">
        <div className="ai-brand">
          <div className="ai-brand-icon">🤖</div>

          <div>
            <h1>AI Study Planner</h1>
            <p>Build a personalized study plan with AI</p>
          </div>
        </div>

        <button
          className="back-dashboard-btn"
          onClick={() => {
            window.location.href = "/dashboard";
          }}
        >
          ← Dashboard
        </button>
      </header>

      {/* HERO */}
      <section className="ai-planner-hero">
        <div className="hero-icon">🧠</div>

        <div>
          <h2>Let AI Plan Your Study</h2>

          <p>
            Tell us what you need to study, how much time you have, and when
            your exam is. AI will create a personalized study strategy for you.
          </p>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <div className="ai-planner-content">
        {/* FORM */}
        <section className="planner-form-card">
          <div className="section-title">
            <span>📚</span>

            <div>
              <h2>Study Information</h2>
              <p>Provide your study requirements</p>
            </div>
          </div>

          <form onSubmit={handleGeneratePlan}>
            {/* SUBJECTS */}
            <div className="form-group">
              <label htmlFor="subjects">
                Subjects / Topics <span>*</span>
              </label>

              <textarea
                id="subjects"
                name="subjects"
                value={formData.subjects}
                onChange={handleChange}
                placeholder="Example: DCCN, Operating System, AIML, DBMS"
                rows="4"
              />

              <small>
                Separate multiple subjects using commas.
              </small>
            </div>

            {/* STUDY HOURS */}
            <div className="form-group">
              <label htmlFor="studyHours">
                Available Study Time <span>*</span>
              </label>

              <div className="input-with-unit">
                <input
                  id="studyHours"
                  type="number"
                  name="studyHours"
                  value={formData.studyHours}
                  onChange={handleChange}
                  placeholder="4"
                  min="1"
                  max="24"
                />

                <span>hours / day</span>
              </div>
            </div>

            {/* EXAM DATE */}
            <div className="form-group">
              <label htmlFor="examDate">
                Exam / Target Date <span>*</span>
              </label>

              <input
                id="examDate"
                type="date"
                name="examDate"
                value={formData.examDate}
                onChange={handleChange}
              />
            </div>

            {/* PRIORITY + DIFFICULTY */}
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="priority">Priority</label>

                <select
                  id="priority"
                  name="priority"
                  value={formData.priority}
                  onChange={handleChange}
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="difficulty">Overall Difficulty</label>

                <select
                  id="difficulty"
                  name="difficulty"
                  value={formData.difficulty}
                  onChange={handleChange}
                >
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>
              </div>
            </div>

            {/* GENERATE BUTTON */}
            <button
              type="submit"
              className="generate-plan-btn"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="loading-spinner"></span>
                  Creating Your Plan...
                </>
              ) : (
                <>✨ Generate AI Study Plan</>
              )}
            </button>
          </form>
        </section>

        {/* PLAN PREVIEW */}
        <section className="plan-preview-card">
          <div className="section-title">
            <span>✨</span>

            <div>
              <h2>Your Study Plan</h2>
              <p>AI-generated personalized schedule</p>
            </div>
          </div>

          {!generatedPlan && !loading && (
            <div className="empty-plan">
              <div className="empty-plan-icon">🤖</div>

              <h3>Your personalized plan will appear here</h3>

              <p>
                Fill in your study information and click
                <strong> Generate AI Study Plan</strong>.
              </p>
            </div>
          )}

          {loading && (
            <div className="empty-plan">
              <div className="ai-loading-icon">🧠</div>

              <h3>AI is preparing your plan...</h3>

              <p>
                Analyzing your subjects, available time and target date.
              </p>
            </div>
          )}

          {generatedPlan && (
            <div className="generated-plan">
              <div className="plan-summary">
                <div>
                  <span>Subjects</span>
                  <strong>{generatedPlan.length}</strong>
                </div>

                <div>
                  <span>Daily Hours</span>
                  <strong>{formData.studyHours}h</strong>
                </div>

                <div>
                  <span>Priority</span>
                  <strong>{formData.priority}</strong>
                </div>
              </div>

              <div className="plan-list">
                {generatedPlan.map((item) => (
                  <div className="plan-item" key={item.day}>
                    <div className="plan-day">
                      Day {item.day}
                    </div>

                    <div className="plan-item-content">
                      <h3>{item.subject}</h3>

                      <p>{item.activity}</p>

                      <small>⏱ {item.duration}</small>
                    </div>
                  </div>
                ))}
              </div>

              <div className="plan-note">
                💡 This is currently a preview. In the next step, we will
                connect this page to your Django backend and real AI
                generation.
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default AIPlanner;