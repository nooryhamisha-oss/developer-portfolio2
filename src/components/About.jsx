import { useState } from "react";

function About(){

  const [mood, setMood] = useState("");

  return(
    <section className="container">

      <h2>About Me</h2>

      <div
        style={styles.avatar}
      >
        {mood}
      </div>

      <p>
        
        I am a passionate Full-Stack Developer in training, Journalism student, and digital creator with a strong interest in technology, software development, and innovation.

        I am currently learning modern web development and continuously improving my skills in building responsive, user-friendly, and efficient web applications. I enjoy exploring new technologies, solving problems, and turning ideas into practical digital solutions.

        My background in journalism has strengthened my communication, research, and storytelling abilities, allowing me to approach projects with both technical and creative perspectives.

        I am committed to continuous learning and professional growth, with the goal of becoming a skilled Full-Stack Developer and contributing to meaningful projects that make a positive impact.
      </p>

    </section>
  );
}

const styles = {
  avatar:{
    fontSize:"80px",
    margin:"20px 0"
  }
};

export default About;