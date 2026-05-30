import { useState } from "react";

import projectsData from "../data/projects";

function Projects(){

  const [filter, setFilter] = useState("All");

  const filteredProjects =
    filter === "All"
    ? projectsData
    : projectsData.filter(
        (project) => project.tech === filter
      );

  return(

    <section className="container">

      <h2 style={styles.heading}>
        Projects Section
      </h2>

      <div style={styles.buttons}>

        <button
          onClick={() => setFilter("All")}
          style={styles.btn}
        >
          All
        </button>

        <button
          onClick={() => setFilter("React")}
          style={styles.btn}
        >
          React
        </button>

        <button
          onClick={() => setFilter("JavaScript")}
          style={styles.btn}
        >
          JavaScript
        </button>

      </div>

      <div style={styles.grid}>

        {
          filteredProjects.map((project) => (

            <div
              key={project.id}
              style={styles.card}
              className="card-hover"
            >

              <img
                src={project.image}
                alt={project.title}
                style={styles.image}
              />

              <h3>
                {project.title}
              </h3>

              <p>
                {project.description}
              </p>

              <small>
                {project.tech}
              </small>

              {
                project.featured && (
                  <p style={styles.badge}>
                    🌟 Featured Project
                  </p>
                )
              }

            </div>

          ))
        }

      </div>

    </section>

  );
}

const styles = {

  heading:{
    fontSize:"40px",
    marginBottom:"30px"
  },

  buttons:{
    display:"flex",
    gap:"15px",
    marginBottom:"30px"
  },

  btn:{
    padding:"10px 20px",
    borderRadius:"8px"
  },

  grid:{
    display:"grid",
    gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))",
    gap:"20px"
  },

  card:{
    background:"#1e293b",
    padding:"20px",
    borderRadius:"15px",
    transition:"0.5s"
  },

  image:{
    width:"100%",
    borderRadius:"10px",
    marginBottom:"15px"
  },

  badge:{
    marginTop:"10px",
    color:"gold"
  }

};

export default Projects;