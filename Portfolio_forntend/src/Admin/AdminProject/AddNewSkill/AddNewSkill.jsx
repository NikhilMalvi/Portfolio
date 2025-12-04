import React, { useState, useEffect } from "react";
import "./AddNewSkill.css";

const PARENT_SKILLS = [
  "JavaScript",
  "React.js",
  "Node.js",
  "CSS",
  "HTML",
  "WordPress",
  "MongoDB",
];

const AddNewSkill = () => {
  const [skillName, setSkillName] = useState("");
  const [skillSlug, setSkillSlug] = useState("");
  const [parentSkill, setParentSkill] = useState("");

  // Auto Slug
  useEffect(() => {
    setSkillSlug(skillName.toLowerCase().replace(/\s+/g, "-"));
  }, [skillName]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!skillName.trim() || !skillSlug.trim()) {
      alert("Please fill required fields (*)");
      return;
    }

    const skillData = {
      name: skillName,
      slug: skillSlug,
      parent: parentSkill || null,
    };

    console.log("📦 Saved Skill:", skillData);
    alert("Skill saved — check console.");
  };

  return (
    <section className="adminSkillWrapper">
      <form className="adminSkillContainer" onSubmit={handleSubmit}>
        <h2 className="adminSkillHeading">Add New Skill</h2>

        <div className="adminSkillGrid">
          {/* LEFT Side */}
          <div className="skillMain">
            <div className="skillRow">
              <label className="skillLabel">Skill Name *</label>
              <input
                type="text"
                className="skillInput"
                placeholder="e.g. React.js"
                value={skillName}
                onChange={(e) => setSkillName(e.target.value)}
              />
            </div>

            <div className="skillRow">
              <label className="skillLabel">Skill Slug *</label>
              <input
                type="text"
                className="skillInput"
                placeholder="react-js"
                value={skillSlug}
                onChange={(e) => setSkillSlug(e.target.value)}
              />
            </div>

            <div className="skillRow">
              <label className="skillLabel">Parent Skill (Optional)</label>
              <select
                className="skillInput"
                value={parentSkill}
                onChange={(e) => setParentSkill(e.target.value)}
              >
                <option value="">None</option>
                {PARENT_SKILLS.map((skill) => (
                  <option key={skill} value={skill}>
                    {skill}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Right preview */}
          <div className="skillSide">
            <div className="previewBox">
              <p>Skill Preview</p>
              <h4>{skillName || "Skill Name"}</h4>
              <small>{skillSlug}</small>

              {parentSkill && <span className="previewTag">{parentSkill}</span>}
            </div>
          </div>
        </div>

        <button className="skillSaveBtn">Save Skill</button>
      </form>
    </section>
  );
};

export default AddNewSkill;
