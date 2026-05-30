import { useState, useEffect } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/projects";
import Contact from "./components/contact";
import Feedback from "./components/Feedback";
import ProjectUpdates from "./components/projectUpdates";

function App() {

  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "dark"
  );

  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <div className={theme}>
      <Navbar theme={theme} setTheme={setTheme} />

      <Hero />

      <About />

      <Skills />

      <Projects />

      <ProjectUpdates />

      <Feedback />

      <Contact />
    </div>
  );
}

export default App;