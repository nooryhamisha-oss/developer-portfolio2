const skills = [
  {
    name: "HTML",
    level: "95%"
  },

  {
    name: "CSS",
    level: "90%"
  },

  {
    name: "JavaScript",
    level: "85%"
  },

  {
    name: "React",
    level: "80%"
  }
];

function Skills(){

  return(

    <section className="container">

      <h2 style={styles.heading}>
        Skills Section
      </h2>

      {
        skills.map((skill, index) => (

          <div
            key={index}
            style={styles.skillBox}
          >

            <div style={styles.skillHeader}>

              <h3>{skill.name}</h3>

              <span>{skill.level}</span>

            </div>

            <div style={styles.progressBackground}>

              <div
                style={{
                  ...styles.progressBar,
                  width: skill.level
                }}
              >

              </div>

            </div>

          </div>

        ))
      }

    </section>

  );
}

const styles = {

  heading:{
    fontSize:"40px",
    marginBottom:"40px"
  },

  skillBox:{
    marginBottom:"25px"
  },

  skillHeader:{
    display:"flex",
    justifyContent:"space-between",
    marginBottom:"10px"
  },

  progressBackground:{
    width:"100%",
    height:"20px",
    background:"#334155",
    borderRadius:"20px",
    overflow:"hidden"
  },

  progressBar:{
    height:"100%",
    background:"#38bdf8",
    borderRadius:"20px",
    transition:"1s"
  }

};

export default Skills;