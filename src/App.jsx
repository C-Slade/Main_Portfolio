import { useState } from "react";
import Main from "./pages/Main/main.jsx";
import About from "./pages/About/about.jsx";
import Projects from "./pages/Projects/projects.jsx";
import Contact from "./pages/Contact/contact.jsx";

import "./css/app.css";

function App() {
  return (
    <>
      <div className="app">
        <Main />
        <About />
        <Projects />
        <Contact />
      </div>
    </>
  );
}

export default App;
