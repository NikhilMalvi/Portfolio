import React, { useEffect, useRef, useState } from "react";
import Quill from "quill";
import "quill/dist/quill.snow.css";
import "./AddProject.css";
import { IoCloudUploadOutline } from "react-icons/io5";

const SKILL_OPTIONS = [
  "Frontend",
  "Backend",
  "Full Stack",
  "UI/UX",
  "WordPress",
  "Mobile App",
];

const AddProject = () => {
  // Individual states
  const [projectImage, setProjectImage] = useState(null);
  const [projectTitle, setProjectTitle] = useState("");
  const [projectDescription, setProjectDescription] = useState("");
  const [projectTools, setProjectTools] = useState([]);
  const [toolInput, setToolInput] = useState("");
  const [projectSkills, setProjectSkills] = useState([]);
  const [projectWebsite, setProjectWebsite] = useState("");
  const [projectLocation, setProjectLocation] = useState("");

  // Quill
  const quillRef = useRef(null);
  const quillContainerRef = useRef(null);

  // File input
  const fileInputRef = useRef(null);

  // Init Quill
  useEffect(() => {
    if (!quillRef.current && quillContainerRef.current) {
      quillRef.current = new Quill(quillContainerRef.current, {
        theme: "snow",
        placeholder: "Write project description...",
      });

      quillRef.current.on("text-change", () => {
        setProjectDescription(quillRef.current.root.innerHTML);
      });
    }
  }, []);

  // Image upload
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setProjectImage(URL.createObjectURL(file));
  };

  // Add tools as tags
  const handleToolKeyDown = (e) => {
    if (e.key === "Enter" && toolInput.trim() !== "") {
      e.preventDefault();
      const value = toolInput.trim();
      if (!projectTools.includes(value)) {
        setProjectTools((prev) => [...prev, value]);
      }
      setToolInput("");
    }
  };

  // Toggle skills checkbox
  const toggleSkill = (skill) => {
    setProjectSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  // Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !projectImage ||
      !projectTitle.trim() ||
      !projectDescription.trim() ||
      projectTools.length === 0 ||
      projectSkills.length === 0
    ) {
      alert("Please fill all required fields (*)");
      return;
    }

    const projectData = {
      image: projectImage,
      title: projectTitle,
      description: projectDescription,
      tools: projectTools,
      skills: projectSkills,
      website: projectWebsite,
      location: projectLocation,
    };

    console.log("Saved Project Data 👉", projectData);
    alert("Project saved in variable (check console).");
  };

  return (
    <section className="projectAdminWrapper">
      <form className="projectAdminContainer" onSubmit={handleSubmit}>
        <h2 className="projectHeading">Add New Project</h2>

        <div className="projectGrid">
          {/* LEFT COLUMN – FORM FIELDS */}
          <div className="projectMain">
            {/* TITLE */}
            <div className="projectRow">
              <label className="projectLabel">Project Title *</label>
              <input
                className="projectInput"
                type="text"
                placeholder="Enter project title"
                value={projectTitle}
                onChange={(e) => setProjectTitle(e.target.value)}
              />
            </div>

            {/* WEBSITE + LOCATION (2 columns inside left) */}
            <div className="projectRow projectRowTwoCol">
              <div className="projectCol">
                <label className="projectLabel">Website Link</label>
                <input
                  className="projectInput"
                  type="text"
                  placeholder="https://example.com"
                  value={projectWebsite}
                  onChange={(e) => setProjectWebsite(e.target.value)}
                />
              </div>
              <div className="projectCol">
                <label className="projectLabel">Location</label>
                <input
                  className="projectInput"
                  type="text"
                  placeholder="Ahmedabad, India"
                  value={projectLocation}
                  onChange={(e) => setProjectLocation(e.target.value)}
                />
              </div>
            </div>

            {/* TOOLS */}
            <div className="projectRow">
              <label className="projectLabel">Tools (Tags) *</label>
              <input
                className="projectInput"
                type="text"
                placeholder="Type tool and press Enter (e.g. React)"
                value={toolInput}
                onChange={(e) => setToolInput(e.target.value)}
                onKeyDown={handleToolKeyDown}
              />
              <div className="toolTagList">
                {projectTools.map((tool, idx) => (
                  <span key={idx} className="toolTag">
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* SKILLS */}
            <div className="projectRow">
              <label className="projectLabel">Skills (Category) *</label>
              <div className="skillsCheckboxGroup">
                {SKILL_OPTIONS.map((skill) => (
                  <label className="skillCheckbox" key={skill}>
                    <input
                      type="checkbox"
                      checked={projectSkills.includes(skill)}
                      onChange={() => toggleSkill(skill)}
                    />
                    <span>{skill}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* DESCRIPTION */}
            <div className="projectRow">
              <label className="projectLabel">Project Description *</label>
              <div ref={quillContainerRef} className="projectQuillWrapper" />
            </div>
          </div>

          {/* RIGHT COLUMN – IMAGE UPLOAD */}
          <div className="projectSide">
            <label className="projectLabel">Project Image *</label>
            <div
              className="projectUploadBox"
              onClick={() => fileInputRef.current.click()}
            >
              {projectImage ? (
                <img
                  src={projectImage}
                  alt="project"
                  className="projectUploadPreview"
                />
              ) : (
                <div className="projectUploadPlaceholder">
                  <IoCloudUploadOutline size={30} />
                  <p>Click to upload image</p>
                </div>
              )}
            </div>
            <input
              type="file"
              hidden
              ref={fileInputRef}
              onChange={handleImageUpload}
            />
          </div>
        </div>

        <button className="projectSaveBtn">Save Project</button>
      </form>
    </section>
  );
};

export default AddProject;
