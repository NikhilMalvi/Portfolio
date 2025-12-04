import React, { useEffect, useState } from "react";
import "./AllProjects.css";
import { useNavigate } from "react-router-dom";

const DUMMY_PROJECTS = [
  {
    id: 1,
    title: "Portfolio Website",
    image: "https://via.placeholder.com/120x80?text=Project+1",
    skills: ["Frontend", "UI/UX"],
    tools: ["React", "Tailwind CSS"],
  },
  {
    id: 2,
    title: "E-commerce Store",
    image: "https://via.placeholder.com/120x80?text=Project+2",
    skills: ["Full Stack"],
    tools: ["React", "Node.js", "MongoDB"],
  },
  {
    id: 3,
    title: "WordPress Business Site",
    image: "https://via.placeholder.com/120x80?text=Project+3",
    skills: ["WordPress", "Frontend"],
    tools: ["Elementor", "CSS"],
  },
];

const AllProjects = () => {
  const [projects, setProjects] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    setProjects(DUMMY_PROJECTS);
  }, []);

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this?")) return;
    setProjects((prev) => prev.filter((p) => p.id !== id));
  };

  const filteredProjects = projects.filter((p) =>
    p.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section className="projectListWrapper">
      <div className="projectListContainer">
        <h2 className="projectListHeading">All Projects</h2>

        {/* Search + Filter UI */}
        <div className="filterBar">
          <input
            type="text"
            placeholder="Search by name..."
            className="searchInput"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />

          <select className="filterSelect">
            <option value="">Sort: Default</option>
            <option value="A-Z">Name A-Z</option>
            <option value="Z-A">Name Z-A</option>
          </select>
        </div>

        {filteredProjects.length === 0 ? (
          <p className="emptyMsg">No projects found.</p>
        ) : (
          <table className="projectTable">
            <thead>
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Skills</th>
                <th>Tools</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredProjects.map((p) => (
                <tr key={p.id}>
                  <td>
                    <img src={p.image} alt={p.title} className="tableImg" />
                  </td>

                  <td>{p.title}</td>

                  <td>
                    <div className="tagRow">
                      {p.skills.map((s, i) => (
                        <span key={i} className="tag">
                          {s}
                        </span>
                      ))}
                    </div>
                  </td>

                  <td>
                    <div className="tagRow">
                      {p.tools.map((t, i) => (
                        <span key={i} className="tag tool">
                          {t}
                        </span>
                      ))}
                    </div>
                  </td>

                  <td className="actionCell">
                    <button
                      onClick={() => navigate(`/admin/edit-project/${p.id}`)}
                      className="editBtn"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(p.id)}
                      className="deleteBtn"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
};

export default AllProjects;
