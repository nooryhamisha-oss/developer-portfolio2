import { useEffect, useState } from "react";

function ProjectUpdates(){

  const [updates, setUpdates] = useState([

    "Portfolio project started 🚀"

  ]);

  useEffect(() => {

    const interval = setInterval(() => {

      setUpdates((prev) => [

        ...prev,

        "New project update at " +
        new Date().toLocaleTimeString()

      ]);

    }, 15000);

    return () => clearInterval(interval);

  }, []);

  return(

    <section className="container">

      <h2 style={styles.heading}>
        Live Project Updates
      </h2>

      <div style={styles.box}>

        {
          updates.map((update, index) => (

            <p
              key={index}
              style={styles.update}
            >
              {update}
            </p>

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

  box:{
    background:"#1e293b",
    padding:"20px",
    borderRadius:"15px"
  },

  update:{
    marginBottom:"15px"
  }

};

export default ProjectUpdates;