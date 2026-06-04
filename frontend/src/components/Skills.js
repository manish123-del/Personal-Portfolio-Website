import React, { useState, useEffect } from "react";
import { skillAPI } from "../api/api";

const Skills = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        const response = await skillAPI.getAll();
        setSkills(response.data.data || []);
        setError(null);
      } catch (err) {
        setError("Failed to load skills");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchSkills();
  }, []);

  if (loading) {
    return (
      <section
        id="skills"
        className="section"
        style={{ backgroundColor: "#f9fafb" }}
      >
        <div className="container">
          <div className="section-header">
            <h2>My Skills</h2>
          </div>
          <div className="loading">
            <div className="spinner"></div>
          </div>
        </div>
      </section>
    );
  }

  // Group skills by category
  const groupedSkills = {};
  skills.forEach((skill) => {
    if (!groupedSkills[skill.category]) {
      groupedSkills[skill.category] = [];
    }
    groupedSkills[skill.category].push(skill);
  });

  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header">
          <h2>My Skills</h2>
          <p>Technologies and tools I work with</p>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        {Object.keys(groupedSkills).length === 0 ? (
          <div style={{ textAlign: "center", padding: "2rem" }}>
            <p>Skills data will be displayed here</p>
          </div>
        ) : (
          <div className="skills-container">
            {Object.entries(groupedSkills).map(([category, categorySkills]) => (
              <div key={category} className="skill-category">
                <h3>{category}</h3>
                <div className="skill-list">
                  {categorySkills.map((skill) => (
                    <div key={skill._id} className="skill-item">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-level">{skill.proficiency}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Skills;
